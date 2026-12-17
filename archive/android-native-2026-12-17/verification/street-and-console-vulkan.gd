extends SceneTree

var failures: Array[String] = []
var evidence: Dictionary = {}
var game: Node
var out: String
var frames:=0
func ck(ok: bool, name: String) -> void:
	if not ok:
		failures.append(name)
		push_error(name)
func _initialize() -> void:
	RenderingServer.render_loop_enabled=false
	call_deferred("_do")
func next(n: int=1)->void:
	for _i in n:
		await process_frame
func wait_draw()->void:
	RenderingServer.force_draw.call_deferred()
	await RenderingServer.frame_post_draw
	frames+=1
func snap(name: String)->void:
	if DisplayServer.get_name()=="headless":
		return
	await wait_draw()
	var image:=root.get_texture().get_image()
	ck(image!=null and not image.is_empty(),"actual image "+name)
	if image!=null and not image.is_empty():
		ck(image.save_png(out.path_join(name+".png"))==OK,"screenshot "+name)
func touch(index:int, point:Vector2, pressed:bool)->void:
	var e:=InputEventScreenTouch.new()
	e.index=index
	e.position=point
	e.pressed=pressed
	root.push_input(e,true)
func steps(n:int)->void:
	for _i in range(n):
		await physics_frame
func _do()->void:
	out=OS.get_environment("LIGHTRAIN_SMOKE_OUT")
	if out.is_empty():
		quit(3)
		return
	if RenderingServer.get_current_rendering_method()!="mobile" or RenderingServer.get_current_rendering_driver_name()!="vulkan" or RenderingServer.get_rendering_device()==null:
		ck(false,"actual Mobile/Vulkan required")
		finish()
		return
	if change_scene_to_file(str(ProjectSettings.get_setting("application/run/main_scene")))!=OK:
		ck(false,"production entry unavailable")
		finish()
		return
	await scene_changed
	game=current_scene
	var road=game.road_scene
	var control:=game.get_node("LightRainNativeHome")._home.enter as Button
	var deadline:=Time.get_ticks_msec()+12000
	while control!=null and (control.disabled or not control.is_visible_in_tree()) and Time.get_ticks_msec()<deadline:
		await process_frame
	if control==null or control.disabled or not control.is_visible_in_tree():
		ck(false,"normal boarding unavailable")
		finish()
		return
	for down in [true,false]:
		var e:=InputEventMouseButton.new()
		e.position=control.get_global_rect().get_center()
		e.global_position=e.position
		e.button_index=MOUSE_BUTTON_LEFT
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if down else 0
		e.pressed=down
		root.push_input(e,true)
	var native_start:Dictionary=game.native_drive_probe()
	evidence.normal={"active":native_start.active,"started":native_start.s_m,"fixture":"real touch, no position writes"}
	if not native_start.active:
		ck(false,"normal boarding input rejected")
		finish()
		return
	await steps(4)
	var gas:Vector2=game._controls.action_center(&"gas")
	var brake:Vector2=game._controls.action_center(&"brake")
	touch(0,gas,true)
	ck(game.native_drive_probe().gas,"real throttle held")
	await steps(86)
	touch(0,gas,false)
	evidence.after_gas={"s_m":game._s,"kmh":game._drive.kmh}
	touch(0,brake,true)
	ck(game.native_drive_probe().brake,"real brake held")
	var brake_ticks:=0
	while game._drive.kmh>.25 and brake_ticks<170:
		await physics_frame
		brake_ticks+=1
	touch(0,brake,false)
	await steps(3)
	evidence.approach={"position_m":game._s,"brake_ticks":brake_ticks,"kmh":game._drive.kmh}
	ck(game._s>11. and game._s<19. and game._drive.kmh<.8,"stopped in actual station sightline")
	var scale:=root.get_visible_rect().size/Vector2(896,414)
	var from:=Vector2(620,126)*scale
	var to:=Vector2(464,111)*scale
	touch(7,from,true)
	var drag:=InputEventScreenDrag.new()
	drag.index=7
	drag.position=to
	drag.relative=to-from
	root.push_input(drag,true)
	touch(7,to,false)
	await steps(24)
	evidence.street=game.native_drive_probe()
	ck(float(evidence.street.eyes.yaw)<-.34 and float(evidence.street.eyes.pitch)<-.023,"real right/down sightline")
	var block:Node3D=road._catalog.pool.block_node("0:0/0")
	ck(is_instance_valid(block),"actual civic block")
	if is_instance_valid(block):
		evidence.civic=block.proof().civic
		var points:Dictionary={"shelter":Vector3(10.75,1.65,road.world_z(28.0)),"blind_before":Vector3(9.15,.169,road.world_z(24.0)),"blind_after":Vector3(9.15,.169,road.world_z(32.0)),"road":Vector3(2.2,0.,road.world_z(31.0))}
		var eye:Camera3D=game.main_camera
		var projected:Dictionary={}
		for key:String in points:
			var at:Vector2=eye.unproject_position(points[key])
			projected[key]=[at.x,at.y]
		evidence.projections=projected
	evidence.logical_size=str(root.get_visible_rect().size)
	print("STREET_READY ",JSON.stringify(evidence.approach)," EYES ",JSON.stringify(evidence.street.eyes))
	evidence.scene=game.reference_probe()
	await snap("02-street")
	var mirror:=game.find_child("CenterMirrorView",true,false) as SubViewport
	if mirror!=null:
		var rear:=mirror.get_texture().get_image()
		if rear!=null and not rear.is_empty():
			rear.save_png(out.path_join("03-same-frame-mirror.png"))
	print("STREET_IMAGE_COMPLETE")
	var r:=InputEventKey.new()
	r.keycode=KEY_R
	r.pressed=true
	root.push_input(r,true)
	await steps(26)
	r=InputEventKey.new()
	r.keycode=KEY_R
	root.push_input(r,true)
	var target:=Vector2(-1,-1)
	var size:=root.get_visible_rect().size
	var panel=game.get("_live_cabin")
	for y in range(int(size.y*.5),int(size.y),2):
		for x in range(int(size.x*.5),int(size.x),2):
			var point:=Vector2(x,y)
			if panel.screen_action_at(point)==&"focusConsole" and game._controls.target_at(point)==&"":
				target=point
				break
		if target.x>=0:break
	evidence.focus_target=str(target)
	if target.x>=0:
		for down in [true,false]:
			var e:=InputEventScreenTouch.new()
			e.index=5
			e.position=target
			e.pressed=down
			root.push_input(e,true)
		for i in range(28):
			await physics_frame
		evidence.focus=game.native_drive_probe().eyes
		ck(absf(float(evidence.focus.yaw))>.15,"physical console title did not shift view")
		print("CONSOLE_READY ",JSON.stringify(evidence.focus))
		await snap("04-console")
	else:
		ck(false,"physical console title ray not found")
	finish()
func finish()->void:
	evidence.failures=failures
	evidence.backend={"method":RenderingServer.get_current_rendering_method(),"driver":RenderingServer.get_current_rendering_driver_name(),"graphical_frames":frames}
	FileAccess.open(out.path_join("smoke.json"),FileAccess.WRITE).store_string(JSON.stringify(evidence,"  "))
	print(JSON.stringify(evidence))
	quit(0 if failures.is_empty() else 1)

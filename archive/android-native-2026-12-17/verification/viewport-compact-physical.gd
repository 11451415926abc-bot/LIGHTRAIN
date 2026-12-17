extends SceneTree
var issues:Array[String]=[]
func _initialize()->void: run.call_deferred()
func ck(ok:bool,label:String)->void:
	if not ok:
		issues.push_back(label)
		printerr("FAIL ",label)
func click(p:Vector2)->void:
	for d:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT; e.pressed=d; e.position=p; e.global_position=p
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if d else 0
		root.push_input(e,true)
func touch(id:int,p:Vector2,d:bool)->void:
	var e:=InputEventScreenTouch.new(); e.index=id; e.position=p;e.pressed=d
	root.push_input(e,true)
func run()->void:
	root.content_scale_mode=Window.CONTENT_SCALE_MODE_DISABLED
	root.size=Vector2i(384,178)
	if change_scene_to_file("res://main.tscn")!=OK:quit(4);return
	await scene_changed
	var app:=current_scene
	ck(root.get_visible_rect().size==Vector2(384,178),"viewport really is 384x178, not the device logical scale")
	var start:Button=app._native_home._home.enter
	for _i:int in range(60):
		if not start.disabled:break
		await process_frame
	click(start.get_global_rect().get_center())
	await process_frame
	var cam:Camera3D=app.main_camera
	var panel:Node3D=app._live_cabin._center
	var hint:=cam.unproject_position(panel.to_global(Vector3((124./768.-.5)*.346,(.5-26./340.)*.160,0.)))
	ck(app.native_drive_probe().active and app._live_cabin.screen_action_at(hint)==&"focusConsole","visible cockpit heading gives physical valid target")
	ck(app._controls.target_at(hint)==&"","normal forward view focus cue does not overlap any driving control")
	var gas:=app._controls.action_center(&"gas") as Vector2
	touch(1,gas,true)
	touch(2,hint,true); touch(2,hint,false)
	for i:int in range(26):await physics_frame
	var screen_center:=cam.unproject_position(panel.global_position)
	ck(screen_center.distance_to(root.get_visible_rect().size*.5)<35.,"actual center geometry has moved into the driver's unobstructed focus")
	var aeb:=cam.unproject_position(panel.to_global(Vector3((630./768.-.5)*.346,(.5-165./340.)*.160,0.)))
	touch(2,aeb,true); touch(2,aeb,false)
	ck(app._drive.safety_level==0 and app.native_drive_probe().gas,"AEB can be tapped normally without releasing a separately held gas")
	touch(1,gas,false)
	var btn:Button=app._eyes.get_node("回正")
	ck(btn.visible,"the existing restore-look button becomes available")
	touch(3,btn.get_global_rect().get_center(),true);touch(3,btn.get_global_rect().get_center(),false)
	for i:int in range(35):await physics_frame
	ck(absf(cam.rotation.y)<.025 and absf(cam.rotation.x)<.028,"returns toward normal view")
	print("LIGHTRAIN_FOCUS ",JSON.stringify({"issues":issues,"view":str(root.get_visible_rect().size),"touch_cue":str(hint),"focused_center":str(screen_center),"aeb":str(aeb),"scope":"actual two-finger native input in headless Godot, no on-screen contrast or X9 proof"}))
	app.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	app.free()
	await process_frame
	quit(1 if issues.size() else 0)

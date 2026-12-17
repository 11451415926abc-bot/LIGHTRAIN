extends SceneTree
var checks:=0
var fail:Array[String]=[]

func _initialize()->void:
	run.call_deferred()

func check(label:String,ok:bool)->void:
	checks+=1
	if not ok:
		fail.append(label)
		printerr("FAIL ",label)

func click(pos:Vector2)->void:
	for pressed:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.position=pos
		e.global_position=pos
		e.pressed=pressed
		e.button_index=MOUSE_BUTTON_LEFT
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if pressed else 0
		root.push_input(e,true)

func touch(i:int,p:Vector2,down:bool,canceled:bool=false)->void:
	var e:=InputEventScreenTouch.new()
	e.index=i; e.position=p; e.pressed=down; e.canceled=canceled
	root.push_input(e,true)

func draw_glance(i:int,p:Vector2,delta:Vector2)->void:
	touch(i,p,true)
	var e:=InputEventScreenDrag.new()
	e.index=i; e.position=p+delta; e.relative=delta; e.screen_relative=delta
	root.push_input(e,true)
	touch(i,p+delta,false)

func run()->void:
	root.size=Vector2i(896,414)
	var result:=change_scene_to_file("res://main.tscn")
	if result!=OK:
		quit(4)
		return
	await scene_changed
	var app:=current_scene
	var entry:Button=app.get_node("LightRainNativeHome")._home.enter
	for i:int in range(80):
		if not entry.disabled:break
		await process_frame
	check("regular entrance enabled when streaming ready",not entry.disabled)
	check("stream denial does not switch beams before boarding",not app.handle_nonorder_cabin_action(&"beam"))
	click(entry.get_global_rect().get_center())
	for i:int in range(5):await physics_frame
	var road:ShaderMaterial=app.road_scene.road
	var rain:ShaderMaterial=app._rain_visual._ribbon_mat
	var lights:Node3D=app.road_scene._heads
	var left:=lights.get_child(0) as SpotLight3D
	var right:=lights.get_child(1) as SpotLight3D
	check("normal entry active and preserves optical centers",app.native_drive_probe().active and left.position.is_equal_approx(Vector3(-.74,.74,-2.18)) and right.position.is_equal_approx(Vector3(.74,.74,-2.18)))
	var baseline:=left.transform
	var go:Array=[]
	for row:Array in [[&"", &"low",1.0,0.0,true], [&"lightSwitch",&"position",.35,0.0,false],
		[&"lightSwitch",&"off",0.0,0.0,false], [&"beam",&"high",1.0,1.0,true],
		[&"beam",&"low",1.0,0.0,true], [&"lightSwitch",&"position",.35,0.0,false],
		[&"lightSwitch",&"off",0.0,0.0,false], [&"lightSwitch",&"low",1.0,0.0,true]]:
		if row[0]!=&"":check("accept real action "+String(row[0]),app.handle_nonorder_cabin_action(row[0]))
		var power:float=road.get_shader_parameter("lowbeam_power")
		var far:float=road.get_shader_parameter("driver_highbeam")
		var fixed:Dictionary=app.reference_cabin_probe().readings
		check("one state reaches plausible optics "+String(row[1]),is_equal_approx(power,row[2]) and is_equal_approx(far,row[3])
			and is_equal_approx(float(rain.get_shader_parameter("headlight_on")),row[2])
			and is_equal_approx(float(rain.get_shader_parameter("high_beam")),row[3])
			and left.visible==row[4] and right.visible==row[4] and StringName(fixed.light)==row[1])
		if far>.5:check("high aims the same two cones farther",left.spot_range>110.0 and right.spot_range>140.0 and left.position.is_equal_approx(baseline.origin))
		go.append([row[1],power,far,left.visible])
	check("toggle loop restores exact low cone pose / ranges",baseline.is_equal_approx(left.transform) and left.spot_range==78.0 and right.spot_range==104.0)
	var console:Node=app.get_node("OriginalCabinLiveControls")
	check("real lamp module is bound to the imported cabin",app.reference_cabin_probe().physical_lamp_controls)
	draw_glance(4,Vector2(310,248),Vector2(113,-225))
	for i:int in range(24):await physics_frame
	var cam:Camera3D=app.main_camera
	var knob:MeshInstance3D=app.car.find_child("VAULT1_cabin_part_91",true,false)
	var cap:MeshInstance3D=app.car.find_child("VAULT1_cabin_part_194",true,false)
	var a:=cam.unproject_position(knob.global_position)
	var b:=cam.unproject_position(cap.global_position)
	print("LAMP TOUCH ",a," ",b," ",cam.rotation," ",console.screen_action_at(a)," ",console.screen_action_at(b))
	check("same legitimate down-left glance reaches both controls and neither driving pedal",console.screen_action_at(a)==&"lightSwitch" and console.screen_action_at(b)==&"beam" and app.get_node("NativeManualControls").target_at(a)==&"" and app.get_node("NativeManualControls").target_at(b)==&"")
	touch(4,a,true);touch(4,a,false,true)
	check("system cancel leaves the actual mode unchanged",app.native_drive_probe().options.light==&"low")
	touch(4,a,true);touch(4,a,false)
	check("tap physical selector selects and displays position lamps",app.native_drive_probe().options.light==&"position")
	touch(5,b,true);touch(5,b,false)
	check("tap physical stalk enables high beam and both cones",app.native_drive_probe().options.light==&"high" and left.visible and right.visible and left.spot_range>110.)
	touch(5,b,true);touch(5,b,false)
	check("touch stalk again restores the real previous near light",app.native_drive_probe().options.light==&"low" and left.spot_range==78.)
	app.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	await process_frame
	print("LIGHTRAIN_DRIVER_LAMPS ",JSON.stringify({"checks":checks,"failed":fail,"states":go,
		"scope":"real session, shader inputs and physical cone transforms only; no pixels, touch knob or X9"}))
	app.free()
	await process_frame
	quit(1 if fail.size()>0 else 0)

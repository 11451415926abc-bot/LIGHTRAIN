extends SceneTree
var game:Node
func _initialize()->void:call_deferred("go")
func fail(why:String)->void:
	print("POSE FAIL ",why)
	quit(1)
func vals(v:Vector3)->Array:return [v.x,v.y,v.z]
func xf(t:Transform3D)->Array:return [vals(t.basis.x),vals(t.basis.y),vals(t.basis.z),vals(t.origin)]
func click(b:Button)->void:
	for pressed in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if pressed else 0
		e.pressed=pressed
		e.position=b.get_global_rect().get_center()
		e.global_position=e.position
		root.push_input(e,true)
func go()->void:
	if change_scene_to_file("res://main.tscn")!=OK:
		fail("original entry");return
	await scene_changed
	game=current_scene
	var enter:Button=game._native_home._home.enter
	var stop:=Time.get_ticks_msec()+9000
	while enter.disabled and Time.get_ticks_msec()<stop:await process_frame
	if enter.disabled:fail("world safety gate");return
	click(enter)
	if not game._controls.active:fail("normal entry not taken");return
	var down:=InputEventScreenTouch.new()
	down.index=0
	down.position=game._controls.action_center(&"gas")
	down.pressed=true
	root.push_input(down,true)
	if not game._controls.running_input(&"gas"):fail("original throttle not accepted");return
	var samples:Array[Dictionary]=[]
	var end_frame:=Engine.get_physics_frames()+590
	while game._s<82.0 and Engine.get_physics_frames()<end_frame:
		await physics_frame
		var w:Dictionary=game._rain_visual.probe()
		samples.push_back({"phase":w.wiper_normalized_angle,"rain_time_s":w.active_seconds})
	if game._s<82.0:fail("station not reached");return
	var car:Node3D=game.car
	var cam:Camera3D=game.main_camera
	var world:Node=game.road_scene
	var out:=FileAccess.open(OS.get_environment("LR_POSE"),FileAccess.WRITE)
	var route:Dictionary=world.route_record(112.0)
	if route.kind!="tunnel" or float(world.stream.origin_m)!=0.0 or absf(cam.global_rotation.y)>.01:
		fail("route or pose alignment");return
	var data:Dictionary={"origin_m":world.stream.origin_m,"s_m":game._s,"car":xf(car.global_transform),"cam":xf(cam.global_transform),"fov":cam.fov,"near":cam.near,"far":cam.far,"h_offset":cam.h_offset,"v_offset":cam.v_offset,"keep_aspect":int(cam.keep_aspect),"weather":String(game._weather_grade),"route":route,"samples":samples.slice(maxi(0,samples.size()-88)),"headless_original_input":true}
	out.store_string(JSON.stringify(data,"\t"))
	out.close()
	print("RECORDED ORIGINAL ",game._s," input phase ",samples[-1].phase," real route=",route.id)
	quit(0)

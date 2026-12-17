extends SceneTree
const Save=preload("res://drive/free_save.gd")
const Device=preload("res://cabin/free_map/device_preference.gd")
const Old:="user://html-legacy-untouched.txt"
const Data:="user://expected.json"
var fails:Array[String]=[]

func _initialize()->void:
	run.call_deferred()

func check(label:String,b:bool)->void:
	if not b:
		fails.append(label)
		printerr("FAIL ",label)

func click(at:Vector2)->void:
	for down:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT
		e.position=at
		e.global_position=at
		e.pressed=down
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if down else 0
		root.push_input(e,true)

func gas(down:bool)->void:
	var e:=InputEventKey.new()
	e.keycode=KEY_W
	e.physical_keycode=KEY_W
	e.pressed=down
	root.push_input(e,true)

func start()->Node:
	if change_scene_to_file("res://main.tscn")!=OK:
		return null
	await scene_changed
	var app:=current_scene
	var start_btn:Button=app.get_node("LightRainNativeHome")._home.enter
	for i:int in range(50):
		if not start_btn.disabled:break
		await process_frame
	if start_btn.disabled:return null
	click(start_btn.get_global_rect().get_center())
	for i:int in range(2):await physics_frame
	return app

func run()->void:
	root.size=Vector2i(896,414)
	var write_run:bool="--write-run" in OS.get_cmdline_user_args()
	var stage:Node=await start()
	if stage==null:
		quit(3)
		return
	var inspect:Dictionary={}
	if write_run:
		check("normal launch has no previous scratch file",not FileAccess.file_exists(Save.ACTUAL))
		var sent:=FileAccess.open(Old,FileAccess.WRITE)
		sent.store_string("BROWSER_SAVE_REFERENCE")
		sent.close()
		check("actual phone setting uses independent file",stage._map_phone.select_device("fold",true))
		stage.handle_nonorder_cabin_action(&"driveWeather")
		gas(true)
		for i:int in range(220):await physics_frame
		gas(false)
		var pre:Dictionary=stage.native_drive_probe()
		stage.notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
		var disk:Dictionary=Save.new().read_for(stage.road_scene.SEED)
		check("Android Back hook writes published pose and weather before exit",not disk.is_empty() and is_equal_approx(disk.route_m,pre.s_m) and disk.weather=="heavy" and disk.route_m>16.0)
		check("saved length differs from merely board meter",pre.vehicle[12]>10.0)
		var ref:=FileAccess.open(Data,FileAccess.WRITE)
		ref.store_string(JSON.stringify(disk))
		ref.close()
		inspect=disk
	else:
		var old:=FileAccess.get_file_as_string(Old)
		var expected:Dictionary=JSON.parse_string(FileAccess.get_file_as_string(Data))
		var current:Dictionary=stage.native_drive_probe()
		check("restore comes from independent on-disk checkpoint rather than preset 6m",is_equal_approx(current.s_m,expected.route_m) and current.s_m>16.0)
		check("pose, odometer and weather recovered",is_equal_approx(current.vehicle[0],expected.lane_x) and is_equal_approx(current.vehicle[12],expected.odometer_m) and current.options.weather==&"heavy")
		check("saved phone on real cabin remains physically folded",Device.load_device()=={"model":"fold","folded":true} and stage.reference_probe().passive_free_map.layout=="cover")
		check("historical data untouched",old=="BROWSER_SAVE_REFERENCE" and not FileAccess.file_exists(Save.ACTUAL+".new"))
		inspect={"s_m":current.s_m,"weather":current.options.weather,"vehicle_odometer_m":current.vehicle[12],"phone":stage.reference_probe().passive_free_map.layout}
	print("LIGHTRAIN_LIFECYCLE ",JSON.stringify({"mode":"back-write" if write_run else "new-process-read","failed":fails,"state":inspect}))
	stage.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	stage.free()
	await process_frame
	quit(0 if fails.is_empty() else 1)

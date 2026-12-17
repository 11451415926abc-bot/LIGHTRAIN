extends SceneTree
## One Clarity10 persistence check, two separate launches in the same fresh test profile.
var failed:Array[String]=[]
var n:=0

func _initialize()->void:
	run.call_deferred()

func check(name:String,passed:bool)->void:
	n+=1
	if not passed:
		failed.append(name)
		printerr("FAIL ",name)

func click_button(button:Button)->void:
	var p:=button.get_global_rect().get_center()
	for down:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT
		e.pressed=down
		e.position=p
		e.global_position=p
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if down else 0
		root.push_input(e,true)

func raw_device()->Dictionary:
	var c:=ConfigFile.new()
	var result:=c.load("user://driver_phone.cfg")
	return {"read":result,"model":c.get_value("device","model","missing") if result==OK else "missing",
		"folded":c.get_value("device","folded","missing") if result==OK else "missing"}

func physical(app:Node)->Dictionary:
	var cabin:Node=app.get_node("CarRig/OriginalVAULT1Cabin")
	var phone:Node=app.get_node("PhysicalFreeDriveMap")
	var viewport:SubViewport=phone._viewport
	var glass:MeshInstance3D=cabin.find_child("VAULT1_cabin_part_186",true,false)
	var frame_:MeshInstance3D=cabin.find_child("VAULT1_cabin_part_184",true,false)
	var usb:MeshInstance3D=cabin.find_child("VAULT1_cabin_part_185",true,false)
	var map:Dictionary=app.reference_probe().passive_free_map
	var region:Rect2=phone._art.regions().map
	var texture:StandardMaterial3D=glass.material_override
	return {"layout":map.layout,"map_pixel_size":[viewport.size.x,viewport.size.y],"map_body":str(region),
		"bar_parts_in_tree":[glass.is_visible_in_tree(),frame_.is_visible_in_tree(),usb.is_visible_in_tree()],
		"hinge_in_tree":phone._fold_device.is_visible_in_tree(),
		"physical_glass_reads_map_texture":texture!=null and texture.albedo_texture==viewport.get_texture(),
		"art_layout":phone._art.layout,"art_pixels":str(phone._art.pixels),"spans":map.view.get("spans",[]).size(),
		"input":map.input}

func is_bar(d:Dictionary)->bool:
	return d.layout=="bar" and d.map_pixel_size==[448,936] and d.art_layout=="bar" and d.art_pixels==str(Vector2i(448,936)) and d.map_body==str(Rect2(22,186,404,550)) and d.bar_parts_in_tree==[true,true,true] and not d.hinge_in_tree and d.physical_glass_reads_map_texture and d.spans>0 and d.input=="passive"

func run()->void:
	root.size=Vector2i(896,414)
	var is_select:bool="--select-clarity" in OS.get_cmdline_user_args()
	var is_restart:bool="--restart-clarity" in OS.get_cmdline_user_args()
	if is_select==is_restart or change_scene_to_file("res://main.tscn")!=OK:
		quit(2)
		return
	await scene_changed
	await process_frame
	var app:=current_scene
	var home:CanvasLayer=app.get_node("LightRainNativeHome")
	var board:Button=home._home.enter
	for i:int in range(420):
		if not board.disabled:
			break
		await process_frame
	check("normal menu appears and no drive started",home.visible and board.visible and not board.disabled and not app.native_drive_probe().active)
	if board.disabled:
		quit(3)
		return
	var result:Dictionary
	if is_select:
		check("fresh settings file not present",not FileAccess.file_exists("user://driver_phone.cfg"))
		click_button(home._home.options)
		await process_frame
		check("actual settings button opens device menu",home._choices.visible and not home._home.visible)
		var open_fold:Button=home._choices.find_child("open",true,false)
		var clarity:Button=home._choices.find_child("bar",true,false)
		check("physical named buttons available",open_fold.is_visible_in_tree() and clarity.is_visible_in_tree() and clarity.text.begins_with("Clarity10"))
		click_button(open_fold)
		await process_frame
		var folded:=physical(app)
		check("UI selection demonstrably left default: open Fold written plus actual hinges and wide map",raw_device()=={"read":OK,"model":"fold","folded":false} and folded.layout=="open" and folded.map_pixel_size==[896,978] and folded.hinge_in_tree and folded.bar_parts_in_tree==[false,false,false])
		click_button(clarity)
		await process_frame
		result=physical(app)
		check("real Clarity button writes explicit bar preference",raw_device()=={"read":OK,"model":"bar","folded":false} and String(home._phone_status.text).begins_with("Clarity10"))
		check("real Clarity button replaces fold body plus map with physical straight-edge layout",is_bar(result))
		var back:Button=home._choices.find_child("BackToArrival",true,false)
		click_button(back)
		await process_frame
		check("returns to normal home, does not automatically board",home._home.visible and not app.native_drive_probe().active)
	else:
		check("prior non-default-to-bar choice read from actual disk before any new input",raw_device()=={"read":OK,"model":"bar","folded":false})
		check("straight phone and map restored before any new input",is_bar(physical(app)))
		click_button(board)
		for i:int in range(8):
			await physics_frame
		result=physical(app)
		check("normal board button enters after reopening",app.native_drive_probe().active and not home.visible)
		check("restored straight phone geometry and actual corresponding map remain visible once seated",is_bar(result))
	print("LR_CLARITY_PERSIST ",JSON.stringify({"phase":"selected" if is_select else "reopened",
		"pid":OS.get_process_id(),"checks":n,"errors":failed,"actual_disk":raw_device(),"physical":result,
		"scope":"new process and honest headless scene, no pixels or Android test"}))
	app.notification(Node.NOTIFICATION_WM_CLOSE_REQUEST)
	app.free()
	await process_frame
	quit(0 if failed.is_empty() else 1)

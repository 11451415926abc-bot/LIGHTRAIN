extends SceneTree
const Car = preload("res://drive/vault1_vehicle.gd")
const Contact = preload("res://drive/collision_envelope.gd")
const SafeMenu = preload("res://ui/home_host.gd")
const CenterInk=preload("res://cabin/live_ui/panel_draw.gd")
const Preference = preload("res://cabin/free_map/device_preference.gd")
var miss:Array[String]=[]
var checks:int=0

func _initialize()->void:
	run.call_deferred()

func check(label:String,passed:bool)->void:
	checks+=1
	if not passed:
		miss.append(label)
		printerr("FAIL: ",label)

func click(at:Vector2)->void:
	for down:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT
		e.position=at
		e.global_position=at
		e.pressed=down
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if down else 0
		root.push_input(e,true)

func touch(i:int,p:Vector2,pressed:bool)->void:
	var e:=InputEventScreenTouch.new()
	e.index=i
	e.position=p
	e.pressed=pressed
	root.push_input(e,true)

func drag(i:int,at:Vector2,motion:Vector2)->void:
	var e:=InputEventScreenDrag.new()
	e.index=i
	e.position=at
	e.relative=motion
	e.screen_relative=motion
	root.push_input(e,true)

func frames(n:int)->void:
	for i:int in range(n):await physics_frame
	await process_frame

func on_screen(node:Control,rect:Rect2)->bool:
	return node.is_visible_in_tree() and rect.encloses(node.get_global_rect())

func center_settings(cab:Node,p:Vector2,size:Vector2=Vector2(768.,340.))->Vector2:
	var cam:Camera3D=cab.main_camera
	var screen:MeshInstance3D=cab.car.find_child("VAULT1_cabin_part_104",true,false)
	return cam.unproject_position(screen.to_global(Vector3((p.x/size.x-.5)*.346,(.5-p.y/size.y)*.160,0)))

func run()->void:
	for row:Array in [[false,false],[true,true],[0,false],[1,true],[3,true],["sport",true],[&"storm",true],["comfort",false],[&"heavy",false],[null,false]]:
		check("typed center active renderer branch for "+str(row[0]),CenterInk.center_active(row[0])==row[1])
	root.size=Vector2i(896,414)
	var duplicate_contact:Dictionary={"id":11,"s_m":110.,"x_m":5.05,"speed_mps":2.,"oncoming":false}
	var adjacent:Dictionary=Contact.contact(2.2,100,2.2,116,132,[duplicate_contact],.05)
	var front:Dictionary=Contact.contact(5.05,100,5.05,116,132,[duplicate_contact],.05)
	var crossing:Dictionary=Contact.contact(2.2,104,5.1,111,110,[duplicate_contact],.05)
	check("adjacent lane can pass but same-lane fast sweep hits in between endpoints",adjacent.is_empty() and front.get("id")==11 and front.time>0.0 and front.time<.5)
	check("lane-change sweep can make corner contact",crossing.get("id")==11 and crossing.kind=="following")
	var a=Car.new()
	var b=Car.new()
	a.kmh=116.;b.kmh=116.;a.x=5.05;b.x=5.05;a.s=65.;b.s=65.;b.safety_level=0
	var a_action:bool=false
	var b_contact:bool=false
	var unsafe_ignored:bool=false
	var npc:Dictionary=duplicate_contact.duplicate()
	for i:int in range(180):
		a.step(1.0/60.0,true,false,0.,1.55,true,[npc])
		b.step(1.0/60.0,true,false,0.,1.55,true,[npc])
		a_action=a_action or a.last_aeb.mode!="none"
		b_contact=b_contact or not b.last_impact.is_empty()
		unsafe_ignored=unsafe_ignored or b.s>float(npc.s_m)+5.0
		npc.s_m+=npc.speed_mps/60.0
	check("AEB on actually brakes an approaching car; AEB off can hit but never passes through",a_action and b_contact and not unsafe_ignored)

	var wide:=Vector2(896,414)
	var narrow:=Vector2(384,178)
	var cut_l:=SafeMenu.usable_rect(wide,Vector2(2688,1242),Rect2(124,0,2536,1200))
	var cut_r:=SafeMenu.usable_rect(narrow,Vector2(2688,1242),Rect2(28,0,2536,1200))
	check("same cutout math honors right and left cutouts and bottom navigation",cut_l.position.x>35 and cut_l.end.x<890 and cut_l.end.y<405 and cut_r.position.x==4 and cut_r.end.x<370)

	var result:=change_scene_to_file("res://main.tscn")
	check("normal main loads",result==OK)
	if result!=OK:
		quit(1)
		return
	await scene_changed
	var app:=current_scene
	var controls:CanvasLayer=app.get_node("NativeManualControls")
	var home:CanvasLayer=app.get_node("LightRainNativeHome")
	var board:Button=home._home.enter
	var settings:Button
	for child in board.get_parent().get_children():
		if child is Button and child!=board: settings=child
	var ready_frames:=0
	while board.disabled and ready_frames<600:
		ready_frames+=1
		await process_frame
	check("board only enables after preparation and does not fall back to old entrance",not board.disabled and board.visible and not app.native_drive_probe().active and not controls.get_node("DriveControls/StartButton").visible)
	if board.disabled:
		quit(2)
		return
	root.size=Vector2i(384,178)
	await process_frame
	var small:=root.get_visible_rect()
	check("settings and start fit the actual narrow viewport",on_screen(board,small) and is_instance_valid(settings) and on_screen(settings,small))
	root.size=Vector2i(896,414)
	await process_frame
	click(settings.get_global_rect().get_center())
	await process_frame
	check("actual settings button opens physical phone menu",home._choices.visible and not home._home.visible)
	var folded:Button=home._choices.find_child("closed",true,false)
	var open:Button=home._choices.find_child("open",true,false)
	var back:Button=home._choices.find_child("BackToArrival",true,false)
	click(folded.get_global_rect().get_center())
	await process_frame
	check("real settings saves closed Fold N6",Preference.load_device()=={"model":"fold","folded":true})
	click(open.get_global_rect().get_center())
	await process_frame
	check("real settings saves the same Fold model unfolded",Preference.load_device()=={"model":"fold","folded":false})
	click(back.get_global_rect().get_center())
	await process_frame
	check("returning never starts driving or discards route",home._home.visible and not app.native_drive_probe().active and is_equal_approx(app.native_drive_probe().s_m,6.0))

	var before_traffic_id:int=app.get_node("NativeResponsiveTraffic").get_instance_id()
	var before:Dictionary=app.native_drive_probe()
	click(board.get_global_rect().get_center())
	await frames(4)
	var driving:Dictionary=app.native_drive_probe()
	check("ordinary click entered and retained pre-existing native cars",driving.active and not home.visible and before_traffic_id==app.get_node("NativeResponsiveTraffic").get_instance_id())
	check("traffic purpose maps actual model slots, never more than six",driving.traffic.visual_pool==6 and driving.traffic.renderer.created_vehicles==6 and driving.traffic.seen_ids.size()==4)
	check("engine/rain sound player exists only while seated",not before.sound_playing and driving.sound_playing)
	check("fake/out-of-scope cabin action rejected",not app.handle_nonorder_cabin_action(&"deliveryMode"))
	var gas:Vector2=controls.action_center(&"gas")
	var brake:Vector2=controls.action_center(&"brake")
	touch(0,gas,true)
	await frames(132)
	var trod:Dictionary=app.native_drive_probe()
	check("actual pedal forwards drive and NPCs for 2 seconds",trod.s_m>15.0 and trod.vehicle[2]>25.0 and trod.traffic.seconds>2.0 and trod.gas and trod.load_hold_frames==0)
	var console:Node=app.get_node("OriginalCabinLiveControls")
	var neutral_aeb:=center_settings(app,Vector2(630,165))
	check("in the forward view brake retains first ownership where it covers console",controls.target_at(neutral_aeb)==&"brake" and console.screen_action_at(neutral_aeb)==&"driveAeb")
	var glance_origin:=Vector2(520,226)
	var glance_delta:=Vector2(-184,-144)
	touch(1,glance_origin,true)
	drag(1,glance_origin+glance_delta,glance_delta)
	touch(1,glance_origin+glance_delta,false)
	await frames(23)
	check("real second finger can bring the center console into view without lifting the pedal",app.main_camera.rotation.y<-.3 and app.main_camera.rotation.x<-.2 and app.native_drive_probe().gas)
	for spec:Array in [[&"driveSport",Vector2(138,165)],[&"driveAeb",Vector2(630,165)],[&"driveWiper",Vector2(138,230)],[&"driveWeather",Vector2(630,230)],[&"driveCruise",Vector2(384,165)]]:
		var p:=center_settings(app,spec[1])
		var unblocked:bool=root.get_visible_rect().has_point(p) and controls.target_at(p)==&"" and console.screen_action_at(p)==spec[0]
		print("TOUCH_LAYOUT ",str(spec[0])," at ",p," pedal ",controls.target_at(p)," panel ",console.screen_action_at(p))
		if not unblocked:
			var grid:Array=[]
			for yy:float in [-24.,0.,24.]:
				for xx:float in [-92.,-45.,0.,45.,92.]:
					var q:=center_settings(app,Vector2(spec[1])+Vector2(xx,yy))
					grid.append([str(q),String(controls.target_at(q)),String(console.screen_action_at(q))])
			print("TOUCH_TARGET_GRID ",grid)

		check("real 3D ray hits "+String(spec[0]),unblocked)
		touch(1,p,true)
		touch(1,p,false)
	var changed:Dictionary=app.native_drive_probe()
	check("actual 3D center taps flow to authority, not cosmetic state",changed.options.mode=="sport" and changed.options.cruise and changed.options.aeb_level==0 and changed.options.wiper_mode==2 and changed.options.weather==&"heavy" and app.reference_probe().rain.wiper_mode==2)
	check("using settings did not lift gas held by another pointer",changed.gas)
	var misc:Array[String]=[]
	for spec:Array in [[&"hudToggle",Vector2(138,295),"hud_on"],[&"nightPanel",Vector2(384,295),"night_panel"],[&"screenDim",Vector2(630,295),"screen_dim"]]:
		var p:=center_settings(app,spec[1])
		var reading:bool=app.reference_cabin_probe().readings[spec[2]]
		check("looked-at real 3D ray hits "+String(spec[0]),root.get_visible_rect().has_point(p) and controls.target_at(p)==&"" and console.screen_action_at(p)==spec[0])
		touch(1,p,true);touch(1,p,false)
		check("actual screen touch changes "+String(spec[2]),app.reference_cabin_probe().readings[spec[2]]!=reading)
		misc.append(String(spec[0]))
	touch(0,gas,false)
	touch(1,brake,true)
	await frames(5)
	check("physical brake cancels real cruise",not app.native_drive_probe().options.cruise and app.native_drive_probe().brake)
	touch(1,brake,false)
	var mute:=center_settings(app,Vector2(384,230))
	touch(2,mute,true)
	touch(2,mute,false)
	await frames(2)
	check("3D mute stops real player, not just UI",not app.native_drive_probe().options.audio_on and not app.native_drive_probe().sound_playing)
	touch(2,mute,true)
	touch(2,mute,false)
	await frames(4)
	check("3D unmute reactivates actual player",app.native_drive_probe().options.audio_on and app.native_drive_probe().sound_playing)
	var d0:bool=app.native_drive_probe().options.audio_on
	var y0:float=app.main_camera.rotation.y
	touch(3,mute,true); drag(3,mute+Vector2(60,3),Vector2(60,3)); touch(3,mute+Vector2(60,3),false)
	await frames(18)
	check("sliding across the 3D center looks around without toggling",d0==app.native_drive_probe().options.audio_on and absf(app.main_camera.rotation.y-y0)>.01)
	app.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	await frames(2)
	check("focus loss stops audio",not app.native_drive_probe().sound_playing)
	print("LIGHTRAIN_SYSTEMS_UI ",JSON.stringify({"checks":checks,"failed":miss,"ready_frames":ready_frames,
		"s_after_pedal":trod.s_m,"speed_after_pedal_kmh":trod.vehicle[2],"traffic":trod.traffic,"options":app.native_drive_probe().options,
		"scope":"headless actual Godot SceneTree entry & touch, projected target rays; no pixels, sound output or X9"}))
	app.free()
	await process_frame
	quit(0 if miss.is_empty() else 1)

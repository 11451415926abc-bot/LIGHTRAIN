extends SceneTree
const Scene=preload("res://main.tscn")
var fails:Array[String]=[]
var values:Dictionary={}
var app:Node
var out:String
func _initialize()->void:
	call_deferred("_run")
func ck(label:String,ok:bool)->void:
	if not ok:
		fails.push_back(label)
		push_error(label)
func click(p:Vector2)->void:
	for down:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT
		e.position=p
		e.global_position=p
		e.pressed=down
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if down else 0
		root.push_input(e,true)
	for _i in 4:
		await physics_frame
	await process_frame
func gas(pressed:bool)->void:
	var e:=InputEventScreenTouch.new()
	e.index=0
	e.position=app._controls.action_center(&"gas")
	e.pressed=pressed
	root.push_input(e,true)
func _run()->void:
	out=OS.get_environment("LR_ROUTE_PROOF")
	root.size=Vector2i(896,414)
	app=Scene.instantiate()
	root.add_child(app)
	var world:Node3D=app.road_scene
	var board:Button=app._native_home._home.enter
	var mid:Node3D=app.rear_camera
	var frames:=0
	while board.disabled and frames<360:
		await process_frame
		frames+=1
	ck("actual cover enables only when road and closest catalog exist",not board.disabled and board.visible and world.first_vision_ready())
	ck("ready mounted 0:0 at first ready frame",world._catalog.pool.block_node("0:0/0")!=null and world._catalog.pool.ready_for(["0:0/0"]))
	values["cover"]={"frames":frames,"street":world._catalog.proof()["pool"],"s":app.native_drive_probe().s_m}
	if board.disabled:
		finish()
		return
	await click(board.get_global_rect().get_center())
	ck("actual user-facing start",bool(app.native_drive_probe().active) and is_equal_approx(app.native_drive_probe().s_m,6.0))
	if not app.native_drive_probe().active:
		finish()
		return
	gas(true)
	var marks:Dictionary={}
	var after_camera_cut_retained:=false
	var after_rear_cut_gone:=false
	var max_anchors:=0
	var unauthorized_overlap:=false
	var out_of_band_lights:=false
	var last_origin:float=world.stream.origin_m
	var track_ready:=true
	var newest_pose:=0.0
	var left_idents:Dictionary={}
	var rebase_checked:=false
	var terrain_light_checked:=false
	var road_material_domains:Dictionary={}
	var known:=["0:0","0:1","0:2","1:0","1:1"]
	for i in range(15200):
		await physics_frame
		if i%4!=0:
			continue
		var game:Dictionary=app.native_drive_probe()
		var s:float=game.s_m
		newest_pose=s
		var r:Dictionary=world.route_record(s)
		if not known.has(r.id) or not marks.has(r.id):
			if not marks.has(r.id):
				var here:Node3D=world.stream.node_for(r.id)
				if here!=null and r.kind=="city" and (here.has_node("CantonStreet") or here.has_node("NativeFacadeModule0")):
					unauthorized_overlap=true
				marks[r.id]={"first_verified_s":s,"kind":r.kind,"catalog":world._catalog.ready_for_range(s,s+30.0),"speed":app._drive.kmh,
					"stream_origin":world.stream.origin_m,"same_mirror_world":app.rear_viewport.find_world_3d()==app.main_camera.get_world_3d()}
				print("route checkpoint ",r.id," ",marks[r.id])
		var selected:Dictionary=world._catalog.proof()
		track_ready=track_ready and int(selected.rejects)==0
		if s>172.0 and s<202.0:
			after_camera_cut_retained=after_camera_cut_retained or is_instance_valid(world._catalog.pool.block_node("0:0/0"))
		if s>258.0 and s<300.0:
			after_rear_cut_gone=after_rear_cut_gone or world._catalog.pool.block_node("0:0/0")==null
		if i%24==0 or not is_equal_approx(last_origin,world.stream.origin_m):
			var active: Array[String]=world._native_lights.active_slots()
			max_anchors=maxi(max_anchors,active.size()-active.count(""))
			var pos:PackedVector4Array=world.road.get_shader_parameter("nlk_position_range")
			var zones:PackedVector2Array=world.road.get_shader_parameter("catalog_city_domains")
			road_material_domains[r.id]=str(zones)
			var anchors:Dictionary={}
			for l:Dictionary in world._catalog.pool.active_lights():
				anchors[l.id]=l
			for j in active.size():
				if active[j].is_empty():
					if pos[j]!=Vector4.ZERO:out_of_band_lights=true
					continue
				var match:Dictionary=anchors.get(active[j],{})
				if match.is_empty() or not Vector3(pos[j].x,pos[j].y,pos[j].z).is_equal_approx(match.position):
					out_of_band_lights=true
					continue
				var d:float=-float(pos[j].z)
				var inside:=false
				for zone:Vector2 in zones:
					if zone.x<=d and d<zone.y:
						inside=true
						break
				if not inside:out_of_band_lights=true
				terrain_light_checked=true
				if left_idents.has(active[j]) and not is_equal_approx(last_origin,world.stream.origin_m):
					var prev:Vector3=left_idents[active[j]]
					rebase_checked=rebase_checked or absf(match.position.z-prev.z-(world.stream.origin_m-last_origin))<.0003
			left_idents.clear()
			for l:Dictionary in anchors.values():
				left_idents[l.id]=l.position
			last_origin=world.stream.origin_m
		if s>=4200.0:
			break
	gas(false)
	ck("continuous real entry, 4.2 km and ≥10 actually encountered segments",newest_pose>=4200.0 and marks.has_all(known) and marks.size()>=10)
	ck("mirror persists, first district retired only outside rear envelope",after_camera_cut_retained and after_rear_cut_gone and mid.is_inside_tree() and app.rear_viewport.find_world_3d()==app.main_camera.get_world_3d())
	ck("existing city not drawn together with catalog",not unauthorized_overlap and world._assets.proof().template_count==0)
	ck("light slots are mounted origin-correct and only city road domains",max_anchors>0 and max_anchors<=4 and terrain_light_checked and not out_of_band_lights)
	ck("floating-origin change retained physical anchors",rebase_checked and world.stream.proof().rebases>=4)
	var layout:Dictionary=world._catalog.proof()
	var pool:Dictionary=layout.pool
	ck("no descriptor rejects or near-time block creation",track_ready and int(pool.late_total)==0 and int(layout.prepared_while_driving)>0 and int(layout.build_cap_measured)==1)
	values["checkpoints"]=marks
	values["furthest_m"]=newest_pose
	values["driver_load_holds"]=app.native_drive_probe().load_hold_frames
	ck("zero player setup or stream holds across all continuous segments",int(values.driver_load_holds)==0)
	ck("real player still has two preallocated NPC shapes and native light and cabin module bound",app.native_drive_probe().traffic.renderer.fixed_cross_slots==2 and app.reference_cabin_probe().physical_lamp_controls and app.reference_probe().cabin_finishes.closed_pieces==34)
	values["mirror_retained"]=after_camera_cut_retained
	values["mirror_retired"]=after_rear_cut_gone
	values["samples_road_domains"]=road_material_domains
	values["catalog"]=layout
	values["stream"]=world.stream.proof()
	values["rebase_anchor_matches"]=rebase_checked
	values["active_spots_peak"]=max_anchors
	finish()

func finish()->void:
	values["failures"]=fails
	values["backend"]={"method":RenderingServer.get_current_rendering_method(),"headless":DisplayServer.get_name()=="headless","real_graphical_frames_claimed":0}
	if not out.is_empty():
		var f:=FileAccess.open(out,FileAccess.WRITE)
		if f!=null:
			f.store_string(JSON.stringify(values,"  "))
	print("NATIVE_DISTRICT_ROUTE ",JSON.stringify(values))
	app.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	quit(not fails.is_empty())

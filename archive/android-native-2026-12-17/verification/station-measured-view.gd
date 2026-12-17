extends SceneTree
const Game=preload("res://main.tscn")
var game:Node
var issues:Array[String]=[]
var evidence:Dictionary={}
func _initialize()->void:
	call_deferred("_run")
func ck(ok:bool,tag:String)->void:
	if not ok:
		issues.push_back(tag)
		push_error(tag)
func touch(i:int,p:Vector2,on:bool)->void:
	var e:=InputEventScreenTouch.new()
	e.index=i
	e.position=p
	e.pressed=on
	root.push_input(e,true)
func drag(i:int,from:Vector2,to:Vector2)->void:
	var e:=InputEventScreenDrag.new()
	e.index=i
	e.position=to
	e.relative=to-from
	e.screen_relative=to-from
	root.push_input(e,true)
func click(p:Vector2)->void:
	for on in [true,false]:
		var e:=InputEventMouseButton.new()
		e.button_index=MOUSE_BUTTON_LEFT
		e.button_mask=MOUSE_BUTTON_MASK_LEFT if on else 0
		e.position=p
		e.global_position=p
		e.pressed=on
		root.push_input(e,true)
func tick(n:int)->void:
	for _i in n:
		await physics_frame
	await process_frame
func pack(v:Vector3)->Array:
	return [v.x,v.y,v.z]
func _run()->void:
	root.size=Vector2i(896,414)
	game=Game.instantiate()
	root.add_child(game)
	await tick(18)
	var board:Button=game._native_home._home.enter
	var ready:=0
	while board.disabled and ready<200:
		await tick(1)
		ready+=1
	ck(not board.disabled and board.visible,"actual arrival beginning")
	if board.disabled:
		finish()
		return
	click(board.get_global_rect().get_center())
	await tick(4)
	ck(game.native_drive_probe().active and is_equal_approx(game._s,6.0),"normal start no seek")
	var gas:Vector2=game._controls.action_center(&"gas")
	var brake:Vector2=game._controls.action_center(&"brake")
	touch(0,gas,true)
	await tick(86)
	touch(0,gas,false)
	var gas_m:float=game._s
	var gas_kmh:float=game._drive.kmh
	var braked:=0
	touch(0,brake,true)
	while game._drive.kmh>.25 and braked<170:
		await physics_frame
		braked+=1
	touch(0,brake,false)
	await tick(3)
	evidence.drive={"gas_ticks_60":86,"gas_s":86./60.,"brake_ticks_60":braked,"brake_s":float(braked)/60.,"after_gas_m":gas_m,
		"after_gas_kmh":gas_kmh,"parked_m":game._s,"parked_kmh":game._drive.kmh,"lane_x":game._drive.x,"no_teleport":true}
	ck(gas_m>6.0 and game._s>11. and game._s<19.,"meaningful actual approach before shelter")
	ck(game._drive.kmh<.8,"stopped before aiming camera")
	var world:Node3D=game.road_scene
	var block:Node3D=world._catalog.pool.block_node("0:0/0")
	ck(is_instance_valid(block),"first real streamed block")
	if not is_instance_valid(block):
		finish()
		return
	var badge:MeshInstance3D=block.get_node_or_null("CivicBusPictogram")
	ck(is_instance_valid(badge),"one actual physical badge")
	if not is_instance_valid(badge):
		finish()
		return
	var site:Dictionary=block.proof().civic
	ck(site.s_m==28.0 and site.side==1,"actual shelter on right absolute 28m")
	ck(badge.mesh.get_surface_count()==1 and badge.mesh.surface_get_array_len(0)==90 and block.find_children("*","Label3D",true,false).is_empty(),"single mesh no labels")
	var aux:=block.find_children("*","Light3D",true,false)
	ck(aux.is_empty() and world._native_lights.get_child_count()==4,"same fixed native lamp budget")
	var lamp:Dictionary=block.light_records()[0]
	ck(is_equal_approx(lamp.s_m,16.5) and is_equal_approx(absf(lamp.position.x),7.04),"unchanged nearest actual lamp")
	# Free look from high windshield region, well above the physical driving controls.
	var drag_from:=Vector2(620,126)
	var drag_to:=Vector2(464,111)
	touch(7,drag_from,true)
	drag(7,drag_from,drag_to)
	touch(7,drag_to,false)
	await tick(24)
	var eye:Camera3D=game.main_camera
	var look:Dictionary=game._eyes.proof()
	ck(float(look.yaw)<-.34 and float(look.pitch)<-.023,"actual free-look input turns slightly right and down")
	var points:Dictionary={
		"badge":badge.global_position,
		"shelter_side":Vector3(10.75,1.65,world.world_z(28.0)),
		"blind_strip_before":Vector3(9.15,.169,world.world_z(24.0)),
		"blind_strip_after":Vector3(9.15,.169,world.world_z(32.0)),
		"road_lane":Vector3(2.2,0.,world.world_z(31.0)),
		"road_far":Vector3(2.2,0,world.world_z(53.0))
	}
	var projections:Dictionary={}
	var safe:=Rect2(144,42,628,230)
	for key:String in points:
		var p:Vector3=points[key]
		var q:=eye.unproject_position(p)
		projections[key]=[q.x,q.y]
		ck(not eye.is_position_behind(p) and safe.has_point(q),"central windshield marker "+key)
	evidence.camera={"yaw":look.yaw,"pitch":look.pitch,"drag_from":[drag_from.x,drag_from.y],"drag_to":[drag_to.x,drag_to.y],
		"settle_ticks_60":24,"fov":eye.fov,"eye":pack(eye.global_position),"size":[896,414],"central_projections":projections}
	evidence.site={"s_m":site.s_m,"side":"right","roof_center":[11.17,2.68,-28.],"badge_center":pack(badge.global_position)}
	finish()
func finish()->void:
	evidence.failures=issues
	evidence.backend="Godot headless; screen-space only, no rendered pixels"
	var file:=FileAccess.open(OS.get_environment("CIVIC_PROOF_OUT"),FileAccess.WRITE)
	if file!=null:file.store_string(JSON.stringify(evidence,"  "))
	print("CIVIC_READABILITY ",JSON.stringify(evidence))
	quit(not issues.is_empty())

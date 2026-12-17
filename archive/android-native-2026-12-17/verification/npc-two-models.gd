extends SceneTree
var failed:Array[String]=[]
var checks:=0
func _initialize()->void: test.call_deferred()
func ck(b:bool,label:String)->void:
	checks+=1
	if not b:
		failed.append(label)
		printerr("FAIL ",label)
func test()->void:
	if change_scene_to_file("res://main.tscn")!=OK:
		quit(2);return
	await scene_changed
	var app:=current_scene
	var start_btn:Button=app.get_node("LightRainNativeHome")._home.enter
	for i:int in range(55):
		if not start_btn.disabled: break
		await process_frame
	if start_btn.disabled:
		quit(3);return
	for pressed:bool in [true,false]:
		var e:=InputEventMouseButton.new()
		e.position=start_btn.get_global_rect().get_center();e.global_position=e.position;e.button_index=MOUSE_BUTTON_LEFT
		e.pressed=pressed;e.button_mask=MOUSE_BUTTON_MASK_LEFT if pressed else 0
		root.push_input(e,true)
	for i:int in range(5):await physics_frame
	var host:Node=app.get_node("NativeResponsiveTraffic")
	var renderer:Node3D=host._draw
	var initial:Dictionary=app.native_drive_probe()
	ck(initial.active and initial.traffic.renderer.fixed_cross_slots==2 and initial.traffic.renderer.created_vehicles==6,"normal game entered with the exact old six pooled positions, two CityCross")
	ck(initial.traffic.seen_ids.size()==4,"normal traffic/collision owners are untouched")
	var rows:Array=renderer._cars
	var crossover=rows[0];var sedan=rows[1];var follower=rows[4]
	ck(crossover.body.name.begins_with("NativeCityCross") and sedan.body.name.begins_with("VAULT1Sedan") and crossover.is_cross and follower.is_cross,"both visual models remain active slots")
	ck(crossover.wheels.size()==4 and is_equal_approx(crossover.wheel_radius,.322) and sedan.wheels.size()==4 and is_equal_approx(sedan.wheel_radius,.32),"each wheel radius and all four real shapes remain")
	var head:=crossover.body.to_global(crossover.head[0]) as Vector3
	var lens_slot:Vector4=renderer.reflection_slots().road_heads[0]
	ck(is_equal_approx(lens_slot.x,head.x) and is_equal_approx(lens_slot.y,-head.z),"front road halo tracks the actual new lamp position")
	var road_input:PackedVector4Array=app.road_scene.road.get_shader_parameter("npc_head_sources")
	ck(road_input[0].is_equal_approx(lens_slot),"the actual active shader receives the same tracked position")
	# Child material and center brake socket can be exercised deterministically without changing NPC logic.
	renderer._set_brake(follower,true)
	ck(follower.center_brake.visible and not crossover.center_brake.visible and follower.rear_lens!=crossover.rear_lens,"real brake lamp and per-car material do not bleed to its sibling shape")
	renderer._set_brake(follower,false)
	ck(not follower.center_brake.visible,"center brake is off when not braking")
	print("TRAFFIC_TWO_TYPES ",JSON.stringify({"checks":checks,"failed":failed,"parts":initial.traffic.renderer,"scope":"true game entry and native array/mesh state; no image or X9"}))
	app.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	app.free()
	await process_frame
	quit(0 if failed.is_empty() else 1)

extends SceneTree
var miss:Array[String]=[]
func _initialize()->void:
	test.call_deferred()
func ck(b:bool,n:String)->void:
	if not b:
		miss.append(n)
		printerr("FAIL ",n)
func test()->void:
	if change_scene_to_file("res://main.tscn")!=OK:
		quit(3); return
	await scene_changed
	var app:=current_scene
	var trim:Node3D=app._executive_trim
	var data:Dictionary=trim.probe()
	var proofs:Array=[]
	var piece_count:=0
	for mount:Node3D in trim._mounts:
		var count:=0
		for batch:MultiMeshInstance3D in mount.get_children():
			var packed:=batch.multimesh
			ck(packed!=null and packed.instance_count>0 and packed.custom_aabb.has_volume(),"one nonempty material batch")
			ck(batch.layers==1<<19 and batch.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_OFF,"cabin-only; no mirror/extra shadow submit")
			# Dummy RenderingServer does not retain per-instance GPU transforms.
			# Check the exact construction inputs used for one set + their bounds.
			piece_count+=packed.instance_count
			var matched:Dictionary={}
			for group:Dictionary in trim._groups.values():
				if group.root==mount and group.material==batch.material_override:
					matched=group
					break
			ck(not matched.is_empty() and matched.boxes.size()==packed.instance_count,"matches exact production source transforms")
			if matched.is_empty():continue
			for input:Dictionary in matched.boxes:
				var size:Vector3=input.size
				var at:Vector3=input.at
				ck(packed.custom_aabb.grow(.0001).encloses(AABB(at-size/2.,size)),"box still fits the true culling envelope")
				var screen:=Rect2(-.184,-.059,.368,.118) if by_cluster(mount) else Rect2(-.173,-.080,.346,.160)
				var r:=Rect2(Vector2(at.x,at.y)-Vector2(size.x,size.y)/2.,Vector2(size.x,size.y))
				ck(not screen.intersects(r),"only outside the physical display")
			count+=1
		proofs.append([mount.name,count])
	ck(data.closed_pieces==34 and data.triangles==408 and piece_count==34 and data.draw_batches<9,"34 closed pieces, not 34 instances/submissions")
	print("TRIM_PROOF ",JSON.stringify({"checks":"geometry plane, layer, bounds","failed":miss,"batches":proofs,"source":data,"scope":"headless no visible finish/overdraw claim"}))
	app.free()
	await process_frame
	quit(1 if miss.size() else 0)

func by_cluster(m:Node3D)->bool:
	return m.name=="ExecutiveInstrumentTrim"

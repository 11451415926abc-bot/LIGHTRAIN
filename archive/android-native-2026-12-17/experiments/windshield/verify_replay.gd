extends SceneTree
const Cabin=preload("res://cabin/original_cockpit.gltf")
const Rain=preload("res://world/vault1_rain/reference_rain.gd")
var n:=0
var failed:=0
func _initialize(): call_deferred("verify")
func ok(test:bool,desc:String):
	n+=1
	if not test:
		failed+=1
		printerr("FAIL ",desc)
func verify():
	var src=load(get_script().resource_path.get_base_dir().path_join("windshield_wet.gd"))
	var car:=Cabin.instantiate() as Node3D
	root.add_child(car)
	var g:=car.find_child("VAULT1_cabin_part_401",true,false) as MeshInstance3D
	var old:=g.material_override
	var layer:=g.layers
	var rain:=Rain.new()
	root.add_child(rain)
	ok(rain.configure(car),"actual rain structure")
	var film=src.new()
	var bound:bool=film.install(car,rain._angle)
	ok(bound,"bound actual windshield, source material, two wipers")
	if not bound:
		print(g.get_aabb(), " material ",g.get_active_material(0).transparency," color ",g.get_active_material(0).albedo_color," tex ",g.get_active_material(0).albedo_texture)
		for ids in [[403,404],[406,407]]:
			var a:=car.find_child("VAULT1_cabin_part_%d"%ids[0],true,false) as MeshInstance3D
			var b:=car.find_child("VAULT1_cabin_part_%d"%ids[1],true,false) as MeshInstance3D
			print(g.to_local(a.global_position),g.to_local(b.to_global(Vector3(0.,b.get_aabb().position.y,0.))),g.to_local(b.to_global(Vector3(0.,b.get_aabb().end.y,0.))))
		quit(1)
		return
	ok(g.layers==layer and g.material_override!=old,"substitution doesn't add a mesh or layer")
	ok(rain._angle>.54 and rain._angle<.56,"production initial phase proven")
	for angle:float in [.02,.17,.35,.55,.70,.90,.98]:
		rain.seek_reference(0.0,angle,true)
		for k in 2:
			var blade:=car.find_child("VAULT1_cabin_part_%d" %[404,407][k],true,false) as MeshInstance3D
			var point:=g.to_local(blade.global_position)
			var bin:int=film.blade_bin(Vector2(point.x,point.y),k)
			ok(absi(bin-floori(angle*32.0))<=1,"actual projected rubber matches lookup phase")
	var wet_before:float=film.probe().water
	for i in 120: film.advance(1./60.,rain._angle,1.,0.,.4)
	ok(film.probe().water>wet_before+.8 and film.dry_at(31,1.)==0.0,"parked blade accumulates water without cleaning")
	var prior:=int(film.probe().sample_ticks)
	# Physically applying the real angle and feeding the same value, including OFF park.
	for step in 50:
		var phase:=lerpf(.98,0.0,float(step+1)/50.0)
		rain.seek_reference(0.,phase,true)
		film.advance(1./60.,rain._angle,1.,0.,.4)
	ok(film.dry_at(0,1.)>.98 and film.dry_at(15,1.)>.80,"OFF-return clears touched bins")
	ok(int(film.probe().sample_ticks)-prior<25,"throttled shader updates")
	for i in 310: film.advance(1./60.,0.,1.,0.,.4)
	ok(film.dry_at(0,1.)<.01,"parked blade region rewets")
	for i in 500: film.advance(1./60.,0.,1.,1.,.4)
	ok(film.probe().water<.05,"deep shelter gradually dries")
	film.advance(1./60.,.95,1.,0.,.4)
	ok(film.dry_at(15,1.)<.01,"seek jump not sweeping center")
	ok(film.blade_bin(Vector2(-.80,.38),0)==-1 and film.blade_bin(Vector2(.80,.38),1)==-1,"upper corners safely not wiped")
	film.remove()
	ok(g.material_override==old,"exact dry override restored")
	print("Windshield native mesh & phase replay: %d/%d"%[n-failed,n])
	quit(0 if failed==0 else 1)

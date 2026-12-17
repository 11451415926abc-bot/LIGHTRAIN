extends RefCounted
const SURFACE = preload("wet_glass.gdshader")
const ANCHOR := "VAULT1_cabin_part_401"
const BLADES := [[403,404],[406,407]]
const SIZE := Vector2(1.62,.79)
const BINS := 32
const MAP_SIZE := Vector2i(192,96)
const TILE_SIZE := Vector2i(256,128)
const PAUSE_STALE_SEC := 0.25
const SPAN := 1.76
var glass: MeshInstance3D
var _source: StandardMaterial3D
var _original_override: Material
var _film: ShaderMaterial
var _blade_profiles: Array[Dictionary] = []
var _stamps:=PackedFloat32Array()
var _previous:=0.0
var _clock:=0.0
var _next_publish:=0.0
var _refreshes:=0
var _water:=0.0
var _changed:=false
var _last_light:=-1.
var _last_water:=-1.
var _clock_at_publish:=0.0
var _has_active_marks:=false

func install(cabin: Node3D,initial_angle:float) -> bool:
	if glass!=null or not cabin.is_inside_tree() or not is_finite(initial_angle) or initial_angle<0.0 or initial_angle>1.0: return false
	var surface:=_find(cabin,ANCHOR)
	if surface==null or surface.mesh==null or surface.mesh.get_surface_count()!=1:
		return false
	var dims:=surface.get_aabb().size
	if Vector2(dims.x,dims.y).distance_to(SIZE)>.001 or dims.z>.0002:
		return false
	var previous:=surface.get_active_material(0) as StandardMaterial3D
	if previous==null or previous.transparency!=BaseMaterial3D.TRANSPARENCY_ALPHA_DEPTH_PRE_PASS or previous.albedo_texture!=null or previous.albedo_color.a>.11:
		return false
	var shapes:Array[Dictionary]=[]
	for pair in BLADES:
		var arm:=_find(cabin,"VAULT1_cabin_part_%d"%pair[0])
		var blade:=_find(cabin,"VAULT1_cabin_part_%d"%pair[1])
		if arm==null or blade==null or blade.mesh==null: return false
		var pivot3:=surface.to_local(arm.global_position)
		var edge_min:=surface.to_local(blade.to_global(Vector3(0.,blade.get_aabb().position.y,0.)))
		var edge_max:=surface.to_local(blade.to_global(Vector3(0.,blade.get_aabb().end.y,0.)))
		var pivot:=Vector2(pivot3.x,pivot3.y)
		var lo:=Vector2(edge_min.x,edge_min.y)-pivot
		var hi:=Vector2(edge_max.x,edge_max.y)-pivot
		if lo.dot(hi)<=0.0 or lo.length()<.05 or hi.length()>.75 or hi.length()-lo.length()<.38:
			return false
		shapes.append({"pivot":pivot,"inner":lo.length(),"outer":hi.length(),"park":hi.angle()-initial_angle*SPAN})
	_blade_profiles=shapes
	_stamps.resize(BINS)
	_stamps.fill(-500.0)
	_previous=initial_angle
	_clock=0.0
	_next_publish=0.0
	_refreshes=0
	_water=0.0
	_changed=false
	_last_light=-1.0
	_last_water=-1.0
	_clock_at_publish=0.0
	_has_active_marks=false
	_source=previous
	_original_override=surface.material_override
	_film=ShaderMaterial.new()
	_film.shader=SURFACE
	_film.render_priority=previous.render_priority
	_film.set_shader_parameter("dry_glass",previous.albedo_color)
	_film.set_shader_parameter("dry_roughness",previous.roughness)
	_film.set_shader_parameter("sweep_map",ImageTexture.create_from_image(_bake_sweeps()))
	_film.set_shader_parameter("droplets",ImageTexture.create_from_image(_bake_drops()))
	var blank:=PackedFloat32Array()
	blank.resize(BINS)
	_film.set_shader_parameter("cleared",blank)
	glass=surface
	glass.material_override=_film
	return true

func remove()->void:
	if is_instance_valid(glass) and glass.material_override==_film:
		glass.material_override=_original_override
	glass=null
	_blade_profiles.clear()
	_film=null
	_source=null

func _find(root:Node3D,n:String)->MeshInstance3D:
	var matches:=root.find_children(n,"MeshInstance3D",true,false)
	return matches[0] as MeshInstance3D if matches.size()==1 else null

func blade_bin(on_glass:Vector2, blade_index:int)->int:
	var blade:=_blade_profiles[blade_index]
	var from:Vector2=on_glass-blade.pivot
	var radius:=from.length()
	if radius<float(blade.inner) or radius>float(blade.outer):
		return -1
	var phase:=wrapf(from.angle()-float(blade.park),0.0,TAU)
	if phase>SPAN:
		return -1
	return clampi(floori(phase/SPAN*BINS),0,BINS-1)

func _bake_sweeps()->Image:
	var bytes:=PackedByteArray()
	bytes.resize(MAP_SIZE.x*MAP_SIZE.y*2)
	for y in MAP_SIZE.y:
		for x in MAP_SIZE.x:
			var xy:Vector2=(Vector2(x+.5,y+.5)/Vector2(MAP_SIZE)-Vector2(.5,.5))*SIZE
			var offset:=(y*MAP_SIZE.x+x)*2
			bytes[offset]=blade_bin(xy,0)+1
			bytes[offset+1]=blade_bin(xy,1)+1
	return Image.create_from_data(MAP_SIZE.x,MAP_SIZE.y,false,Image.FORMAT_RG8,bytes)

func _bake_drops()->Image:
	var rng:=RandomNumberGenerator.new()
	rng.seed=605177
	var out:=PackedByteArray()
	out.resize(TILE_SIZE.x*TILE_SIZE.y*2)
	for index in 160:
		var center:=Vector2i(rng.randi_range(0,TILE_SIZE.x-1),rng.randi_range(0,TILE_SIZE.y-1))
		var wide:=rng.randf_range(1.0,2.4)
		var tall:=rng.randf_range(1.1,2.8) if index<146 else rng.randf_range(3.7,8.0)
		var opacity:=rng.randf_range(.32,1.0)
		for x in range(-ceili(wide),ceili(wide)+1):
			for y in range(-ceili(tall),ceili(tall)+1):
				var d:=Vector2((float(x)+.18*float(y))/wide,float(y)/tall)
				var q:=d.length()
				if q>1.0:continue
				var p:=(posmod(center.y+y,TILE_SIZE.y)*TILE_SIZE.x+posmod(center.x+x,TILE_SIZE.x))*2
				out[p]=maxi(out[p],roundi(255.*opacity*(1.0-smoothstep(.47,1.0,q))))
				out[p+1]=maxi(out[p+1],roundi(255.*maxf(0.,d.normalized().dot(Vector2(-.6,.8)))*smoothstep(.15,.85,q)))
	return Image.create_from_data(TILE_SIZE.x,TILE_SIZE.y,false,Image.FORMAT_RG8,out)

## One call after the real application of the blades; no timer runs a fake cycle.
## rain_strength = normalized real exterior grade; shelter = normalized precipitation
## blockage at the player. An unchanged (parked) blade never refreshes dry timestamps.
func advance(dt:float, angle:float, rain_strength:float, shelter:float, headlight_level:float=0.0)->void:
	if _film==null or not is_finite(dt) or dt<=0.0 or not is_finite(angle) or angle<0.0 or angle>1.0:
		return
	var rain:=clampf(rain_strength,0.0,1.0) if is_finite(rain_strength) else 0.0
	var cover:=clampf(shelter,0.0,1.0) if is_finite(shelter) else 0.0
	var lamp:=clampf(headlight_level,0.0,1.0) if is_finite(headlight_level) else 0.0
	var target:=rain*(1.0-cover)
	_clock+=minf(dt,PAUSE_STALE_SEC)
	_water=lerpf(_water,target,1.0-exp(-minf(dt,.25)*(1.20 if target>_water else .38)))
	var moved:=absf(_previous-angle)
	# Large angle discontinuities are a replay seek/reset, not a real wiped swath.
	if moved>.00001 and moved<=minf(1.0,3.0*minf(dt,.040)+.025):
		var begin:=clampi(floori(minf(angle,_previous)*BINS),0,BINS-1)
		var end:=clampi(floori(maxf(angle,_previous)*BINS),0,BINS-1)
		for i in range(begin,end+1):_stamps[i]=_clock
		_has_active_marks=true
		_changed=true
	_previous=angle
	if _clock<_next_publish:
		return
	_next_publish=_clock+.041
	if _changed or (_has_active_marks and _clock-_clock_at_publish>.09):
		var marks:=PackedFloat32Array()
		marks.resize(BINS)
		_has_active_marks=false
		for i in BINS:
			marks[i]=dry_at(i,rain*(1.0-cover))
			_has_active_marks=_has_active_marks or marks[i]>.001
		_film.set_shader_parameter("cleared",marks)
		_clock_at_publish=_clock
		_changed=false
	if absf(_water-_last_water)>.002:
		_film.set_shader_parameter("wet_amount",_water)
		_last_water=_water
	if absf(lamp-_last_light)>.005:
		_film.set_shader_parameter("lamps",lamp)
		_last_light=lamp
	_refreshes+=1

func dry_at(bin:int, rain:float)->float:
	if bin<0 or bin>=BINS:return 0.0
	var age:=_clock-_stamps[bin]
	return 1.0-smoothstep(.17,lerpf(7.0,2.8,clampf(rain,0.,1.)),age)

func probe()->Dictionary:
	return {"installed":is_instance_valid(glass),"water":_water,"sample_ticks":_refreshes,"blade_profiles":_blade_profiles.duplicate(true)}

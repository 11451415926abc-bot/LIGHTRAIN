extends SceneTree
const Main=preload("res://main.tscn")
const SIZE:=Vector2i(896,414)
const UI:=Vector2(768,340)
var living: Node3D
var capture: AudioEffectCapture
var bus:=0
var fired: Array[String]=[]
var output: String
var result: Dictionary={}

func _initialize():
	call_deferred("verify")

func wait_sec(seconds:float)->void:
	await create_timer(seconds,true,false,true).timeout

func tap(point:Vector2)->void:
	var press:=InputEventMouseButton.new()
	press.button_index=MOUSE_BUTTON_LEFT
	press.position=point
	press.pressed=true
	root.push_input(press,true)
	await process_frame
	var release:=press.duplicate() as InputEventMouseButton
	release.pressed=false
	root.push_input(release,true)
	await process_frame

func radio_point(local_canvas:Vector2)->Vector2:
	var center:MeshInstance3D=living._live_cabin._center
	var uv:=local_canvas/UI
	var xyz:=Vector3((uv.x-.5)*.346,(.5-uv.y)*.160,0.0)
	return living.main_camera.unproject_position(center.to_global(xyz))

func stage(tag:String)->Dictionary:
	await wait_sec(.22)
	capture.clear_buffer()
	await wait_sec(.75)
	var raw:=capture.get_buffer(capture.get_frames_available())
	var sum:=0.0
	var peak:=0.0
	var above:=0
	var pcm:=PackedByteArray()
	pcm.resize(raw.size()*4)
	for i in raw.size():
		var v:Vector2=raw[i]
		sum+=v.length_squared()
		peak=maxf(peak,maxf(absf(v.x),absf(v.y)))
		if maxf(absf(v.x),absf(v.y))>1e-6:above+=1
		pcm.encode_s16(i*4,roundi(clampf(v.x,-1.,1.)*32767.))
		pcm.encode_s16(i*4+2,roundi(clampf(v.y,-1.,1.)*32767.))
	var wave:=AudioStreamWAV.new()
	wave.format=AudioStreamWAV.FORMAT_16_BITS
	wave.mix_rate=roundi(AudioServer.get_mix_rate())
	wave.stereo=true
	wave.data=pcm
	wave.save_to_wav(output.path_join(tag+".wav"))
	var data:Dictionary=living.reference_cabin_probe().readings
	var audio:AudioStreamPlayer=living._drive_audio
	var captions=preload("res://cabin/live_ui/panel_draw.gd").new()
	var label: String=captions.control_caption(&"driveAudio",data.get("audio_on"))
	captions.free()
	var screen:Node=living._live_cabin._views[2].get_child(0)
	return {"frames":raw.size(),"rate":wave.mix_rate,"rms":sqrt(sum/maxf(1.,2.0*raw.size())),"peak":peak,"nonzero_frames":above,
		"pipeline_audio_on":data.get("audio_on"),"display_audio_on":screen.data.get("audio_on"),"display_caption":label,
		"weather":data.get("weather"),"engine_rpm":living._drive.rpm,"rain_target":audio.synth.target.z,"motor_target":audio.synth.target.x,
		"capture_pushed_frames":capture.get_pushed_frames(),"capture_discarded_frames":capture.get_discarded_frames()}

func fail(reason:String)->void:
	result.reason=reason
	commit(false)

func commit(ok:bool)->void:
	result.accepted=ok
	result.actions=fired
	var report:=FileAccess.open(output.path_join("audit.json"),FileAccess.WRITE)
	report.store_string(JSON.stringify(result,"  ")+"\n")
	report.close()
	print("AUDIBLE_TOGGLE ",JSON.stringify(result))
	quit(0 if ok else 1)

func verify()->void:
	output=OS.get_environment("LR_AUDIO_OUT")
	if output.is_empty() or not DirAccess.dir_exists_absolute(output): quit(2);return
	root.size=SIZE
	capture=AudioEffectCapture.new()
	capture.buffer_length=2.0
	bus=AudioServer.get_bus_index("Master")
	AudioServer.add_bus_effect(bus,capture)
	living=Main.instantiate()
	root.add_child(living)
	await process_frame
	await wait_sec(.22)
	result["viewport"]=str(root.get_visible_rect().size)
	result["audio_env"]=OS.get_environment("PULSE_SERVER")
	var enter:Button=living._native_home._home.enter
	for poll in 36:
		if enter.is_visible_in_tree() and not enter.disabled: break
		await wait_sec(.17)
	result["ready"]= {"supported":living._controls.supported,"world":living._controls._world_open,"button":enter.text}
	if not enter.is_visible_in_tree() or enter.disabled:
		fail("production entry not enabled on current reference build");return
	await tap(enter.get_global_rect().get_center())
	if not living._controls.active:
		fail("physical start click did not board");return
	living._live_cabin.clicked.connect(func(action:StringName):fired.append(String(action)))
	var focus:=radio_point(Vector2(173,30))
	result["focus_px"]=str(focus)
	result["focus_route"]=String(living._live_cabin.screen_action_at(focus))
	await tap(focus)
	await wait_sec(.6)
	if fired!=["focusConsole"]:
		fail("actual center face focus pointer did not fire");return
	var audio:=radio_point(Vector2(384,230))
	result["audio_px"]=str(audio)
	result["audio_route"]=String(living._live_cabin.screen_action_at(audio))
	var on:=await stage("01-on")
	await tap(audio)
	var off:=await stage("02-off")
	audio=radio_point(Vector2(384,230))
	await tap(audio)
	var reopened:=await stage("03-reopened")
	result["stages"]=[on,off,reopened]
	var ok:=fired==["focusConsole","driveAudio","driveAudio"]
	for rec in [on,off,reopened]:
		ok=ok and rec.frames>=int(rec.rate*.60) and rec.display_audio_on==rec.pipeline_audio_on and rec.weather=="storm"
	ok=ok and on.rms>.001 and off.rms<.00001 and reopened.rms>.001
	ok=ok and on.display_caption=="开" and off.display_caption=="关" and reopened.display_caption=="开"
	ok=ok and on.motor_target>0 and on.rain_target>0 and reopened.motor_target>0 and reopened.rain_target>0
	AudioServer.remove_bus_effect(bus,AudioServer.get_bus_effect_count(bus)-1)
	living.queue_free()
	await wait_sec(.20)
	commit(ok)

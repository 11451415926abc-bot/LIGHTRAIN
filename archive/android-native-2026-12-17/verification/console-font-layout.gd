extends SceneTree
const Center = preload("res://cabin/live_ui/panel_draw.gd")
const State = preload("res://cabin/live_ui/cabin_state.gd")
var checked:=0
var bad:Array[String]=[]
func _initialize()->void: run.call_deferred()
func fit(value:String,width:float,size:int)->bool:
	var font:Font=Center.UI_FONT
	for i:int in range(value.length()):
		if not font.has_char(value.unicode_at(i)):return false
	return font.get_string_size(value,HORIZONTAL_ALIGNMENT_LEFT,-1,size).x<=width
func run()->void:
	var p:=Center.new()
	var values:Dictionary={
		&"driveSport":["sport","comfort","reference",null],
		&"driveCruise":[true,false,null],
		&"driveAeb":[0,1,2,3,null],
		&"driveWiper":[0,1,2,null],
		&"driveAudio":[true,false,null],
		&"driveWeather":["storm","heavy","moderate","drizzle",null],
		&"hudToggle":[true,false,null],
		&"nightPanel":[true,false,null],
		&"screenDim":[true,false,null],
	}
	for k:Array in State.KEYS:
		var action:StringName=k[0]
		var width:float=k[2].size.x-140.
		for value:Variant in values[action]:
			checked+=1
			var short:String=Center.CAPTIONS[action]
			var caption:String=p.control_caption(action,value)
			if not fit(short,width,32) or not fit(caption,77.,25):
				bad.append(String(action)+":"+caption)
	p.free()
	print("COCKPIT_CENTER_TEXT ",JSON.stringify({"checked":checked,"failed":bad,"title_px":32,"state_px":25,"hit_rectangles":"unaltered","limits":"real licensed font widths; no rendered or phone legibility claim"}))
	quit(1 if bad.size() else 0)

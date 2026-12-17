shader_type spatial;
render_mode blend_mix, depth_prepass_alpha, cull_disabled;
uniform vec4 dry_glass : source_color = vec4(0.62,0.71,0.79,0.10);
uniform float dry_roughness : hint_range(0.0,1.0) = 0.08;
uniform sampler2D sweep_map : filter_nearest, repeat_disable;
uniform sampler2D droplets : filter_linear, repeat_enable;
uniform float cleared[32];
uniform float wet_amount = 0.0;
uniform float lamps = 0.0;
varying vec2 glass_uv;

void vertex() {
	// This mesh is the actual imported 1.62 x .79 m windshield in local metres.
	glass_uv = VERTEX.xy / vec2(1.62, .79) + vec2(.5);
}

void fragment() {
	vec2 indices = round(texture(sweep_map, glass_uv).rg * 255.0);
	int a = clamp(int(indices.x) - 1, 0, 31);
	int b = clamp(int(indices.y) - 1, 0, 31);
	float dry = max(cleared[a] * step(.5, indices.x), cleared[b] * step(.5, indices.y));
	vec2 drops = texture(droplets, glass_uv * vec2(4.0,2.0)).rg;
	float edge = smoothstep(.0,.027,glass_uv.x) * (1.0-smoothstep(.973,1.0,glass_uv.x));
	float water = drops.r * edge * wet_amount * (1.0 - dry * .97);
	float glint = drops.g * water;
	float beam_spread = (1.0-smoothstep(.06,.47,abs(glass_uv.x-.5))) * (1.0-smoothstep(.0,.72,glass_uv.y));
	ALBEDO = mix(dry_glass.rgb, vec3(.52,.60,.65), water * .22);
	ROUGHNESS = mix(dry_roughness,.26,water);
	SPECULAR = mix(.5,.61,water);
	// No refraction/screen read. The light hint is weak, bounded and sourced from
	// actual player lamps; it does not simulate extra lamp spill on the road.
	EMISSION = vec3(.82,.93,1.0) * glint * (.016 + .036 * lamps * beam_spread);
	ALPHA = min(dry_glass.a + water * .064, .175);
}

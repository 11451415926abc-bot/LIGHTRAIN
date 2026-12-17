# Optional real windshield water
Production is `windshield_wet.gd` + `wet_glass.gdshader` side by side. No own processing or extra meshes. Only the original VAULT1 _401 material override is changed (same layer/host depth-prepass mode); remove() reinstates the previous override. Rejects different anchor dimensions, unsupported material or missing blade geometry rather than guessing.

Minimal host addition to existing rain script (proposed only, no migration code changed):
```gdscript
func windshield_sample() -> Vector3:
    return Vector3(_angle, clampf(float(_air[5])/.265,0.0,1.0) if _air.size()>5 else 0., _shelter)
```
After valid rain configure/staging, install(cabin, sample.x) at the CURRENT angle corresponding to the current actual meshes. Call advance(dt, sample.x, sample.y, sample.z, headlight_hint) once per real rain tick, after blade transforms and _sync(), including OFF parking motion. Use actual light state, e.g. off and position 0, low .45, high 1. Do not use timestamps independent of the rain tick. Host removes on teardown while glass exists, and can disable until the visual approval. For known replay seeks, add no catch-up motion and supply the new sample; a phase jump beyond the normal active cap is automatically ignored.

Authored 2-channel droplets focus on small thin blobs, not tint blankets; shader cap adds .064 to base alpha on the very heaviest local bead, shader requires two small texel samples per glass fragment, no full-frame texture/blur/depth query/readback. Static 192×96 RG8 phase map and 256×128 RG8 optically patterned tile total 102,400 uncompressed bytes, shared both blades in a single pass. A 32-value uniform marks swept angles, accumulated during physical movement including the easing back to park. Unwiped corner fades in shelter; when wet, previously wiped areas re-wet over ~2.8s at heaviest rate. No cleanup state shared with the camera, cockpit, left/right panes, rearview or exterior weather.

From app root with original cockpit/rain one can run `godot --headless --path . -s /absolute/path/to/windshield-wet/verify_replay.gd`. Headless cannot assess shader appearance or render compilation. Require the integrated Mobile renderer to show (1) same storm road/cabin at parked/actual wipe midphase, (2) solid tunnel low-beam without black mirror/road washout, (3) default-off identical dry viewport and unchanged actual center mirror. If not acceptable, remove the overriding material and leave the original display.

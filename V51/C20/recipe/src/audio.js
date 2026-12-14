  // C20: cache the original deterministic sound buffers, never create/resume
  // a playback context before the gesture. A device mismatch regenerates
  // using the original AudioContext factory at the device's native rate.
  c20Cache:null, c20PreMs:0, c20WarmHit:false,
  makeC20Beds(factory) {
    return [this._makeStereoPinkBuf(3.7,104729,factory),
            this._makeRainPatterBuf(4.3,factory),
            this._makeStereoPinkBuf(3.1,224737,factory),
            this._makeStereoPinkBuf(2.9,350377,factory)];
  },
  prepareC20Beds() {
    if (this.inited || this.c20Cache || !window.AudioBuffer ||
        !(window.AudioContext||window.webkitAudioContext) || _urlParams.get('legacyC20')==='1') return;
    const t=performance.now();
    try {
      const factory={
        sampleRate:48000,
        createBuffer(numberOfChannels,length,sampleRate){
          return new AudioBuffer({numberOfChannels,length,sampleRate});
        }
      };
      const high=this.makeC20Beds(factory);
      factory.sampleRate=44100;
      this.c20Cache={48000:high,44100:this.makeC20Beds(factory)};
    } catch(e) { this.c20Cache=null; }
    this.c20PreMs=performance.now()-t;
  },
  useC20Beds(factory) {
    const cache=this.c20Cache?.[factory.sampleRate];
    this.c20Cache=null;
    this.c20WarmHit=!!(cache && cache.length===4 && cache.every(b=>b.sampleRate===factory.sampleRate && b.numberOfChannels===2));
    return this.c20WarmHit?cache:this.makeC20Beds(factory);
  },

// C19. Completed gameplay frames only. Milliseconds of rAF time, not temperature.
const PERF_GATE = {
  effects: [], degraded: false, _inTunnel: false, exitLeft: 0,
  register(name, degrade, restore) { this.effects.push({name, degrade, restore}); },
  apply(down) {
    if (down === this.degraded) return;
    this.degraded = down;
    for (const fx of this.effects) {
      try { if (down) fx.degrade(); else fx.restore(); }
      catch (e) { console.error('C19 effect', fx.name, e); }
    }
  },
  restoreAll() { this.apply(false); },
  tick(inTunnel, dt, fresh, q) {
    if (NO_TUNNEL_GATE || !this.effects.length) return;
    if (inTunnel) this.exitLeft=0;
    else if (this._inTunnel) this.exitLeft=6;
    this._inTunnel=inTunnel;
    if (fresh && this.degraded && q.recovered >= 6) this.restoreAll();
    else if (fresh && !this.degraded && this.exitLeft > 0 && q.critical >= 2) {
      this.apply(true); this.exitLeft=0;
    }
    this.exitLeft=Math.max(0,this.exitLeft-dt);
  }
};
const C19Q = {
  ms:0, frames:0, slow:0, fps:0, slowShare:0, windows:0,
  bad:0, critical:0, severe:0, recovered:0, high:0, cool:0, since:1e5,
  resizeMs:0, reason:'', lastReason:'', shifts:0, warmPasses:0, warmMs:0,
  resetSample() {
    this.ms=this.frames=this.slow=this.fps=this.slowShare=0;
    this.high=this.recovered=this.bad=this.critical=this.severe=0;
    this.reason='';this.resizeMs=0;
    PERF_GATE._inTunnel=false; PERF_GATE.exitLeft=0;
  },
  sample(elapsed) {
    this.ms+=elapsed;this.frames++;
    if (elapsed>25) this.slow++;
    if (this.ms<1000) return false;
    this.fps=1000*this.frames/this.ms;this.slowShare=this.slow/this.frames;
    this.ms=this.frames=this.slow=0;this.windows++;
    this.severe=this.fps<40?this.severe+1:0;
    this.critical=this.fps<46?this.critical+1:0;
    this.bad=(this.fps<54||(this.fps<57&&this.slowShare>=.12))?this.bad+1:0;
    this.recovered=this.fps>=55&&this.slowShare<=.08?this.recovered+1:0;
    this.high=this.fps>=58&&this.slowShare<=.035&&this.cool<=0?this.high+1:0;
    return true;
  },
  step(elapsed,current,cap,inTunnel) {
    this.resizeMs=0;this.reason='';
    const sec=Math.min(250,elapsed)*.001;
    this.cool=Math.max(0,this.cool-sec);this.since+=sec;
    const fresh=this.sample(Math.min(250,elapsed));
    const reduced=PERF_GATE.degraded;
    PERF_GATE.tick(inTunnel,sec,fresh,this);
    if (!fresh || cap<=0 || reduced!==PERF_GATE.degraded) return current;
    // Require persistent overload. Retain the 45 s cooldown except under sustained severe pressure.
    const urgent=(this.severe>=2 && this.since>=8) || (this.critical>=2 && current>1.65 && this.since>=30);
    let target=current;
    if (current>1.25 && (urgent || (this.bad>=3 && this.cool<=0))) {
      target=Math.max(1.25,Math.round((current-.20)*100)/100);
      this.reason=urgent?'critical':'sustained';
      this.cool=45;
    } else if (current<cap-.02 && this.cool<=0 && this.high>=15) {
      target=Math.min(cap,Math.round((current+(FAST_DPR ? .10 : .05))*100)/100);
      this.reason='stable';this.cool=30;
    }
    if (target!==current) {
      this.shifts++;this.lastReason=this.reason;
      this.bad=this.high=this.critical=this.severe=this.since=0;
    }
    return target;
  }
};

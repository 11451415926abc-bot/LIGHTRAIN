  locked:true, pending:false, prior:null, warning:'',
  warn(message) {
    this.warning=message;
    if (STATE.started) UI.toast(message,5300);
  },
  load() {
    try {
      this.prior=localStorage.getItem(SAVE_KEY_V49);
      // Read a visible previous save once as a starting point. Never write to its key.
      const raw=this.prior ?? localStorage.getItem('lightrain.c19.trial') ?? localStorage.getItem('lightrain.c18.trial') ?? localStorage.getItem('lightrain.v49') ?? localStorage.getItem(CONFIG.STORAGE_KEY);
      if (raw!==null) {
        const v=JSON.parse(raw);
        if (!v || typeof v!=='object' || Array.isArray(v) ||
            !Number.isSafeInteger(v.trips) || v.trips<0 ||
            !Number.isSafeInteger(v.totalMeters) || v.totalMeters<0 ||
            (v.version!=null && ![1,2].includes(v.version))) throw Error('unsupported save');
        const d=this.data;
        d.trips=v.trips;d.totalMeters=v.totalMeters;d.version=2;
        if (PHONE_MODELS.some(m=>m.id===v.phoneModel)) d.phoneModel=v.phoneModel;
        if (typeof v.weatherMode==='string' && Object.hasOwn(WEATHER_PRESETS,v.weatherMode)) d.weatherMode=v.weatherMode;
        if (Number.isInteger(v.aebLevel)&&v.aebLevel>=0&&v.aebLevel<=3) d.aebLevel=v.aebLevel;
      }
      this.locked=false;
    } catch(e) {this.locked=true;this.warn('无法读取存档，本次仅临时游玩。');}
  },
  save() {
    if (this.locked) return false;
    try {
      if (localStorage.getItem(SAVE_KEY_V49)!==this.prior) {
        this.locked=true;this.warn('另一窗口已改变进度，本次暂停保存。');return false;
      }
      const value=JSON.stringify(this.data);
      localStorage.setItem(SAVE_KEY_V49,value);
      this.prior=value;
      const retry=this.pending;this.pending=false;this.warning='';
      if (retry && STATE.started) UI.toast('已恢复保存',2500);
      return true;
    } catch(e) {if (!this.pending) this.warn('保存暂时失败，下次保存时重试。');this.pending=true;return false;}
  },

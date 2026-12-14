from pathlib import Path as P
import difflib,hashlib
f=next(P('.').glob('V51C17_*html'));s=f.read_text();assert hashlib.sha256(f.read_bytes()).hexdigest()=='8b8035325ecb7f0887440499a45a262442b888b8c46beb272a744aab344a73e2'
v=s
def sub(x,y):
 global v
 assert v.count(x)==1
 v=v.replace(x,y)
sub("  nsMigrated: false,\n  load() {","""  nsMigrated: false,
  locked: true,
  pending: false,
  prior: null,
  warning: '',
  warn(message) {
    this.warning = message;
    if (STATE.started && typeof UI !== 'undefined') UI.toast(message, 5800);
  },
  load() {""")
sub("      if (!raw && !LEGACY_SAVE) {","""      this.prior = raw;
      if (raw === null && !LEGACY_SAVE) {""")
sub("      if (raw) {\n        const parsed = JSON.parse(raw);","""      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)
          || !Number.isSafeInteger(parsed.trips) || parsed.trips < 0
          || !Number.isSafeInteger(parsed.totalMeters) || parsed.totalMeters < 0
          || (parsed.version != null && ![1,2].includes(parsed.version))) {
          throw new Error('Unsupported save');
        }""")
sub("    } catch (e) {}\n  },\n  save() {\n    try {\n      if (LEGACY_SAVE) {\n        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(this.data));\n      } else {\n        const payload = JSON.stringify(this.data);\n        localStorage.setItem(SAVE_KEY_V49, payload);", """      this.locked = false;
    } catch (e) {
      this.locked = true;
      this.warn('无法确认旧存档，已暂停写入。本次进度仅在内存中。');
    }
  },
  save() {
    if (this.locked) return false;
    try {
      const key = LEGACY_SAVE ? CONFIG.STORAGE_KEY : SAVE_KEY_V49;
      if (localStorage.getItem(key) !== this.prior) {
        this.locked = true;
        this.warn('存档已在别处改变，已停止覆盖。本次进度仅在内存中。');
        return false;
      }
      const payload = JSON.stringify(this.data);
      localStorage.setItem(key, payload);
      this.prior = payload;
      if (!LEGACY_SAVE) {""")
sub("    } catch (e) {}\n  },\n  flushMeters() {","""      const recovered = this.pending;
      this.pending = false;
      this.warning = '';
      if (recovered && STATE.started && typeof UI !== 'undefined') UI.toast('进度已重新保存', 2500);
      return true;
    } catch (e) {
      if (!this.pending) this.warn('本次保存失败，进度暂留内存，下次保存时重试。');
      this.pending = true;
      return false;
    }
  },
  flushMeters() {""")
sub("      STATE.savedBaseZ = STATE.wheelOdoMeters;\n      this.save();\n    }\n  }\n};", """      STATE.savedBaseZ = STATE.wheelOdoMeters;
      this.save();
    } else if (this.pending && !this.locked) {
      this.save();
    }
  }
};""")
sub("  UI.toast('轻踩油门出发 · 轻触左侧手机可换机与接单', 2600);","  if (STORAGE.warning) UI.toast(STORAGE.warning, 5800);\n  else UI.toast('轻踩油门出发 · 轻触左侧手机可换机与接单', 2600);")
P('review17/storage-prototype.patch').write_text(''.join(difflib.unified_diff(s.splitlines(True),v.splitlines(True),'a/'+f.name,'b/'+f.name)))
P('review17/tmp-guard.html').write_text(v)
P('review17/compiled-check.js').write_text(v.split('<script>')[1].split('</script>')[0])

          // C18. Sample at the same point as C17. No extra render or blocking GPU readback.
          if (STATE.started) {
            const cur=renderer.getPixelRatio();
            const next=C18Q.step(elapsedMs,cur,Math.min(window.devicePixelRatio || 1,RENDER_PIPELINE.maxPixelRatio),ENV.shelterFactor>.05);
            DIAG.dprCooldownSec=C18Q.cool;
            if (next!==cur) {
              const begin=performance.now();
              renderer.setPixelRatio(next);
              C18Q.resizeMs=performance.now()-begin;
              _activeDprCap=next;
            }
          }

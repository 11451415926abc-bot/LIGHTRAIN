          // C18. Warm the first rear-facing views in existing RTs. Restore poses below,
          // before the original three mirrors refresh for the cover and before driving.
          if (MIRROR_RT.ready && tunnelObj && bridgeObj) {
            const startedAt=performance.now();
            tunnelObj.group.position.z=tunnelObj.zone.startZ-tunnelObj.midZ+9;
            bridgeObj.group.position.z=bridgeObj.zone.startZ-bridgeObj.midZ+9;
            renderRealMirrors(true,true);
            C18Q.warmMs=performance.now()-startedAt;
          }

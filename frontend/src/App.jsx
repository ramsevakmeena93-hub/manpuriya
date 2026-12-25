import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const GAME_SCRIPTS = [
  '/game/00-cloud-save.js',
  '/game/01-setup-and-house.js',
  '/game/02-jeep-and-man.js',
  '/game/03-inside-house.js',
  '/game/04-yard-shed-vehicles.js',
  '/game/05-village.js',
  '/game/06-bazaar.js',
  '/game/07-controls.js',
  '/game/08-shops-money-map.js',
  '/game/09-cars-people-police.js',
  '/game/10-graphics-and-loop.js',
  '/game/11-farming-and-levels.js',
  '/game/12-graphics-weather-daynight.js',
  '/game/13-missions-and-settings.js',
  '/game/14-dealership-and-guide.js',
  '/game/15-realistic-car-upgrade.js',
  '/game/16-gltf-asset-loader.js',
  '/game/17-voice-and-sfx.js',
  '/game/18-grand-gate.js',
  '/game/19-city-showroom-and-houses.js',
];

const LOADING_TIPS = [
  'Tip: Drive to Kumbhraj Petrol Pump near the Bazaar to refuel from inside your car!',
  'Tip: Buy farmland plots near your house to plow, plant, water, and harvest crops.',
  'Tip: Use Left Joystick / WASD to move, Right side to look/aim, Space to handbrake.',
  'Tip: Load धनिया (coriander) from your shed and sell it at Kumbhraj Mandi for ₹600.',
];

export default function App() {
  const initializedRef = useRef(false);
  const [loadPct, setLoadPct] = useState(0);
  const [loadLabel, setLoadLabel] = useState('Initializing 3D Engine...');
  const [ready, setReady] = useState(false);
  const [screen, setScreen] = useState('loading'); // loading | menu | playing
  const [modal, setModal] = useState(null); // null | settings | missions | pause | garage | character
  const [tipIdx, setTipIdx] = useState(0);
  const [gfx, setGfx] = useState(() => localStorage.getItem('manpura-gfx') || 'HIGH');
  const [vol, setVol] = useState(() => Number(localStorage.getItem('manpura-vol') ?? 1.0));
  const [installPrompt, setInstallPrompt] = useState(null);
  const [, setMissionTick] = useState(0);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTipIdx((i) => (i + 1) % LOADING_TIPS.length), 2600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onUpdate = () => setMissionTick((t) => t + 1);
    window.addEventListener('manpura-missions-updated', onUpdate);
    return () => window.removeEventListener('manpura-missions-updated', onUpdate);
  }, []);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    window.THREE = { ...THREE, GLTFLoader };

    let cancelled = false;
    let loadedCount = 0;
    Promise.all(
      GAME_SCRIPTS.map(
        (src) =>
          new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.async = false; // Parallel download, strict in-order execution
            script.onload = () => {
              if (cancelled) return;
              loadedCount += 1;
              setLoadPct(Math.round((loadedCount / GAME_SCRIPTS.length) * 100));
              setLoadLabel(`Loading ${src.replace('/game/', '')}...`);
              resolve();
            };
            script.onerror = () => reject(new Error(`Failed to load ${src}`));
            document.body.appendChild(script);
          })
      )
    ).then(() => {
      if (cancelled) return;
      setLoadLabel('मानपुरा गाँव तैयार है · World Ready');
      setReady(true);
      setTimeout(() => setScreen('menu'), 300);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {/* 1. AAA LOADING SCREEN */}
      {screen === 'loading' && (
        <div id="loader-screen">
          <div className="loader-card">
            <div className="loader-badge">MANPURA OPEN WORLD · v2.0</div>
            <h1>मानपुरा 3D</h1>
            <p className="loader-sub">कुंभराज, गुना · Real Indian Village Simulator</p>
            <div className="loader-bar-wrap">
              <div className="loader-bar-fill" style={{ width: `${loadPct}%` }} />
            </div>
            <div className="loader-meta">
              <span>{loadLabel}</span>
              <span>{loadPct}%</span>
            </div>
            <p className="loader-tip">{LOADING_TIPS[tipIdx]}</p>
            {ready && (
              <button id="enter-btn" onClick={() => setScreen('menu')}>
                ▶ CONTINUE
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2. AAA MAIN MENU OVER LIVE 3D VILLAGE */}
      {screen === 'menu' && (
        <div id="main-menu">
          <div className="menu-left">
            <div className="menu-logo-badge">OPEN WORLD 3D</div>
            <h1 className="menu-title">MANPURA</h1>
            <p className="menu-subtitle">मानपुरा · हमारा गाँव · कुंभराज</p>
            <div className="menu-actions">
              <button
                className="menu-primary"
                onClick={() => {
                  try {
                    if (typeof audio === 'function') audio();
                    if ('speechSynthesis' in window) {
                      window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
                    }
                  } catch (e) {}
                  setScreen('playing');
                }}
              >
                ▶ START / CONTINUE GAME
              </button>
              <div className="menu-grid">
                <button onClick={() => setModal('garage')}>🚗 GARAGE</button>
                <button onClick={() => setModal('character')}>🧑 CHARACTER</button>
                <button onClick={() => setModal('missions')}>🎯 MISSIONS</button>
                <button onClick={() => setModal('settings')}>⚙ SETTINGS</button>
              </div>
              {installPrompt && (
                <button
                  className="menu-install"
                  onClick={async () => {
                    installPrompt.prompt();
                    await installPrompt.userChoice;
                    setInstallPrompt(null);
                  }}
                >
                  📲 INSTALL APP (Add to Home Screen)
                </button>
              )}
            </div>
          </div>
          <div className="menu-footer">
            <span>MANPURA 3D · v2.0 AAA Edition</span>
            <span>Desktop (WASD + Mouse) &amp; Mobile Touch Ready</span>
          </div>
        </div>
      )}

      {/* 3. MODALS (Settings, Missions, Pause, Garage, Character) */}
      {modal && (
        <div id="aaa-modal-backdrop" onClick={() => setModal(null)}>
          <div id="aaa-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pro-head">
              <b>
                {modal === 'settings' && '⚙ SETTINGS'}
                {modal === 'missions' && '🎯 MISSIONS'}
                {modal === 'pause' && '⏸ PAUSED'}
                {modal === 'garage' && '🚗 GARAGE & VEHICLES'}
                {modal === 'character' && '🧑 CHARACTER & LEVEL'}
              </b>
              <button onClick={() => setModal(null)}>✕</button>
            </div>

            {modal === 'pause' && (
              <div className="pause-stack">
                <button className="menu-primary" onClick={() => setModal(null)}>
                  ▶ RESUME GAME
                </button>
                <button onClick={() => setModal('missions')}>🎯 MISSIONS</button>
                <button onClick={() => setModal('settings')}>⚙ SETTINGS</button>
                <button
                  onClick={() => {
                    setModal(null);
                    setScreen('menu');
                  }}
                >
                  🏠 MAIN MENU
                </button>
              </div>
            )}

            {modal === 'settings' && (
              <>
                <div className="pro-sec">
                  <label>Graphics Quality</label>
                  <div className="pro-row">
                    {['LOW', 'MEDIUM', 'HIGH', 'ULTRA'].map((q) => (
                      <button
                        key={q}
                        className={gfx === q ? 'active' : ''}
                        onClick={() => {
                          setGfx(q);
                          window.MANPURA_GFX?.setQuality(q);
                        }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pro-sec">
                  <label>🔊 Sound Volume ({Math.round(vol * 100)}%)</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={vol}
                    style={{ width: '100%', accentColor: '#ff9f1c' }}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setVol(v);
                      window.MANPURA_SFX?.setVolume(v);
                    }}
                  />
                </div>
                <div className="pro-sec">
                  <label>Time of Day</label>
                  <div className="pro-row">
                    {['Morning', 'Afternoon', 'Sunset', 'Night'].map((t) => (
                      <button key={t} onClick={() => window.MANPURA_ENV?.setTimePreset(t)}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pro-sec">
                  <label>Weather</label>
                  <div className="pro-row">
                    {['Sunny', 'Cloudy', 'Rain', 'Fog'].map((w) => (
                      <button key={w} onClick={() => window.MANPURA_ENV?.setWeather(w)}>
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {modal === 'missions' && (
              <div className="pro-missions">
                {(window.MANPURA_MISSIONS?.list || []).map((m) => {
                  const done = window.MANPURA_MISSIONS?.isDone(m.id);
                  return (
                    <div key={m.id} className={`pro-m ${done ? 'done' : ''}`}>
                      <div>
                        <div>{done ? '✅' : '🎯'} {m.title}</div>
                        <small>{m.desc}</small>
                      </div>
                      <b>+₹{m.reward}</b>
                    </div>
                  );
                })}
              </div>
            )}

            {modal === 'garage' && (
              <div className="pro-missions">
                <div className="pro-m"><span>🚙 Mahindra Jeep (Courtyard)</span><b>Ready</b></div>
                <div className="pro-m"><span>🚜 Mahindra Tractor (Yard)</span><b>Ready</b></div>
                <div className="pro-m"><span>🏍️ Village Bikes (Yard)</span><b>Ready</b></div>
                {(window.MANPURA_DEALERSHIP?.list || []).map((v) => {
                  const isOwned = (window.G2?.ownedVehicles || []).includes(v.id);
                  return (
                    <div key={v.id} className="pro-m">
                      <span>{v.name}</span>
                      {isOwned ? (
                        <b>✅ Owned</b>
                      ) : (
                        <button
                          style={{
                            background: '#ff9f1c',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '4px 10px',
                            color: '#111',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                          onClick={() => window.MANPURA_DEALERSHIP?.buy(v.id)}
                        >
                          Buy ₹{v.price}
                        </button>
                      )}
                    </div>
                  );
                })}
                <small style={{ color: '#9fb3a2' }}>
                  Earn coins by farming &amp; selling grain at Kumbhraj Mandi!
                </small>
              </div>
            )}

            {modal === 'character' && (
              <div className="pro-missions">
                <div className="pro-m"><span>🧑 Village Farmer</span><b>Active</b></div>
                <small style={{ color: '#9fb3a2' }}>Visit मानपुरा वस्त्र भंडार &amp; जूता घर in Kumbhraj Bazaar to buy shirts, kurtas, pagdis, sunglasses &amp; shoes!</small>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. IN-GAME AAA HUD */}
      <div id="crosshair" aria-hidden="true">
        <span />
      </div>
      <div id="tip">Left: Move · Right: Look/Aim · WASD + Mouse</div>

      {/* Top-Right Controls: Pause & Settings */}
      <div id="hud-top-right">
        <button id="menu" title="Camera & Views">☰</button>
        <button onClick={() => setModal('missions')} title="Missions">🎯</button>
        <button onClick={() => setModal('settings')} title="Settings">⚙</button>
        <button onClick={() => setModal('pause')} title="Pause">⏸</button>
      </div>

      {/* Top-Center Branding */}
      <div id="brand">
        <b>मानपुरा</b>
        <span>हमारा गाँव · कुंभराज, गुना</span>
      </div>

      {/* Top-Left Circular Minimap */}
      <canvas id="mini" width="130" height="130"></canvas>

      {/* Bottom-Center Stats (Money, Level, Energy, Fuel) */}
      <div id="stats">
        <b id="money"></b>
        <div id="lvl-badge">Lv. 1 · 0/100 XP</div>
        <div>
          ⚡<i><u id="en"></u></i>
        </div>
        <div>
          ⛽<i><u id="fu"></u></i>
        </div>
        <span id="job"></span>
      </div>

      {/* Bottom-Right Contextual Action Buttons */}
      <div id="acts">
        <button id="act" hidden></button>
        <button id="refuel-btn" hidden>
          ⛽<small>REFUEL</small>
        </button>
        <button id="carname" hidden>
          ✏️<small>NAME</small>
        </button>
        <button id="horn" hidden>
          📯<small>HORN</small>
        </button>
        <button id="brake" hidden>
          🛑<small>BRAKE</small>
        </button>
        <button id="emo">
          😀<small>EMOTE</small>
        </button>
        <button id="run">
          ⚡<small>SPRINT</small>
        </button>
        <button id="jump">
          ⤴<small>JUMP</small>
        </button>
      </div>

      <div id="emotes" hidden>
        <button id="wave">👋 Wave</button>
        <button id="nam">🙏 Namaste</button>
        <button id="dance">💃 Dance</button>
        <button id="salute">🫡 Salute</button>
        <button id="clap">👏 Clap</button>
      </div>

      <div id="speed" hidden></div>
      <div id="toast" hidden></div>
      <div id="namer" hidden>
        <b>गाड़ी का नाम लिखें · Car name</b>
        <input id="nameIn" maxLength={18} />
        <div>
          <button id="nameOk">OK</button>
          <button id="nameNo">Cancel</button>
        </div>
      </div>
      <div id="shop" hidden>
        <div id="shopHead">
          <b id="shopName"></b>
          <button id="shopX">✕</button>
        </div>
        <div id="items"></div>
      </div>
      <div id="joy">
        <div id="knob"></div>
      </div>
      <div id="bar" hidden>
        <button data-v="village">Village</button>
        <button data-v="bazaar">🛒 Bazaar</button>
        <button data-v="house">House</button>
        <button data-v="walk">Follow</button>
        <button data-v="eyes">His eyes</button>
        <button data-v="inside">Inside</button>
        <button data-v="yard">Shed</button>
        <button data-v="top">Top</button>
        <button id="roofb">Roof</button>
      </div>
    </>
  );
}

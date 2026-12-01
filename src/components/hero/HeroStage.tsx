/**
 * One 3D object: a ring of twisted chrome blades.
 * The real-3D WebGL version (lib/ring3d.ts) loads after first paint and draws on the canvas.
 * Until then, and for reduced motion or no WebGL, a CSS 3D version of the same ring shows.
 */

import { preload } from "react-dom";

const COUNT = 36;

// Light comes from the lower right, like a studio key light.
const blades = Array.from({ length: COUNT }, (_, i) => {
  const a = (i / COUNT) * 360;
  const rad = (a * Math.PI) / 180;
  const light = 0.5 + 0.5 * Math.cos(rad - Math.PI / 4); // 0 (dark) .. 1 (lit)
  const hue = 292 + 22 * Math.sin(rad + 0.8); // violet to pink
  const dark = `oklch(${(0.16 + light * 0.14).toFixed(3)} 0.06 ${hue.toFixed(1)})`;
  const mid = `oklch(${(0.42 + light * 0.2).toFixed(3)} 0.15 ${hue.toFixed(1)})`;
  const bright = `oklch(${(0.74 + light * 0.16).toFixed(3)} 0.1 ${(hue + 18).toFixed(1)})`;
  return {
    a,
    style: {
      "--a": `${a}deg`,
      "--i": i,
      background: `linear-gradient(100deg, ${dark} 0%, ${mid} 42%, ${bright} 82%, #fff 100%)`,
    } as React.CSSProperties,
  };
});

export function HeroStage() {
  // Warm the avatar sprite so the first greeting is not missed on slow connections.
  preload("/hero-avatar-wave.webp", { as: "image" });
  return (
    <div className="stage" data-stage>
      <div className="ring-glow" aria-hidden="true" />
      <div className="object-tilt css-ring">
        <div className="object-holder" data-object role="button" tabIndex={0} aria-label="3D chrome ring. Activate to spin it.">
          <div className="object-spin">
            <div className="ring-base">
              <div className="blade-ring">
                {blades.map((b) => (
                  <span key={b.a} className="blade" style={b.style} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <canvas className="ring-canvas" data-ring3d role="button" tabIndex={0} aria-label="3D chrome ring. Activate to spin it." />
      {/* The preview sprite pops out of the ring's hole, waves twice, and sinks back every 30 seconds. */}
      <div className="avatar-window" aria-hidden="true">
        <div className="avatar-peek">
          <div className="avatar-sprite" />
        </div>
      </div>
    </div>
  );
}

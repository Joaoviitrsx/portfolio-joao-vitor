import { useEffect, useRef } from "react";
import prefersReducedMotion from "../hooks/prefersReducedMotion";

// Os cacos do cubo da Intro: mesmo tamanho (--size do .cube), mesma
// perspectiva, mesma inclinação e o mesmo giro lento. Cada face foi partida
// em cacos, e cada caco voou do seu lugar no cubo para longe, espalhando-se
// pela seção de contato, atrás do texto.
// Passar o mouse empurra os cacos; clicar faz eles voarem. Depois voltam.

const PERSPECTIVE = 1400; // igual ao .cube-scene da Intro
const AUTO_SPIN = 360 / 28; // igual ao cubo da Intro (graus por segundo)
const REST_TILT = -24;
const START_YAW = -35;
const PUSH_RADIUS = 150; // px ao redor do cursor que empurram os cacos
const BURST_RADIUS = 360; // px atingidos pelo clique
const MAX_SPEED = 2600; // px/s

// ---------- matemática 3D mínima (mesmas convenções do CSS) ----------
const rad = (deg) => (deg * Math.PI) / 180;
const rotX = (deg) => {
  const c = Math.cos(rad(deg));
  const s = Math.sin(rad(deg));
  return [
    [1, 0, 0],
    [0, c, -s],
    [0, s, c],
  ];
};
const rotY = (deg) => {
  const c = Math.cos(rad(deg));
  const s = Math.sin(rad(deg));
  return [
    [c, 0, s],
    [0, 1, 0],
    [-s, 0, c],
  ];
};
const apply = (m, v) => m.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const applyT = (m, v) => [0, 1, 2].map((i) => m[0][i] * v[0] + m[1][i] * v[1] + m[2][i] * v[2]);
const multiply = (a, b) =>
  a.map((row) => [0, 1, 2].map((j) => row[0] * b[0][j] + row[1] * b[1][j] + row[2] * b[2][j]));

// ---------- cacos: gerados uma vez, com semente fixa ----------
const random = (() => {
  let seed = 280135;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
})();
const between = (min, max) => min + random() * (max - min);

// As 6 faces na mesma ordem e com as mesmas rotações do cubo da Intro.
// "spread" = quanto os cacos de cada face se afastaram do cubo (em arestas).
// É grande de propósito: o cubo não aparece mais, só os cacos espalhados.
const FACES = [
  { css: "rotateY(0deg)", matrix: rotY(0), spread: 1.1 },
  { css: "rotateY(90deg)", matrix: rotY(90), spread: 0.95 },
  { css: "rotateY(180deg)", matrix: rotY(180), spread: 1 },
  { css: "rotateY(-90deg)", matrix: rotY(-90), spread: 0.95 },
  { css: "rotateX(90deg)", matrix: rotX(90), spread: 1.15 },
  { css: "rotateX(-90deg)", matrix: rotX(-90), spread: 0.9 },
];

// Ponto no contorno do quadrado 100×100, com t de 0 a 4 dando a volta.
const perimeterPoint = (t) => {
  const side = Math.floor(t) % 4;
  const f = (t % 1) * 100;
  return [
    [f, 0],
    [100, f],
    [100 - f, 100],
    [0, 100 - f],
  ][side];
};
const CORNERS = [
  [0, [0, 0]],
  [1, [100, 0]],
  [2, [100, 100]],
  [3, [0, 100]],
];

// Parte uma face em 4 ou 5 cacos que, juntos, cobrem a face inteira:
// um ponto de impacto no meio e rachaduras indo até as bordas.
const fracture = () => {
  const center = [between(32, 68), between(32, 68)];
  const count = 4 + Math.floor(random() * 2);
  const start = random() * 4;
  const cuts = Array.from(
    { length: count },
    // ((x % 4) + 4) % 4 mantém o valor entre 0 e 4 mesmo se o ajuste ficar negativo.
    (_, i) => (((start + (i * 4) / count + between(-0.25, 0.25)) % 4) + 4) % 4,
  ).sort((a, b) => a - b);

  return cuts.map((from, i) => {
    const to = i === count - 1 ? cuts[0] + 4 : cuts[i + 1];
    // Cantos do quadrado que ficam entre as duas rachaduras.
    const corners = CORNERS.flatMap(([t, point]) =>
      [t, t + 4].filter((c) => c > from && c < to).map(() => point),
    );
    return [center, perimeterPoint(from), ...corners, perimeterPoint(to)];
  });
};

const SHARDS = FACES.flatMap((face, faceIndex) =>
  fracture().map((polygon) => {
    const xs = polygon.map((p) => p[0]);
    const ys = polygon.map((p) => p[1]);
    const box = {
      x: Math.min(...xs),
      y: Math.min(...ys),
      w: Math.max(Math.max(...xs) - Math.min(...xs), 1),
      h: Math.max(Math.max(...ys) - Math.min(...ys), 1),
    };
    return {
      face: faceIndex,
      box,
      points: polygon.map((p) => p.map((n) => n.toFixed(2)).join(",")).join(" "),
      // Centro do caco na face, de -0.5 a 0.5 (em arestas).
      center: [(box.x + box.w / 2) / 100 - 0.5, (box.y + box.h / 2) / 100 - 0.5],
      spread: face.spread + between(0, 0.7),
      tilt: [between(-40, 40), between(-40, 40), between(-30, 30)],
      phase: random() * Math.PI * 2,
    };
  }),
);

// Cor da borda: grafite em repouso, cinza mais claro perto do cursor.
const GRAPHITE = [41, 45, 48];
const LIT = [161, 164, 165];
const mix = (t) => `rgb(${GRAPHITE.map((c, i) => Math.round(c + (LIT[i] - c) * t)).join(",")})`;

function ShatteredCube() {
  const sceneRef = useRef(null);
  const worldRef = useRef(null);
  const shardRefs = useRef([]);

  useEffect(() => {
    const scene = sceneRef.current;
    const world = worldRef.current;
    if (!scene || !world) return;

    const reduced = prefersReducedMotion();
    const autoSpin = reduced ? 0 : AUTO_SPIN;
    let size = 180;

    // Para onde cada caco foi: do seu lugar no cubo montado, para fora.
    // A distância encolhe em telas estreitas e a altura é achatada, para os
    // cacos se espalharem em volta do texto sem sumir da tela.
    const homes = [];
    const computeHomes = () => {
      const reach = Math.min(Math.max(scene.clientWidth / 1100, 0.5), 1);
      SHARDS.forEach((shard, i) => {
        const assembled = apply(FACES[shard.face].matrix, [
          shard.center[0] * size,
          shard.center[1] * size,
          size / 2,
        ]);
        const length = Math.hypot(...assembled) || 1;
        const home = assembled.map((n) => n + (n / length) * shard.spread * size * reach);
        home[1] *= 0.6;
        homes[i] = home;
      });
    };

    const state = SHARDS.map((shard) => ({
      pos: [0, 0, 0],
      vel: [0, 0, 0],
      rot: [...shard.tilt],
      spin: [0, 0, 0],
      glow: 0,
    }));

    const pointer = { x: 0, y: 0, vx: 0, vy: 0, inside: false, time: 0 };
    const view = { tilt: REST_TILT, yaw: START_YAW };
    let frame = null;
    let visible = false;
    let previous = performance.now();
    let elapsed = 0;
    let placed = false;

    const layout = () => {
      size = parseFloat(getComputedStyle(world).getPropertyValue("--size")) || 180;
      SHARDS.forEach((shard, i) => {
        const el = shardRefs.current[i];
        const w = (shard.box.w / 100) * size;
        const h = (shard.box.h / 100) * size;
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.marginLeft = `${-w / 2}px`;
        el.style.marginTop = `${-h / 2}px`;
      });
      computeHomes();
      if (!placed) {
        state.forEach((s, i) => (s.pos = [...homes[i]]));
        placed = true;
      }
    };

    const render = () => {
      world.style.transform = `rotateX(${view.tilt}deg) rotateY(${view.yaw}deg)`;
      state.forEach((s, i) => {
        const el = shardRefs.current[i];
        el.style.transform =
          `translate3d(${s.pos[0]}px, ${s.pos[1]}px, ${s.pos[2]}px) ` +
          `rotateX(${s.rot[0]}deg) rotateY(${s.rot[1]}deg) rotateZ(${s.rot[2]}deg) ` +
          FACES[SHARDS[i].face].css;
        el.style.color = mix(s.glow);
      });
    };

    const tick = (now) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      elapsed += dt;

      // Mesmo giro lento do cubo da Intro, inclinando um pouco na direção do cursor.
      view.yaw += autoSpin * dt;
      const targetTilt = REST_TILT + (pointer.inside ? (pointer.y / scene.clientHeight) * -14 : 0);
      view.tilt += (targetTilt - view.tilt) * (1 - Math.exp(-dt * 2.5));

      const worldToView = multiply(rotX(view.tilt), rotY(view.yaw));

      // O rastro do mouse perde força rápido quando ele para.
      const fade = Math.exp(-dt * 8);
      pointer.vx *= fade;
      pointer.vy *= fade;

      state.forEach((s, i) => {
        const shard = SHARDS[i];
        const bob = reduced ? 0 : Math.sin(elapsed * 0.9 + shard.phase) * size * 0.025;
        const home = [homes[i][0], homes[i][1] + bob, homes[i][2]];
        const acc = [0, 0, 0];

        // Mola de volta para o lugar, com amortecimento.
        for (let k = 0; k < 3; k++) acc[k] = (home[k] - s.pos[k]) * 5 - s.vel[k] * 2.6;

        let near = 0;
        if (pointer.inside) {
          // Onde o caco aparece na tela (com a inclinação e a perspectiva).
          const v = apply(worldToView, s.pos);
          const scale = PERSPECTIVE / (PERSPECTIVE - v[2]);
          const dx = v[0] * scale - pointer.x;
          const dy = v[1] * scale - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;

          if (distance < PUSH_RADIUS) {
            near = (1 - distance / PUSH_RADIUS) ** 2;
            // Força calculada na tela e levada de volta para o espaço do cubo.
            const push = applyT(worldToView, [
              (dx / distance) * near * 5200 + pointer.vx * near * 7,
              (dy / distance) * near * 5200 + pointer.vy * near * 7,
              near * 1800 * (i % 2 ? 1 : -1),
            ]);
            for (let k = 0; k < 3; k++) acc[k] += push[k];

            // Giro proporcional à velocidade do mouse (por quadro de 60 fps).
            const perFrame = dt * 60;
            s.spin[0] += pointer.vy * near * 0.3 * perFrame;
            s.spin[1] += pointer.vx * near * 0.3 * perFrame;
            s.spin[2] += (dx > 0 ? 1 : -1) * near * 30 * perFrame;
          }
        }

        // Borda acende perto do cursor e apaga devagar.
        s.glow = Math.max(Math.min(near * 3, 1), s.glow * Math.exp(-dt * 2.5));

        for (let k = 0; k < 3; k++) {
          s.vel[k] = Math.min(Math.max(s.vel[k] + acc[k] * dt, -MAX_SPEED), MAX_SPEED);
          s.pos[k] += s.vel[k] * dt;

          // O giro também tem mola: o caco volta ao ângulo em que caiu.
          const spinAcc = (shard.tilt[k] - s.rot[k]) * 3 - s.spin[k] * 2.2;
          s.spin[k] = Math.min(Math.max(s.spin[k] + spinAcc * dt, -720), 720);
          s.rot[k] += s.spin[k] * dt;
        }
      });

      render();
      frame = visible ? requestAnimationFrame(tick) : null;
    };

    const start = () => {
      if (frame === null && visible) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    // Coordenadas do ponteiro a partir do centro da cena.
    const localPoint = (event) => {
      const rect = scene.getBoundingClientRect();
      return [event.clientX - rect.left - rect.width / 2, event.clientY - rect.top - rect.height / 2];
    };

    const onPointerMove = (event) => {
      const [x, y] = localPoint(event);
      const now = performance.now();
      const dt = Math.max((now - pointer.time) / 1000, 0.008);
      if (pointer.inside) {
        pointer.vx = pointer.vx * 0.6 + ((x - pointer.x) / dt) * 0.4;
        pointer.vy = pointer.vy * 0.6 + ((y - pointer.y) / dt) * 0.4;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.time = now;
      pointer.inside = true;
      start();
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    // Clique (ou toque): os cacos por perto voam para longe.
    const onPointerDown = (event) => {
      const [x, y] = localPoint(event);
      const worldToView = multiply(rotX(view.tilt), rotY(view.yaw));
      state.forEach((s, i) => {
        const v = apply(worldToView, s.pos);
        const scale = PERSPECTIVE / (PERSPECTIVE - v[2]);
        const dx = v[0] * scale - x;
        const dy = v[1] * scale - y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance > BURST_RADIUS) return;
        const force = (1 - distance / BURST_RADIUS) * 1500 + 300;
        const kick = applyT(worldToView, [
          (dx / distance) * force,
          (dy / distance) * force,
          (i % 2 ? 1 : -1) * force * 0.6,
        ]);
        for (let k = 0; k < 3; k++) s.vel[k] += kick[k];
        s.spin = s.spin.map(() => between(-540, 540));
        s.glow = 1;
      });
      start();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    const resizeObserver = new ResizeObserver(() => {
      layout();
      render();
    });

    layout();
    render();
    observer.observe(scene);
    resizeObserver.observe(scene);
    scene.addEventListener("pointermove", onPointerMove);
    scene.addEventListener("pointerleave", onPointerLeave);
    scene.addEventListener("pointerdown", onPointerDown);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      scene.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerleave", onPointerLeave);
      scene.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="shatter-scene"
      role="img"
      aria-label="Cacos do cubo da Intro espalhados; eles fogem do mouse e voam com um clique"
    >
      {/* .cube dá o mesmo tamanho (--size) do cubo da Intro */}
      <div ref={worldRef} className="cube">
        {SHARDS.map((shard, index) => (
          <div
            key={index}
            ref={(el) => (shardRefs.current[index] = el)}
            className="shatter-shard"
          >
            <svg
              viewBox={`${shard.box.x} ${shard.box.y} ${shard.box.w} ${shard.box.h}`}
              preserveAspectRatio="none"
              className="size-full overflow-visible"
            >
              <polygon
                points={shard.points}
                fill="#000"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShatteredCube;

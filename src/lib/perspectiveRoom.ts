/** Grelha em perspetiva (chão + paredes), inspirada no diorama craftz.dog — em 2D canvas. */

export type RoomPalette = {
  rgb: [number, number, number];
  baseAlpha: number;
};

export function getRoomPalette(isDark: boolean): RoomPalette {
  if (isDark) {
    return { rgb: [0, 255, 65], baseAlpha: 0.11 };
  }
  return { rgb: [125, 249, 255], baseAlpha: 0.14 };
}

function stroke(
  ctx: CanvasRenderingContext2D,
  rgb: [number, number, number],
  alpha: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
) {
  if (alpha < 0.004) return;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  ctx.lineWidth = 1;
  ctx.stroke();
}

const DEPTHS = 18;
const LANES = 14;
const HALF_SHARE = 0.54;

function depthOf(index: number, count: number, drift: number) {
  return (index / count + drift) % 1;
}

/**
 * Uma linha transversal do túnel. `u` é a posição no ecrã (0 no horizonte, 1 em baixo)
 * e a meia-largura é proporcional a `u`, para a linha acabar exatamente nos raios laterais.
 */
function crossbar(z: number, horizonY: number, h: number, w: number, cx: number) {
  const fadeIn = Math.min(1, z / 0.16);
  const u = Math.pow(z, 1.7);
  const y = horizonY + u * (h - horizonY);
  const half = u * w * HALF_SHARE;
  return { y, x1: cx - half, x2: cx + half, fadeIn, u };
}

export function drawPerspectiveRoom(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  flash: number,
  timeMs: number,
  isDark: boolean,
  lookX = 0,
  lookY = 0,
) {
  const { rgb, baseAlpha } = getRoomPalette(isDark);
  const cx = w * 0.5 + lookX;
  const horizonY = h * 0.34 + lookY;
  const flashBoost = flash * 0.22;
  const pulse = 0.92 + 0.08 * Math.sin(timeMs * 0.0012);
  const a = (local: number) => (baseAlpha * local + flashBoost) * pulse;
  const drift = (timeMs * 0.00007) % 1;
  const halfMax = w * HALF_SHARE;

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  stroke(ctx, rgb, a(0.45), 0, horizonY, w, horizonY);

  for (let i = 0; i <= LANES; i++) {
    const s = (i / LANES) * 2 - 1;
    const xNear = cx + s * halfMax;
    const edgeFade = Math.max(0, 1 - Math.abs(s) * 0.55);
    stroke(ctx, rgb, a(0.45 * edgeFade), cx, horizonY, xNear, h);
  }

  for (let i = 1; i <= DEPTHS; i++) {
    const z = depthOf(i, DEPTHS, drift);
    const { y, x1, x2, fadeIn } = crossbar(z, horizonY, h, w, cx);
    const depthFade = (0.25 + 0.75 * z) * fadeIn;

    stroke(ctx, rgb, a(depthFade * 0.9), x1, y, x2, y);
    stroke(ctx, rgb, a(depthFade * 0.22), 0, y, x1, y);
    stroke(ctx, rgb, a(depthFade * 0.22), x2, y, w, y);
  }

  for (let side = -1; side <= 1; side += 2) {
    const floorEdge = cx + side * halfMax;
    const border = side < 0 ? 0 : w;
    for (let i = 1; i <= 4; i++) {
      const xWall = floorEdge + (border - floorEdge) * (i / 5);
      stroke(ctx, rgb, a(0.16), cx, horizonY, xWall, h);
    }
  }

  const ceilFar = horizonY - horizonY * 0.85;
  stroke(ctx, rgb, a(0.12), cx, horizonY, cx - w * 0.42, ceilFar);
  stroke(ctx, rgb, a(0.12), cx, horizonY, cx + w * 0.42, ceilFar);

  for (let i = 1; i <= 5; i++) {
    const z = depthOf(i, 5, drift);
    const fadeIn = Math.min(1, z / 0.16);
    const u = Math.pow(z, 1.15);
    const ceilY = horizonY - u * horizonY * 0.85;
    const half = u * w * 0.42;
    stroke(ctx, rgb, a(0.12 * fadeIn), cx - half, ceilY, cx + half, ceilY);
  }

  // Escurecer cantos (profundidade, estilo craftz / night)
  const vig = ctx.createRadialGradient(cx, horizonY, w * 0.05, cx, h * 0.55, w * 0.85);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(
    1,
    isDark ? "rgba(0,0,0,0.55)" : "rgba(40,35,50,0.35)",
  );
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

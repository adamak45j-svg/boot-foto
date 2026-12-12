/* =========================================================
   FUNFRAME STUDIO – High-Resolution Canvas Frame Renderer
   Combines background, filtered/positioned photos, unique
   procedural frame art, stickers, and custom typography.
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  const FILTER_PRESETS = [
    { id: 'original', name: 'Original', css: '' },
    { id: 'sketch', name: 'Sketch ✏️', css: '', pixelFilter: 'sketch' },
    { id: 'thermal', name: 'Thermal 🧾', css: '', pixelFilter: 'thermal' },
    { id: 'vintage', name: 'Vintage', css: 'sepia(0.38) contrast(1.06) brightness(0.97) saturate(0.85)' },
    { id: 'warm', name: 'Warm', css: 'sepia(0.22) saturate(1.22) brightness(1.04)' },
    { id: 'cool', name: 'Cool', css: 'hue-rotate(12deg) saturate(0.95) brightness(1.03) contrast(1.04)' },
    { id: 'bw', name: 'B & W', css: 'grayscale(1) contrast(1.14) brightness(1.02)' },
    { id: 'aesthetic', name: 'Aesthetic', css: 'brightness(1.07) contrast(0.92) saturate(1.14) sepia(0.08)' },
    { id: 'softfilm', name: 'Soft Film', css: 'contrast(0.9) brightness(1.05) saturate(0.86) sepia(0.14)' },
    { id: 'vivid', name: 'Pop Vivid', css: 'saturate(1.38) contrast(1.08) brightness(1.02)' }
  ];

  // Cache processed Sketch / Thermal canvases per source image for smooth performance
  const pixelFilterCache = new WeakMap();

  function getPixelFilteredImage(img, mode) {
    if (!mode) return img;
    let perImg = pixelFilterCache.get(img);
    if (!perImg) {
      perImg = {};
      pixelFilterCache.set(img, perImg);
    }
    if (perImg[mode]) return perImg[mode];

    const srcW = img.videoWidth || img.naturalWidth || img.width || 480;
    const srcH = img.videoHeight || img.naturalHeight || img.height || 360;
    const maxDim = 560;
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
    const w = Math.max(32, Math.round(srcW * scale));
    const h = Math.max(32, Math.round(srcH * scale));

    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, w, h);

    const imgData = octx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const gray = new Uint8ClampedArray(w * h);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      gray[p] = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) | 0;
    }

    if (mode === 'sketch') {
      // Sobel-inspired edge + soft paper shade pencil sketch
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const p = y * w + x;
          const gx =
            -gray[p - w - 1] + gray[p - w + 1] +
            -2 * gray[p - 1] + 2 * gray[p + 1] +
            -gray[p + w - 1] + gray[p + w + 1];
          const gy =
            -gray[p - w - 1] - 2 * gray[p - w] - gray[p - w + 1] +
            gray[p + w - 1] + 2 * gray[p + w] + gray[p + w + 1];
          const edge = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 0.9);
          const ink = Math.max(20, Math.min(250, 250 - edge * 1.15 - (255 - gray[p]) * 0.18));
          const idx = p * 4;
          d[idx] = ink;
          d[idx + 1] = ink - 2;
          d[idx + 2] = ink - 6;
          d[idx + 3] = 255;
        }
      }
    } else if (mode === 'thermal') {
      // Ordered Bayer 4x4 dithering for authentic viral thermal receipt printer look
      const bayer = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5]
      ];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;
          const threshold = ((bayer[y & 3][x & 3] + 0.5) / 16) * 255;
          const val = gray[p] * 1.08 > threshold ? 248 : 22;
          const idx = p * 4;
          d[idx] = val;
          d[idx + 1] = val;
          d[idx + 2] = val;
          d[idx + 3] = 255;
        }
      }
    }

    octx.putImageData(imgData, 0, 0);
    perImg[mode] = off;
    return off;
  }

  function getLayoutGeometry(shotCount, layoutMode) {
    const count = Math.max(1, Math.min(4, Number(shotCount) || 4));

    // ==================== SINGLE SHOT ====================
    if (count === 1) {
      const W = 1200;
      const H = 1520;
      const padX = 95;
      const topY = 175;
      const footerH = 225;
      const slotW = W - padX * 2;
      const slotH = H - topY - footerH;
      return {
        width: W,
        height: H,
        headerY: 105,
        footerY: H - 115,
        slots: [{ x: padX, y: topY, w: slotW, h: slotH, r: 24 }]
      };
    }

    // ==================== 2×2 GRID ====================
    if (count === 4 && layoutMode === 'grid') {
      const W = 1360;
      const H = 1660;
      const padX = 86;
      const topY = 185;
      const gap = 36;
      const footerH = 210;
      const slotW = (W - padX * 2 - gap) / 2;
      const slotH = (H - topY - footerH - gap) / 2;
      const slots = [
        { x: padX, y: topY, w: slotW, h: slotH, r: 20 },
        { x: padX + slotW + gap, y: topY, w: slotW, h: slotH, r: 20 },
        { x: padX, y: topY + slotH + gap, w: slotW, h: slotH, r: 20 },
        { x: padX + slotW + gap, y: topY + slotH + gap, w: slotW, h: slotH, r: 20 }
      ];
      return { width: W, height: H, headerY: 112, footerY: H - 102, slots };
    }

    // ==================== PURIKURA 4-CUT ====================
    if (count === 4 && layoutMode === 'purikura') {
      const W = 1300;
      const H = 1600;
      const padX = 80;
      const topY = 170;
      const gap = 28;
      const footerH = 200;
      const slotW = (W - padX * 2 - gap) / 2;
      const slotH = (H - topY - footerH - gap) / 2;
      const slots = [
        { x: padX, y: topY, w: slotW, h: slotH, r: 18 },
        { x: padX + slotW + gap, y: topY, w: slotW, h: slotH, r: 18 },
        { x: padX, y: topY + slotH + gap, w: slotW, h: slotH, r: 18 },
        { x: padX + slotW + gap, y: topY + slotH + gap, w: slotW, h: slotH, r: 18 }
      ];
      return { width: W, height: H, headerY: 105, footerY: H - 100, slots };
    }

    // ==================== SCRAPBOOK WASHI ====================
    if (count === 4 && layoutMode === 'scrapbook') {
      const W = 1400;
      const H = 1600;
      const padX = 90;
      const topY = 180;
      const gap = 32;
      const footerH = 200;
      const slotW1 = (W - padX * 2 - gap) * 0.55;
      const slotW2 = (W - padX * 2 - gap) * 0.45;
      const slotH = (H - topY - footerH - gap) / 2;
      const slots = [
        { x: padX, y: topY, w: slotW1, h: slotH * 2 + gap, r: 20 },
        { x: padX + slotW1 + gap, y: topY, w: slotW2, h: slotH, r: 16 },
        { x: padX + slotW1 + gap, y: topY + slotH + gap, w: slotW2, h: slotH, r: 16 }
      ];
      // Add 4th small slot
      slots.push({ x: padX + 20, y: topY + 20, w: slotW2 * 0.6, h: slotH * 0.6, r: 14 });
      return { width: W, height: H, headerY: 108, footerY: H - 100, slots };
    }

    // ==================== Y2K CHECKER ====================
    if (count === 3 && layoutMode === 'y2k-checker') {
      const W = 1200;
      const H = 1600;
      const padX = 85;
      const topY = 175;
      const gap = 30;
      const footerH = 205;
      const slotW1 = (W - padX * 2 - gap) * 0.6;
      const slotW2 = (W - padX * 2 - gap) * 0.4;
      const slotH = (H - topY - footerH - gap) / 2;
      const slots = [
        { x: padX, y: topY, w: slotW1, h: slotH * 2 + gap, r: 22 },
        { x: padX + slotW1 + gap, y: topY, w: slotW2, h: slotH, r: 18 },
        { x: padX + slotW1 + gap, y: topY + slotH + gap, w: slotW2, h: slotH, r: 18 }
      ];
      return { width: W, height: H, headerY: 105, footerY: H - 102, slots };
    }

    // ==================== SPOTLIGHT ====================
    if (count === 2 && layoutMode === 'spotlight') {
      const W = 1400;
      const H = 1500;
      const padX = 90;
      const topY = 180;
      const gap = 35;
      const footerH = 200;
      const slotW1 = (W - padX * 2 - gap) * 0.65;
      const slotW2 = (W - padX * 2 - gap) * 0.35;
      const slotH = H - topY - footerH;
      const slots = [
        { x: padX, y: topY, w: slotW1, h: slotH, r: 24 },
        { x: padX + slotW1 + gap, y: topY, w: slotW2, h: slotH, r: 20 }
      ];
      return { width: W, height: H, headerY: 110, footerY: H - 100, slots };
    }

    // ==================== EDITORIAL VOGUE ====================
    if (count === 3 && layoutMode === 'editorial') {
      const W = 1500;
      const H = 1500;
      const padX = 85;
      const topY = 175;
      const gap = 28;
      const footerH = 195;
      const slotW1 = (W - padX * 2 - gap * 2) * 0.3;
      const slotW2 = (W - padX * 2 - gap * 2) * 0.4;
      const slotH = H - topY - footerH;
      const slots = [
        { x: padX, y: topY, w: slotW1, h: slotH, r: 18 },
        { x: padX + slotW1 + gap, y: topY, w: slotW2, h: slotH, r: 22 },
        { x: padX + slotW1 + slotW2 + gap * 2, y: topY, w: slotW1, h: slotH, r: 18 }
      ];
      return { width: W, height: H, headerY: 108, footerY: H - 98, slots };
    }

    // ==================== NEWSPAPER ====================
    if (count === 4 && layoutMode === 'newspaper') {
      const W = 1400;
      const H = 1800;
      const padX = 90;
      const topY = 220;
      const gap = 28;
      const footerH = 240;
      
      // Hero image besar di atas
      const heroW = W - padX * 2;
      const heroH = 850;
      
      // 3 foto kecil di bawah dengan caption space
      const smallW = (W - padX * 2 - gap * 2) / 3;
      const smallH = 420;
      const smallY = topY + heroH + gap + 60; // +60 untuk header space
      
      const slots = [
        // Hero image
        { x: padX, y: topY, w: heroW, h: heroH, r: 24 },
        // Small images
        { x: padX, y: smallY, w: smallW, h: smallH, r: 18 },
        { x: padX + smallW + gap, y: smallY, w: smallW, h: smallH, r: 18 },
        { x: padX + smallW * 2 + gap * 2, y: smallY, w: smallW, h: smallH, r: 18 }
      ];
      return { width: W, height: H, headerY: 140, footerY: H - 120, slots };
    }

    // ==================== VERTICAL STRIP (default) ====================
    // Supports: strip (4), strip-3cut (3), and 2-shot
    const W = 900;
    const padX = 82;
    const slotW = W - padX * 2;
    const slotH = Math.round(slotW * 0.72);
    const topY = 160;
    const gap = 32;
    const footerH = 195;
    const H = topY + count * slotH + (count - 1) * gap + footerH;
    const slots = [];
    for (let i = 0; i < count; i++) {
      slots.push({
        x: padX,
        y: topY + i * (slotH + gap),
        w: slotW,
        h: slotH,
        r: 18
      });
    }
    return { width: W, height: H, headerY: 98, footerY: H - 98, slots };
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && i > 0) {
        lines.push(line.trim());
        line = words[i] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line.trim());
    return lines;
  }

  function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawHeart(ctx, cx, cy, size, fill) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size * 0.8, -size * 0.35, -size * 0.9, size * 0.65, 0, size);
    ctx.bezierCurveTo(size * 0.9, size * 0.65, size * 0.8, -size * 0.35, 0, size * 0.35);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function drawBow(ctx, cx, cy, s, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(-s * 0.65, 0, s * 0.65, s * 0.42, -0.25, 0, Math.PI * 2);
    ctx.ellipse(s * 0.65, 0, s * 0.65, s * 0.42, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.26, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawCloud(ctx, cx, cy, s, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, s * 0.45, 0, Math.PI * 2);
    ctx.arc(cx - s * 0.38, cy + s * 0.1, s * 0.32, 0, Math.PI * 2);
    ctx.arc(cx + s * 0.38, cy + s * 0.1, s * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBackground(ctx, W, H, frame, bgOverride) {
    if (bgOverride && bgOverride.type === 'solid') {
      ctx.fillStyle = bgOverride.value;
      ctx.fillRect(0, 0, W, H);
      return;
    }
    if (bgOverride && bgOverride.type === 'gradient') {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, bgOverride.colors[0]);
      grad.addColorStop(1, bgOverride.colors[1]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, W * 0.25, H);
    grad.addColorStop(0, frame.bg[0]);
    grad.addColorStop(1, frame.bg[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  function drawPattern(ctx, W, H, frame) {
    const p = frame.pattern;
    if (!p || p === 'none') return;

    ctx.save();
    ctx.globalAlpha = 0.28;

    if (p === 'clouds') {
      for (let y = 45; y < H; y += 160) {
        for (let x = 50; x < W; x += 210) {
          drawCloud(ctx, x + ((y % 320) ? 45 : 0), y, 42, '#FFFFFF');
        }
      }
    } else if (p === 'polka-hearts' || p === 'hearts-burst' || p === 'tiny-bows') {
      for (let y = 40; y < H; y += 95) {
        for (let x = 40; x < W; x += 95) {
          if (p === 'tiny-bows') drawBow(ctx, x + (y % 190 ? 25 : 0), y, 16, frame.accent);
          else drawHeart(ctx, x + (y % 190 ? 25 : 0), y, 14, frame.accent);
        }
      }
    } else if (p === 'goth-hearts' || p === 'spooky-bats') {
      ctx.globalAlpha = 0.24;
      for (let y = 50; y < H; y += 110) {
        for (let x = 45; x < W; x += 115) {
          drawHeart(ctx, x, y, 14, frame.accent);
          drawStar(ctx, x + 52, y + 36, 4, 9, 4, frame.secondary);
        }
      }
    } else if (p === 'starfield' || p === 'fireworks' || p === 'tiny-sparkles' || p === 'doodle-stars') {
      ctx.globalAlpha = 0.36;
      for (let i = 0; i < 65; i++) {
        const x = ((i * 197) % W);
        const y = ((i * 313) % H);
        const r = 4 + (i % 5) * 2.4;
        drawStar(ctx, x, y, 4, r, r * 0.42, i % 2 === 0 ? frame.accent : frame.secondary);
      }
    } else if (p === 'circuit' || p === 'grid-cyber' || p === 'blueprint-grid') {
      ctx.strokeStyle = frame.accent;
      ctx.lineWidth = 2;
      const step = 64;
      for (let x = 0; x < W; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
    } else if (p === 'pixel-grid' || p === 'lego-studs' || p === 'checkered-subtle') {
      const s = 44;
      for (let y = 0; y < H; y += s) {
        for (let x = 0; x < W; x += s) {
          if (((x / s + y / s) | 0) % 2 === 0) {
            ctx.fillStyle = frame.accent;
            if (p === 'lego-studs') {
              ctx.beginPath(); ctx.arc(x + s / 2, y + s / 2, 11, 0, Math.PI * 2); ctx.fill();
            } else {
              ctx.fillRect(x, y, s, s);
            }
          }
        }
      }
    } else if (p === 'sakura-petals' || p === 'rose-petals' || p === 'marigold-petals' || p === 'wildflowers') {
      ctx.globalAlpha = 0.4;
      for (let i = 0; i < 48; i++) {
        const x = (i * 173) % W;
        const y = (i * 251) % H;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((i * 0.7));
        ctx.fillStyle = i % 2 === 0 ? frame.accent : frame.secondary;
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (p === 'confetti' || p === 'memphis-shapes' || p === 'y2k-stars') {
      ctx.globalAlpha = 0.42;
      const colors = [frame.accent, frame.secondary, '#FFD15C', '#5BE0B5', '#FFFFFF'];
      for (let i = 0; i < 60; i++) {
        const x = (i * 149) % W;
        const y = (i * 227) % H;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(i);
        ctx.fillStyle = colors[i % colors.length];
        if (i % 3 === 0) ctx.fillRect(-9, -4, 18, 8);
        else if (i % 3 === 1) { ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); }
        else drawStar(ctx, 0, 0, 4, 10, 4, colors[i % colors.length]);
        ctx.restore();
      }
    } else if (p === 'bubbles' || p === 'bokeh-orbs' || p === 'polka-spots' || p === 'polka-dots' || p === 'polka-banana' || p === 'cheese-holes') {
      ctx.globalAlpha = 0.28;
      for (let i = 0; i < 36; i++) {
        const x = (i * 163) % W;
        const y = (i * 211) % H;
        const r = 14 + (i % 4) * 9;
        ctx.fillStyle = i % 2 === 0 ? frame.accent : '#FFFFFF';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (p === 'snowflakes') {
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 28; i++) {
        const x = (i * 181) % W;
        const y = (i * 269) % H;
        for (let a = 0; a < 3; a++) {
          const ang = (a * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(ang) * 12, y - Math.sin(ang) * 12);
          ctx.lineTo(x + Math.cos(ang) * 12, y + Math.sin(ang) * 12);
          ctx.stroke();
        }
      }
    } else if (p === 'speed-lines' || p === 'diagonal-stripes' || p === 'tabby-stripes') {
      ctx.strokeStyle = frame.accent;
      ctx.lineWidth = 10;
      for (let d = -H; d < W + H; d += 58) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + H * 0.4, H);
        ctx.stroke();
      }
    } else if (p === 'lightning-bolts' || p === 'comic-dots' || p === 'halftone-pastel') {
      ctx.fillStyle = frame.accent;
      for (let y = 24; y < H; y += 34) {
        for (let x = 24; x < W; x += 34) {
          ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (p === 'wisteria' || p === 'tropical-leaves' || p === 'clover' || p === 'lily-pads' || p === 'waves') {
      ctx.globalAlpha = 0.28;
      for (let i = 0; i < 32; i++) {
        const x = (i * 191) % W;
        const y = (i * 257) % H;
        ctx.fillStyle = i % 2 === 0 ? frame.accent : frame.secondary;
        ctx.beginPath(); ctx.ellipse(x, y, 18, 9, i * 0.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (p === 'asphalt' || p === 'film-grain' || p === 'parchment-grain') {
      ctx.globalAlpha = 0.14;
      for (let i = 0; i < 180; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#000000';
        ctx.fillRect((i * 137) % W, (i * 293) % H, 3, 3);
      }
    }

    ctx.restore();
  }

  function drawOuterBorderAndDecor(ctx, W, H, frame, geom) {
    const b = frame.borderStyle;
    ctx.save();

    if (b === 'film-sprockets') {
      // Classic 35mm dark sprocket holes on left and right margins
      ctx.fillStyle = '#0D0C0B';
      ctx.fillRect(0, 0, 56, H);
      ctx.fillRect(W - 56, 0, 56, H);
      ctx.fillStyle = '#F5F2EB';
      for (let y = 30; y < H - 30; y += 64) {
        roundedRectPath(ctx, 14, y, 28, 38, 6);
        ctx.fill();
        roundedRectPath(ctx, W - 42, y, 28, 38, 6);
        ctx.fill();
      }
      // Amber frame index numbers next to each slot
      ctx.fillStyle = frame.accent;
      ctx.font = 'bold 20px "Space Mono", monospace';
      geom.slots.forEach((s, idx) => {
        ctx.fillText(`◀ ${33 + idx}A`, 62, s.y + s.h / 2);
      });
    } else if (b === 'racing-curb' || b === 'checkered-toy' || b === 'checkered-pop' || b === 'ichimatsu-checker') {
      const sq = 26;
      const c1 = b === 'racing-curb' ? frame.accent : (b === 'ichimatsu-checker' ? '#111827' : '#FFFFFF');
      const c2 = b === 'racing-curb' ? '#DC2626' : (b === 'ichimatsu-checker' ? '#2DD4BF' : frame.accent);
      for (let x = 0; x < W; x += sq) {
        ctx.fillStyle = ((x / sq) | 0) % 2 === 0 ? c1 : c2;
        ctx.fillRect(x, 0, sq, 20);
        ctx.fillRect(x, H - 20, sq, 20);
      }
      for (let y = 20; y < H - 20; y += sq) {
        ctx.fillStyle = ((y / sq) | 0) % 2 === 0 ? c1 : c2;
        ctx.fillRect(0, y, 20, sq);
        ctx.fillRect(W - 20, y, 20, sq);
      }
    } else if (b === 'scallop-lace' || b === 'goth-lace' || b === 'pearl-lace' || b === 'cloud-puff') {
      const r = 24;
      ctx.fillStyle = b === 'goth-lace' ? '#150F21' : '#FFFFFF';
      for (let x = 0; x <= W; x += r * 1.6) {
        ctx.beginPath(); ctx.arc(x, 10, r * 0.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x, H - 10, r * 0.8, 0, Math.PI * 2); ctx.fill();
      }
      for (let y = 0; y <= H; y += r * 1.6) {
        ctx.beginPath(); ctx.arc(10, y, r * 0.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(W - 10, y, r * 0.8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (b === 'neon-double' || b === 'cyber-brackets' || b === 'mecha-bevel') {
      ctx.strokeStyle = frame.accent;
      ctx.lineWidth = 6;
      ctx.shadowColor = frame.accent;
      ctx.shadowBlur = 18;
      roundedRectPath(ctx, 20, 20, W - 40, H - 40, 24);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = frame.secondary;
      ctx.lineWidth = 3;
      roundedRectPath(ctx, 32, 32, W - 64, H - 64, 18);
      ctx.stroke();
    } else if (b === 'candy-cane' || b === 'hazard-stripe' || b === 'clown-stripe' || b === 'surf-stripe' || b === 'rainbow-band') {
      const stripeW = 24;
      ctx.lineWidth = 18;
      for (let i = -20; i < W + H; i += stripeW * 2) {
        ctx.strokeStyle = b === 'rainbow-band'
          ? ['#FF6BA8', '#FFD15C', '#5BE0B5', '#58A6FF', '#9B72FF'][Math.abs(i / (stripeW * 2)) % 5]
          : frame.accent;
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - 22, 22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i, H - 22);
        ctx.lineTo(i - 22, H);
        ctx.stroke();
      }
    } else if (b === 'denim-stitch' || b === 'notebook-ruled') {
      ctx.strokeStyle = b === 'denim-stitch' ? '#2563EB' : '#93C5FD';
      ctx.lineWidth = 14;
      ctx.strokeRect(10, 10, W - 20, H - 20);
      ctx.setLineDash([14, 10]);
      ctx.strokeStyle = b === 'denim-stitch' ? '#FDE047' : '#EF4444';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.setLineDash([]);
    } else if (b === 'art-deco-gold' || b === 'celestial-gold' || b === 'double-hairline' || b === 'gallery-hairline') {
      ctx.strokeStyle = frame.accent;
      ctx.lineWidth = b === 'gallery-hairline' ? 2 : 4;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(34, 34, W - 68, H - 68);
    } else if (b === 'pixel-grass') {
      ctx.fillStyle = '#4D7C0F';
      ctx.fillRect(0, 0, W, 30);
      for (let x = 0; x < W; x += 30) {
        ctx.fillStyle = (x / 30) % 2 === 0 ? '#65A30D' : '#84CC16';
        ctx.fillRect(x, 0, 30, 22);
      }
      ctx.fillStyle = '#5D4037';
      ctx.fillRect(0, H - 26, W, 26);
    } else if (b === 'receipt-zigzag') {
      // Viral thermal receipt serrated top/bottom + dashed separator lines
      ctx.fillStyle = '#E5E7EB';
      for (let x = 0; x < W; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x + 12, 14); ctx.lineTo(x + 24, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x, H); ctx.lineTo(x + 12, H - 14); ctx.lineTo(x + 24, H);
        ctx.fill();
      }
      ctx.setLineDash([10, 8]);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(48, 134); ctx.lineTo(W - 48, 134);
      ctx.moveTo(48, H - 150); ctx.lineTo(W - 48, H - 150);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (b === 'sketch-hand') {
      ctx.strokeStyle = '#1A1A1A';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(22, 22, W - 44, H - 44);
      ctx.lineWidth = 1.8;
      ctx.strokeRect(29, 17, W - 58, H - 34);
    } else if (b === 'paper-tape') {
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, W - 40, H - 40);
      // Pastel washi tape strips on each photo slot top corners
      geom.slots.forEach((s, idx) => {
        ctx.save();
        ctx.translate(s.x + s.w / 2, s.y);
        ctx.rotate((idx % 2 === 0 ? -1 : 1) * 0.06);
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(255, 107, 168, 0.55)' : 'rgba(88, 166, 255, 0.55)';
        ctx.fillRect(-52, -12, 104, 24);
        ctx.restore();
      });
    } else if (b === 'newspaper-cols') {
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 5;
      ctx.strokeRect(22, 22, W - 44, H - 44);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(42, 132); ctx.lineTo(W - 42, 132);
      ctx.moveTo(42, H - 144); ctx.lineTo(W - 42, H - 144);
      ctx.stroke();
    } else if (b !== 'korean-clean' && b !== 'polaroid-thick') {
      ctx.strokeStyle = frame.accent;
      ctx.lineWidth = 6;
      roundedRectPath(ctx, 18, 18, W - 36, H - 36, 22);
      ctx.stroke();
    }

    // Corner Motif Decorations (strictly placed at outer corners so faces are NEVER obscured!)
    drawCornerMotifs(ctx, W, H, frame);

    ctx.restore();
  }

  function drawCornerMotifs(ctx, W, H, frame) {
    const m = frame.motif;
    const corners = [
      [54, 54],
      [W - 54, 54],
      [54, H - 54],
      [W - 54, H - 54]
    ];

    if (m === 'kitty-bow' || m === 'coquette-bows' || m === 'melody-hood') {
      drawBow(ctx, 64, 58, 28, frame.accent);
      drawBow(ctx, W - 64, 58, 28, frame.accent);
      drawHeart(ctx, 54, H - 68, 20, frame.accent);
      drawHeart(ctx, W - 54, H - 68, 20, frame.accent);
    } else if (m === 'jester-bunny' || m === 'pumpkin-ghost') {
      drawHeart(ctx, 56, 48, 20, frame.secondary);
      drawHeart(ctx, W - 56, 48, 20, frame.secondary);
      drawStar(ctx, 54, H - 54, 4, 18, 7, frame.accent);
      drawStar(ctx, W - 54, H - 54, 4, 18, 7, frame.accent);
    } else if (m === 'checkered-flags') {
      // Mini checkered flag corners
      corners.slice(0, 2).forEach(([cx, cy]) => {
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 4; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#111827';
            ctx.fillRect(cx - 18 + c * 9, cy - 12 + r * 8, 9, 8);
          }
        }
      });
    } else if (m === 'goggles') {
      // Twin round goggle icon in top corners
      [[64, 58], [W - 64, 58]].forEach(([cx, cy]) => {
        ctx.fillStyle = '#6B7280';
        ctx.beginPath(); ctx.arc(cx - 13, cy, 13, 0, Math.PI * 2); ctx.arc(cx + 13, cy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(cx - 13, cy, 8, 0, Math.PI * 2); ctx.arc(cx + 13, cy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#78350F';
        ctx.beginPath(); ctx.arc(cx - 13, cy, 4, 0, Math.PI * 2); ctx.arc(cx + 13, cy, 4, 0, Math.PI * 2); ctx.fill();
      });
    } else if (m === 'korean-stamp' || m === 'korean-barcode' || m === 'receipt-barcode') {
      // Minimalist Korean Photobooth / Thermal Receipt barcode + serial
      ctx.fillStyle = frame.accent;
      const startX = m === 'receipt-barcode' ? W / 2 - 90 : W - 140;
      const startY = m === 'receipt-barcode' ? H - 54 : H - 72;
      for (let i = 0; i < (m === 'receipt-barcode' ? 32 : 18); i++) {
        const bw = (i % 3) + 2;
        ctx.fillRect(startX + i * 5.5, startY, bw, 26);
      }
    } else if (m === 'sketch-pencil') {
      ctx.strokeStyle = '#1A1A1A';
      ctx.lineWidth = 2.5;
      [[44, 44], [W - 44, 44]].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y);
        ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14);
        ctx.stroke();
      });
    } else if (m === 'washi-tape' || m === 'newspaper-head') {
      ctx.fillStyle = frame.accent;
      drawStar(ctx, 56, 56, 4, 12, 5, frame.accent);
      drawStar(ctx, W - 56, 56, 4, 12, 5, frame.accent);
    } else if (m === 'pixel-hearts') {
      ctx.fillStyle = '#EF4444';
      [[52, 54], [W - 76, 54]].forEach(([x, y]) => {
        ctx.fillRect(x, y, 10, 10); ctx.fillRect(x + 14, y, 10, 10);
        ctx.fillRect(x - 4, y + 8, 32, 10);
        ctx.fillRect(x + 4, y + 18, 16, 8);
      });
    } else if (m === 'crescent-wand' || m === 'pastel-stars' || m === 'rocket-stars' || m === 'chibi-sparkles') {
      corners.forEach(([cx, cy]) => drawStar(ctx, cx, cy, 5, 18, 8, frame.accent));
    } else if (m === 'memory-orbs') {
      const orbColors = ['#FDE047', '#60A5FA', '#F472B6', '#A78BFA'];
      corners.forEach(([cx, cy], idx) => {
        ctx.fillStyle = orbColors[idx % orbColors.length];
        ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();
      });
    } else if (m !== 'minimal-corners' && m !== 'polaroid-doodle' && m !== 'film-numbers') {
      corners.forEach(([cx, cy]) => {
        drawStar(ctx, cx, cy, 4, 14, 5, frame.accent);
      });
    }
  }

  function applyPhotoFilter(ctx, adjustments) {
    const preset = FILTER_PRESETS.find((p) => p.id === (adjustments.filter || 'original'));
    const b = (adjustments.brightness ?? 100) / 100;
    const c = (adjustments.contrast ?? 100) / 100;
    const s = (adjustments.saturation ?? 100) / 100;
    const baseFilter = `brightness(${b}) contrast(${c}) saturate(${s})`;
    ctx.filter = preset && preset.css ? `${baseFilter} ${preset.css}` : baseFilter;
  }

  function drawImageCoverWithTransform(ctx, img, slot, transform) {
    const t = transform || { scale: 1, x: 0, y: 0 };
    const imgW = img.videoWidth || img.naturalWidth || img.width || 480;
    const imgH = img.videoHeight || img.naturalHeight || img.height || 360;

    const slotRatio = slot.w / slot.h;
    const imgRatio = imgW / imgH;

    let baseW, baseH;
    if (imgRatio > slotRatio) {
      baseH = slot.h;
      baseW = baseH * imgRatio;
    } else {
      baseW = slot.w;
      baseH = baseW / imgRatio;
    }

    const drawW = baseW * t.scale;
    const drawH = baseH * t.scale;
    const drawX = slot.x + (slot.w - drawW) / 2 + t.x;
    const drawY = slot.y + (slot.h - drawH) / 2 + t.y;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  function renderComposite(canvas, options) {
    const {
      frame,
      photos = [],
      shotCount = 4,
      layoutMode = 'strip',
      transforms = [],
      adjustments = {},
      stickers = [],
      texts = [],
      footerCaption = '',
      showDate = true,
      bgOverride = null
    } = options;

    const geom = getLayoutGeometry(shotCount, layoutMode);
    if (canvas.width !== geom.width) canvas.width = geom.width;
    if (canvas.height !== geom.height) canvas.height = geom.height;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, geom.width, geom.height);

    // 1. Background & Theme Pattern
    drawBackground(ctx, geom.width, geom.height, frame, bgOverride);
    drawPattern(ctx, geom.width, geom.height, frame);

    // 2. Outer Frame Borders & Corner Decorations
    drawOuterBorderAndDecor(ctx, geom.width, geom.height, frame, geom);

    // 3. Header Typography
    if (frame.headerText) {
      ctx.save();
      ctx.fillStyle = frame.textColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const fontSize = geom.width > 1000 ? 46 : 38;
      ctx.font = `700 ${fontSize}px "${frame.font}", "Fredoka", sans-serif`;
      ctx.fillText(frame.headerText, geom.width / 2, geom.headerY);
      ctx.restore();
    }

    // 4. Photo Slots (Crisp clipped windows — never covered by frame decorations!)
    const realPhotos = photos.filter(Boolean);
    geom.slots.forEach((slot, i) => {
      const img = photos[i];

      // Subtle slot drop shadow / backing
      ctx.save();
      roundedRectPath(ctx, slot.x, slot.y, slot.w, slot.h, slot.r);
      
      // Jika tidak ada foto, gambar placeholder putih kosong saja
      if (!img) {
        ctx.fillStyle = '#F5F0E8';
        ctx.fill();
        // Tambah teks hint di tengah slot
        ctx.fillStyle = 'rgba(122, 110, 98, 0.3)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '600 32px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('NO PHOTO', slot.x + slot.w / 2, slot.y + slot.h / 2);
        ctx.restore();
        
        // Gambar border tipis untuk slot kosong
        ctx.save();
        roundedRectPath(ctx, slot.x, slot.y, slot.w, slot.h, slot.r);
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(122, 110, 98, 0.2)';
        ctx.stroke();
        ctx.restore();
        return;
      }

      // Jika ada foto, render seperti biasa
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.clip();

      const preset = FILTER_PRESETS.find((p) => p.id === (adjustments.filter || 'original'));
      const sourceImg = preset && preset.pixelFilter ? getPixelFilteredImage(img, preset.pixelFilter) : img;

      applyPhotoFilter(ctx, adjustments);
      drawImageCoverWithTransform(ctx, sourceImg, slot, transforms[i]);
      ctx.filter = 'none';
      ctx.restore();

      // Clean thin inner frame border around photo window
      ctx.save();
      roundedRectPath(ctx, slot.x, slot.y, slot.w, slot.h, slot.r);
      ctx.lineWidth = frame.borderStyle === 'korean-clean' || frame.borderStyle === 'minimalist' ? 3 : 5;
      ctx.strokeStyle = frame.borderStyle === 'film-sprockets' ? '#000000' : (frame.secondary || '#FFFFFF');
      ctx.stroke();
      ctx.restore();
    });

    // 4.5. Newspaper Layout - Add romantic captions under small photos
    if (layoutMode === 'newspaper' && geom.slots.length === 4) {
      const captionY = geom.slots[1].y + geom.slots[1].h + 18;
      const captionTexts = ['THE BEST VIBES', 'UNFILTERED JOY', 'CORE MEMORIES'];
      const descriptions = [
        'Your presence completes my universe',
        'Spontaneous pure authentic moments',
        'Treasured moments in colorful harmony'
      ];
      
      ctx.save();
      ctx.textAlign = 'center';
      
      for (let i = 0; i < 3; i++) {
        const slot = geom.slots[i + 1];
        const centerX = slot.x + slot.w / 2;
        
        // Caption title (bold)
        ctx.font = '800 18px "Space Mono", monospace';
        ctx.fillStyle = frame.textColor || '#1A1612';
        ctx.fillText(captionTexts[i], centerX, captionY);
        
        // Description (smaller)
        ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = frame.textColor || '#7A6E62';
        const lines = wrapText(ctx, descriptions[i], slot.w - 20);
        let lineY = captionY + 20;
        lines.forEach((line) => {
          ctx.fillText(line, centerX, lineY);
          lineY += 14;
        });
      }
      ctx.restore();
    }

    // 5. Footer Caption & Date Stamp
    ctx.save();
    ctx.fillStyle = frame.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const caption = (footerCaption && footerCaption.trim()) || frame.footerText || 'FUNFRAME STUDIO';
    const fSize = geom.width > 1000 ? 40 : 32;
    ctx.font = `700 ${fSize}px "${frame.font}", "Fredoka", sans-serif`;
    ctx.fillText(caption, geom.width / 2, geom.footerY - (showDate ? 18 : 0));

    if (showDate) {
      const now = new Date();
      const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} • FUNFRAME STUDIO`;
      ctx.globalAlpha = 0.72;
      ctx.font = `600 18px "Space Mono", monospace`;
      ctx.fillText(dateStr, geom.width / 2, geom.footerY + 24);
    }
    ctx.restore();

    // 6. User-placed Stickers
    stickers.forEach((st) => {
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate((st.rotation || 0) * (Math.PI / 180));
      const px = Math.round(74 * (st.scale || 1));
      if (st.kind === 'badge') {
        ctx.font = `800 ${Math.round(px * 0.44)}px "Fredoka", sans-serif`;
        const w = ctx.measureText(st.value).width + 32;
        const h = px * 0.8;
        roundedRectPath(ctx, -w / 2, -h / 2, w, h, h / 2);
        ctx.fillStyle = st.bg || '#FF6BA8';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.value, 0, 2);
      } else {
        ctx.font = `${px}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.value, 0, 0);
      }
      ctx.restore();
    });

    // 7. User Floating Custom Texts
    texts.forEach((txt) => {
      ctx.save();
      ctx.font = `700 ${txt.size || 44}px "${txt.font || 'Fredoka'}", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.strokeText(txt.value, txt.x, txt.y);
      ctx.fillStyle = txt.color || '#231B35';
      ctx.fillText(txt.value, txt.x, txt.y);
      ctx.restore();
    });

    return geom;
  }

  FF.renderer = {
    FILTER_PRESETS,
    getLayoutGeometry,
    renderComposite
  };
})(window);

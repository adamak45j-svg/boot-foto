/* =========================================================
   FUNFRAME STUDIO – Cute Mascot SVGs & Sample Canvas Portraits
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  const LOGO_SVG = `
    <svg viewBox="0 0 64 64" width="42" height="42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ffLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF6BA8"/>
          <stop offset="50%" stop-color="#9B72FF"/>
          <stop offset="100%" stop-color="#58A6FF"/>
        </linearGradient>
      </defs>
      <rect x="6" y="14" width="52" height="40" rx="14" fill="url(#ffLogoGrad)"/>
      <rect x="20" y="7" width="24" height="10" rx="5" fill="#FFD15C"/>
      <circle cx="32" cy="34" r="13" fill="#FFFFFF"/>
      <circle cx="32" cy="34" r="9" fill="#2B1E4A"/>
      <circle cx="32" cy="34" r="5" fill="#58A6FF"/>
      <circle cx="35" cy="31" r="2.2" fill="#FFFFFF"/>
      <circle cx="48" cy="23" r="3.2" fill="#FFD15C"/>
      <path d="M14 23l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5 1.5-3z" fill="#FFE3F0"/>
    </svg>
  `;

  const BUNNY_MASCOT_SVG = `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="42" cy="26" rx="11" ry="22" transform="rotate(-12 42 26)" fill="#FFF5FA" stroke="#FF6BA8" stroke-width="3"/>
      <ellipse cx="78" cy="26" rx="11" ry="22" transform="rotate(12 78 26)" fill="#FFF5FA" stroke="#FF6BA8" stroke-width="3"/>
      <ellipse cx="42" cy="27" rx="5" ry="14" transform="rotate(-12 42 27)" fill="#FFB3D4"/>
      <ellipse cx="78" cy="27" rx="5" ry="14" transform="rotate(12 78 27)" fill="#FFB3D4"/>
      <circle cx="60" cy="66" r="34" fill="#FFFFFF" stroke="#9B72FF" stroke-width="3.5"/>
      <circle cx="47" cy="62" r="4.5" fill="#2B1E4A"/>
      <circle cx="73" cy="62" r="4.5" fill="#2B1E4A"/>
      <circle cx="48.5" cy="60.5" r="1.5" fill="#FFFFFF"/>
      <circle cx="74.5" cy="60.5" r="1.5" fill="#FFFFFF"/>
      <ellipse cx="38" cy="70" rx="5.5" ry="3.5" fill="#FF9BC2"/>
      <ellipse cx="82" cy="70" rx="5.5" ry="3.5" fill="#FF9BC2"/>
      <path d="M55 70c2.5 3 7.5 3 10 0" stroke="#2B1E4A" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="44" y="80" width="32" height="22" rx="7" fill="#58A6FF" stroke="#2B1E4A" stroke-width="2.5"/>
      <circle cx="60" cy="91" r="6.5" fill="#FFD15C" stroke="#2B1E4A" stroke-width="2"/>
      <circle cx="70" cy="85" r="2" fill="#FFFFFF"/>
      <path d="M16 42l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FFD15C"/>
    </svg>
  `;

  const STAR_MASCOT_SVG = `
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 8l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4 12-24z" fill="#FFD15C" stroke="#FF8F3F" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="41" cy="46" r="3.5" fill="#2B1E4A"/>
      <circle cx="59" cy="46" r="3.5" fill="#2B1E4A"/>
      <circle cx="42" cy="45" r="1.2" fill="#FFFFFF"/>
      <circle cx="60" cy="45" r="1.2" fill="#FFFFFF"/>
      <ellipse cx="34" cy="52" rx="4" ry="2.5" fill="#FF8AA8"/>
      <ellipse cx="66" cy="52" rx="4" ry="2.5" fill="#FF8AA8"/>
      <path d="M45 55c2.5 3 7.5 3 10 0" stroke="#2B1E4A" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `;

  // Generate 4 charming offscreen portrait canvases for sample previews (never blank!)
  let sampleCanvases = null;

  function createSampleCanvas(variant) {
    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 360;
    const ctx = c.getContext('2d');

    const palettes = [
      { bg1: '#FFE2F0', bg2: '#D8ECFF', hair: '#3B284F', skin: '#FFD9C2', shirt: '#FF6BA8', accent: '#FFD15C' },
      { bg1: '#E6DCFF', bg2: '#FFF3CC', hair: '#5A342E', skin: '#F5C4A1', shirt: '#58A6FF', accent: '#FF7EB6' },
      { bg1: '#D8FFF1', bg2: '#E3ECFF', hair: '#1F2438', skin: '#FFE0CB', shirt: '#9B72FF', accent: '#5BE0B5' },
      { bg1: '#FFF0D6', bg2: '#FFD9EC', hair: '#6E3B2B', skin: '#ECC09E', shirt: '#FF8A5B', accent: '#64B5F6' }
    ];
    const p = palettes[variant % palettes.length];

    // Backdrop gradient
    const g = ctx.createLinearGradient(0, 0, 480, 360);
    g.addColorStop(0, p.bg1);
    g.addColorStop(1, p.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 480, 360);

    // Bokeh circles
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    [[70, 65, 36], [410, 80, 44], [390, 270, 30], [95, 290, 26]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw 1 or 2 cute characters posing inside the photo
    const drawPerson = (cx, cy, scale, hairColor, skinColor, shirtColor, pose) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Shoulders / Shirt
      ctx.fillStyle = shirtColor;
      ctx.beginPath();
      ctx.roundRect(-62, 55, 124, 110, 42);
      ctx.fill();

      // Collar
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 62, 20, 0, Math.PI);
      ctx.fill();

      // Back Hair
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.arc(0, -10, 60, 0, Math.PI * 2);
      ctx.fill();
      if (variant % 2 === 0) {
        ctx.fillRect(-58, -10, 116, 72);
      }

      // Face
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.arc(0, 0, 48, 0, Math.PI * 2);
      ctx.fill();

      // Bangs
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.arc(0, -16, 48, Math.PI, 0);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#251B38';
      if (pose === 'wink') {
        ctx.beginPath();
        ctx.arc(-17, 2, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#251B38';
        ctx.beginPath();
        ctx.arc(17, 4, 7, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(-17, 2, 5.2, 0, Math.PI * 2);
        ctx.arc(17, 2, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-15, 0, 1.8, 0, Math.PI * 2);
        ctx.arc(19, 0, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Blush
      ctx.fillStyle = 'rgba(255, 120, 158, 0.55)';
      ctx.beginPath();
      ctx.ellipse(-27, 13, 8, 4.5, 0, 0, Math.PI * 2);
      ctx.ellipse(27, 13, 8, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Smile
      ctx.strokeStyle = '#3B233E';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 14, 11, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Peace sign hand on pose 0 or 2
      if (pose === 'peace' || pose === 'wink') {
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.roundRect(42, 22, 18, 28, 8);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(43, 4, 6, 22, 3);
        ctx.roundRect(52, 4, 6, 22, 3);
        ctx.fill();
      }

      ctx.restore();
    };

    if (variant === 0) {
      drawPerson(175, 195, 1.05, '#3B284F', '#FFD9C2', '#FF6BA8', 'peace');
      drawPerson(310, 205, 1.0, '#5A342E', '#F5C4A1', '#58A6FF', 'wink');
    } else if (variant === 1) {
      drawPerson(240, 195, 1.2, p.hair, p.skin, p.shirt, 'wink');
    } else if (variant === 2) {
      drawPerson(172, 200, 1.0, '#1F2438', '#FFE0CB', '#9B72FF', 'smile');
      drawPerson(310, 195, 1.04, '#6E3B2B', '#ECC09E', '#FF8A5B', 'peace');
    } else {
      drawPerson(240, 195, 1.2, p.hair, p.skin, p.shirt, 'peace');
    }

    // Little sparkle doodle
    ctx.fillStyle = p.accent;
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('✦', 44, 58);
    ctx.fillText('♡', 415, 62);

    return c;
  }

  FF.illustrations = {
    mountMascots() {
      const logoEl = document.getElementById('brand-logo-svg');
      if (logoEl) logoEl.innerHTML = LOGO_SVG;
      const bunnyEl = document.getElementById('hero-mascot-bunny');
      if (bunnyEl) bunnyEl.innerHTML = BUNNY_MASCOT_SVG;
      const starEl = document.getElementById('hero-mascot-star');
      if (starEl) starEl.innerHTML = STAR_MASCOT_SVG;
      const boothMascotEl = document.getElementById('booth-mascot');
      if (boothMascotEl) boothMascotEl.innerHTML = BUNNY_MASCOT_SVG;
    },
    getSampleImages() {
      if (!sampleCanvases) {
        sampleCanvases = [0, 1, 2, 3].map((i) => createSampleCanvas(i));
      }
      return sampleCanvases;
    }
  };
})(window);

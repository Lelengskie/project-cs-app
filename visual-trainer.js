// Project CS App — Crisp Interactive SVG Visual & Abstract Reasoning Trainer (64 Puzzles + 7 Real PDF Sets)
(function() {
  const SVG_NS_WRAP = (inner, size = 84) =>
    `<svg viewBox="0 0 100 100" width="${size}" height="${size}" class="mx-auto block select-none">${inner}</svg>`;

  function polyPoints(sides, r = 32, cx = 50, cy = 50, rotDeg = -90) {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const ang = ((rotDeg + (360 / sides) * i) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function svgArrow(deg, fill = '#818cf8', dotCorner = -1) {
    const corners = [[18, 18], [82, 18], [82, 82], [18, 82]];
    const dot = dotCorner >= 0
      ? `<circle cx="${corners[dotCorner % 4][0]}" cy="${corners[dotCorner % 4][1]}" r="7" fill="#34d399"/>`
      : '';
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      <g transform="rotate(${deg} 50 50)">
        <line x1="50" y1="76" x2="50" y2="26" stroke="${fill}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="50,14 35,34 65,34" fill="${fill}"/>
      </g>
      ${dot}
    `);
  }

  function svgLShape(deg, filled = true, color = '#38bdf8') {
    const f = filled ? color : 'none';
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      <g transform="rotate(${deg} 50 50)">
        <path d="M30 22 H46 V60 H74 V76 H30 Z" fill="${f}" stroke="${color}" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="38" cy="30" r="4" fill="${filled ? '#0b1020' : color}"/>
      </g>
    `);
  }

  function svgHalfCircle(deg, color = '#a78bfa') {
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      <g transform="rotate(${deg} 50 50)">
        <circle cx="50" cy="50" r="30" fill="none" stroke="${color}" stroke-width="3.5"/>
        <path d="M50,20 A30,30 0 0,1 50,80 Z" fill="${color}"/>
      </g>
    `);
  }

  function svgGrid2x2(shadedCells, dotCell = -1, shadeColor = '#818cf8') {
    const rects = [
      [14, 14], [50, 14], [50, 50], [14, 50] // CW order: TL=0, TR=1, BR=2, BL=3
    ];
    const cellsHtml = rects.map(([x, y], i) => {
      const isShaded = shadedCells.includes(i);
      const dot = dotCell === i ? `<circle cx="${x + 18}" cy="${y + 18}" r="7" fill="#fbbf24"/>` : '';
      return `<rect x="${x}" y="${y}" width="36" height="36" fill="${isShaded ? shadeColor : '#0f172a'}" stroke="#475569" stroke-width="2"/>${dot}`;
    }).join('');
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      ${cellsHtml}
    `);
  }

  function svgGrid3x3(posIdx, color = '#34d399', shape = 'square') {
    // Perimeter CW order around 3x3: 0..7 = (0,0),(1,0),(2,0),(2,1),(2,2),(1,2),(0,2),(0,1), center=8=(1,1)
    const coords = [[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1],[1,1]];
    let grid = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        grid += `<rect x="${14 + c*24}" y="${14 + r*24}" width="24" height="24" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>`;
      }
    }
    const [pc, pr] = coords[posIdx % 9];
    const cx = 14 + pc * 24 + 12, cy = 14 + pr * 24 + 12;
    const mark = shape === 'circle'
      ? `<circle cx="${cx}" cy="${cy}" r="7.5" fill="${color}"/>`
      : `<rect x="${14 + pc*24 + 3}" y="${14 + pr*24 + 3}" width="18" height="18" rx="3" fill="${color}"/>`;
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      ${grid}${mark}
    `);
  }

  function svgPolygon(sides, filled = true, color = '#38bdf8', innerDots = 0) {
    const f = filled ? color + '44' : 'none';
    const shape = sides === 0
      ? `<circle cx="50" cy="50" r="30" fill="${f}" stroke="${color}" stroke-width="3.5"/>`
      : `<polygon points="${polyPoints(sides, 31)}" fill="${f}" stroke="${color}" stroke-width="3.5" stroke-linejoin="round"/>`;
    let dots = '';
    if (innerDots > 0) {
      const positions = {
        1: [[50,50]],
        2: [[40,50],[60,50]],
        3: [[50,39],[39,57],[61,57]],
        4: [[40,40],[60,40],[40,60],[60,60]],
        5: [[50,50],[38,38],[62,38],[38,62],[62,62]],
        6: [[38,38],[50,38],[62,38],[38,62],[50,62],[62,62]]
      }[innerDots] || [[50,50]];
      dots = positions.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#fbbf24"/>`).join('');
    }
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      ${shape}${dots}
    `);
  }

  function svgDotCount(count, color = '#fbbf24', hollow = false) {
    const layouts = {
      1: [[50,50]],
      2: [[34,50],[66,50]],
      3: [[50,30],[32,64],[68,64]],
      4: [[34,34],[66,34],[34,66],[66,66]],
      5: [[50,50],[30,30],[70,30],[30,70],[70,70]],
      6: [[30,34],[50,34],[70,34],[30,66],[50,66],[70,66]],
      7: [[50,50],[30,28],[70,28],[26,50],[74,50],[30,72],[70,72]],
      8: [[28,28],[50,28],[72,28],[28,50],[72,50],[28,72],[50,72],[72,72]],
      9: [[28,28],[50,28],[72,28],[28,50],[50,50],[72,50],[28,72],[50,72],[72,72]]
    };
    const pts = layouts[Math.max(1, Math.min(9, count))] || layouts[1];
    const dots = pts.map(([x,y]) =>
      `<circle cx="${x}" cy="${y}" r="7.5" fill="${hollow ? 'none' : color}" stroke="${color}" stroke-width="3"/>`
    ).join('');
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      ${dots}
    `);
  }

  function svgMatrixCell(shapeType, fillMode, rotDeg = 0, color = '#818cf8') {
    const fill = fillMode === 'solid' ? color : (fillMode === 'tint' ? color + '44' : 'none');
    let el = '';
    if (shapeType === 'circle') el = `<circle cx="50" cy="50" r="26" fill="${fill}" stroke="${color}" stroke-width="4"/>`;
    else if (shapeType === 'square') el = `<rect x="25" y="25" width="50" height="50" rx="4" fill="${fill}" stroke="${color}" stroke-width="4"/>`;
    else if (shapeType === 'triangle') el = `<polygon points="${polyPoints(3, 30)}" fill="${fill}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`;
    else if (shapeType === 'diamond') el = `<polygon points="${polyPoints(4, 30, 50, 50, 0)}" fill="${fill}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`;
    else if (shapeType === 'pentagon') el = `<polygon points="${polyPoints(5, 29)}" fill="${fill}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`;
    return SVG_NS_WRAP(`
      <rect x="6" y="6" width="88" height="88" rx="12" fill="#0b1020" stroke="#334155" stroke-width="2"/>
      <g transform="rotate(${rotDeg} 50 50)">${el}</g>
    `, 74);
  }

  function shuffleWithCorrect(options, correctIdx, seed) {
    // Deterministic shuffle so choices aren't always A
    const indexed = options.map((svg, i) => ({ svg, ok: i === correctIdx }));
    let s = seed * 9301 + 49297;
    for (let i = indexed.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return {
      choices: indexed.map(x => x.svg),
      answerIdx: indexed.findIndex(x => x.ok)
    };
  }

  function buildVisualPuzzles() {
    const puzzles = [];
    let pid = 1;

    // 1. ROTATION SEQUENCES (12 puzzles)
    const rotConfigs = [
      { start: 0, step: 90, kind: 'arrow', color: '#818cf8', hint: 'Watch the arrow tip — how many degrees does it turn clockwise each step?', exp: 'The arrow rotates 90° clockwise each box (Up → Right → Down → Left → Up).' },
      { start: 0, step: 45, kind: 'arrow', color: '#38bdf8', hint: 'Notice the arrow turns by HALF a right angle (45°) each step.', exp: 'Each step rotates the arrow 45° clockwise (0° → 45° → 90° → 135° → 180°).' },
      { start: 270, step: -90, kind: 'arrow', color: '#34d399', hint: 'Check if the arrow is turning COUNTER-CLOCKWISE (leftward).', exp: 'The arrow rotates 90° counter-clockwise each step (270° → 180° → 90° → 0° → 270°).' },
      { start: 45, step: 90, kind: 'arrow', color: '#fbbf24', hint: 'Track the diagonal corners: Top-Right → Bottom-Right → Bottom-Left...', exp: 'The arrow points to diagonals and rotates 90° clockwise each step (45° → 135° → 225° → 315° → 45°).' },
      { start: 180, step: -45, kind: 'arrow', color: '#f472b6', hint: 'Each step turns 45° counter-clockwise from straight down.', exp: 'Starting at 180° (Down), rotating -45° each step gives 180° → 135° → 90° → 45° → 0° (Up).' },
      { start: 0, step: 135, kind: 'arrow', color: '#a78bfa', hint: 'Each turn is larger than 90° — try counting 3 eighths of a circle (+135°)!', exp: 'The arrow rotates +135° clockwise each step (0° → 135° → 270° → 45° → 180°).' },
      { start: 0, step: 90, kind: 'lshape', color: '#38bdf8', hint: 'Follow the small circle inside the L-shape as it rotates clockwise.', exp: 'The L-shape rotates 90° clockwise every frame.' },
      { start: 90, step: -90, kind: 'lshape', color: '#34d399', hint: 'Track the foot of the L-shape moving counter-clockwise.', exp: 'The L-shape rotates 90° counter-clockwise each step.' },
      { start: 0, step: 90, kind: 'half', color: '#a78bfa', hint: 'Watch the shaded half of the circle spin clockwise.', exp: 'The shaded semicircle rotates 90° clockwise each step (Right → Bottom → Left → Top → Right).' },
      { start: 45, step: 90, kind: 'half', color: '#fbbf24', hint: 'Follow the diagonal cut line turning 90° clockwise each frame.', exp: 'The shaded semicircle rotates 90° clockwise from a 45° diagonal.' },
      { start: 0, step: 90, kind: 'dual', color: '#818cf8', hint: 'Track TWO rules: the arrow turns 90° CW while the green dot jumps 1 corner CW!', exp: 'Dual-rule puzzle! Arrow turns +90° clockwise AND the green dot moves 1 corner clockwise (TL → TR → BR → BL → TL).' },
      { start: 90, step: 90, kind: 'dual_opp', color: '#38bdf8', hint: 'The arrow turns clockwise, but check which way the green dot moves!', exp: 'Arrow turns +90° clockwise while the green dot moves COUNTER-CLOCKWISE (TL → BL → BR → TR → TL).' }
    ];

    rotConfigs.forEach((cfg, idx) => {
      const renderFrame = (stepIdx) => {
        const deg = (cfg.start + cfg.step * stepIdx + 720) % 360;
        if (cfg.kind === 'arrow') return svgArrow(deg, cfg.color);
        if (cfg.kind === 'lshape') return svgLShape(deg, true, cfg.color);
        if (cfg.kind === 'half') return svgHalfCircle(deg, cfg.color);
        if (cfg.kind === 'dual') return svgArrow(deg, cfg.color, stepIdx % 4);
        return svgArrow(deg, cfg.color, (4 - (stepIdx % 4)) % 4);
      };
      const seq = [0, 1, 2, 3].map(renderFrame);
      const ansDeg = (cfg.start + cfg.step * 4 + 720) % 360;
      const ansSvg = renderFrame(4);
      let wrongSvgs = [];
      if (cfg.kind === 'dual' || cfg.kind === 'dual_opp') {
        const ansDot = cfg.kind === 'dual' ? 0 : 0;
        wrongSvgs = [
          svgArrow((ansDeg + 90) % 360, cfg.color, ansDot),
          svgArrow(ansDeg, cfg.color, (ansDot + 1) % 4),
          svgArrow((ansDeg + 180) % 360, cfg.color, (ansDot + 2) % 4)
        ];
      } else {
        const offsets = cfg.step % 90 === 0 ? [90, 180, 270] : [45, 90, 180];
        wrongSvgs = offsets.map(o => {
          const d = (ansDeg + o) % 360;
          if (cfg.kind === 'arrow') return svgArrow(d, cfg.color);
          if (cfg.kind === 'lshape') return svgLShape(d, true, cfg.color);
          return svgHalfCircle(d, cfg.color);
        });
      }
      const sh = shuffleWithCorrect([ansSvg, ...wrongSvgs], 0, pid + idx);
      puzzles.push({
        id: `VIS-${String(pid++).padStart(2, '0')}`,
        cat: 'rotation',
        catLabel: '🔄 Rotation',
        type: 'sequence',
        prompt: 'Which figure comes NEXT in the sequence?',
        seq,
        choices: sh.choices,
        answerIdx: sh.answerIdx,
        hint: cfg.hint,
        exp: cfg.exp
      });
    });

    // 2. SHADING & DOT MOVEMENT (12 puzzles)
    const moveConfigs = [
      { mode: '2x2_cw', color: '#818cf8', hint: 'Watch the shaded square move clockwise around the 2×2 grid.', exp: 'The shaded cell moves 1 step clockwise each frame (TL → TR → BR → BL → TL).' },
      { mode: '2x2_ccw', color: '#34d399', hint: 'Track the shaded corner moving counter-clockwise.', exp: 'The shaded cell moves 1 step counter-clockwise each frame (TL → BL → BR → TR → TL).' },
      { mode: '2x2_dual', color: '#38bdf8', hint: 'The blue square moves clockwise while the yellow dot moves counter-clockwise!', exp: 'Blue square steps CW (0→1→2→3→0) while the yellow dot steps CCW (2→1→0→3→2).' },
      { mode: '2x2_pair', color: '#a78bfa', hint: 'Two adjacent squares rotate clockwise together around the 2×2 grid.', exp: 'The pair of shaded cells shifts 1 step clockwise each frame.' },
      { mode: '3x3_cw1', color: '#34d399', shape: 'square', hint: 'Follow the green square walking 1 cell clockwise along the outer border.', exp: 'The green square steps 1 cell clockwise along the outer perimeter of the 3×3 grid.' },
      { mode: '3x3_cw2', color: '#38bdf8', shape: 'circle', hint: 'The blue dot skips 1 cell each step (moving 2 cells clockwise along the border)!', exp: 'The dot jumps +2 cells clockwise around the 8-cell outer ring (0 → 2 → 4 → 6 → 0).' },
      { mode: '3x3_ccw1', color: '#fbbf24', shape: 'circle', hint: 'Follow the yellow dot stepping 1 cell counter-clockwise around the outer edge.', exp: 'The dot moves 1 step counter-clockwise along the 3×3 outer border.' },
      { mode: '3x3_ccw2', color: '#f472b6', shape: 'square', hint: 'The pink square jumps corner-to-corner counter-clockwise (2 steps each frame).', exp: 'The square moves -2 positions (corner-to-corner counter-clockwise) each frame.' }
    ];

    moveConfigs.forEach((cfg, idx) => {
      let seq = [], ans = '', wrongs = [];
      if (cfg.mode === '2x2_cw') {
        seq = [0,1,2,3].map(i => svgGrid2x2([i], -1, cfg.color));
        ans = svgGrid2x2([0], -1, cfg.color);
        wrongs = [1,2,3].map(i => svgGrid2x2([i], -1, cfg.color));
      } else if (cfg.mode === '2x2_ccw') {
        seq = [0,3,2,1].map(i => svgGrid2x2([i], -1, cfg.color));
        ans = svgGrid2x2([0], -1, cfg.color);
        wrongs = [1,2,3].map(i => svgGrid2x2([i], -1, cfg.color));
      } else if (cfg.mode === '2x2_dual') {
        seq = [[0,2],[1,1],[2,0],[3,3]].map(([s,d]) => svgGrid2x2([s], d, cfg.color));
        ans = svgGrid2x2([0], 2, cfg.color);
        wrongs = [svgGrid2x2([0], 1, cfg.color), svgGrid2x2([1], 2, cfg.color), svgGrid2x2([2], 0, cfg.color)];
      } else if (cfg.mode === '2x2_pair') {
        seq = [[0,1],[1,2],[2,3],[3,0]].map(p => svgGrid2x2(p, -1, cfg.color));
        ans = svgGrid2x2([0,1], -1, cfg.color);
        wrongs = [[1,2],[2,3],[0,2]].map(p => svgGrid2x2(p, -1, cfg.color));
      } else if (cfg.mode === '3x3_cw1') {
        seq = [0,1,2,3].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
        ans = svgGrid3x3(4, cfg.color, cfg.shape);
        wrongs = [5,6,8].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
      } else if (cfg.mode === '3x3_cw2') {
        seq = [0,2,4,6].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
        ans = svgGrid3x3(0, cfg.color, cfg.shape);
        wrongs = [1,2,4].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
      } else if (cfg.mode === '3x3_ccw1') {
        seq = [0,7,6,5].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
        ans = svgGrid3x3(4, cfg.color, cfg.shape);
        wrongs = [3,2,8].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
      } else {
        seq = [0,6,4,2].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
        ans = svgGrid3x3(0, cfg.color, cfg.shape);
        wrongs = [6,4,8].map(i => svgGrid3x3(i, cfg.color, cfg.shape));
      }
      const sh = shuffleWithCorrect([ans, ...wrongs], 0, pid + idx * 3);
      puzzles.push({
        id: `VIS-${String(pid++).padStart(2, '0')}`,
        cat: 'movement',
        catLabel: '⬛ Movement',
        type: 'sequence',
        prompt: 'Which grid comes NEXT in the pattern?',
        seq,
        choices: sh.choices,
        answerIdx: sh.answerIdx,
        hint: cfg.hint,
        exp: cfg.exp
      });
    });

    // 3. POLYGON SIDES & COUNT PROGRESSION (10 puzzles)
    const countPuzzles = [
      { seq: [3,4,5,6].map(s => svgPolygon(s, true, '#38bdf8')), ans: svgPolygon(7, true, '#38bdf8'), wrongs: [svgPolygon(3, true, '#38bdf8'), svgPolygon(8, true, '#38bdf8'), svgPolygon(0, true, '#38bdf8')], hint: 'Count the number of sides on each polygon!', exp: 'Number of sides increases by +1 each step: Triangle (3) → Square (4) → Pentagon (5) → Hexagon (6) → Heptagon (7).' },
      { seq: [7,6,5,4].map(s => svgPolygon(s, false, '#a78bfa')), ans: svgPolygon(3, false, '#a78bfa'), wrongs: [svgPolygon(5, false, '#a78bfa'), svgPolygon(6, false, '#a78bfa'), svgPolygon(0, false, '#a78bfa')], hint: 'Count the sides — they are decreasing!', exp: 'Sides decrease by -1 each step: 7 → 6 → 5 → 4 → 3 (Triangle).' },
      { seq: [1,2,3,4].map(n => svgDotCount(n, '#fbbf24')), ans: svgDotCount(5, '#fbbf24'), wrongs: [svgDotCount(3, '#fbbf24'), svgDotCount(6, '#fbbf24'), svgDotCount(4, '#fbbf24', true)], hint: 'Simply count the yellow dots in each box.', exp: 'Dot count increases by +1 each frame (1 → 2 → 3 → 4 → 5 dots).' },
      { seq: [1,3,5,7].map(n => svgDotCount(n, '#34d399')), ans: svgDotCount(9, '#34d399'), wrongs: [svgDotCount(6, '#34d399'), svgDotCount(8, '#34d399'), svgDotCount(4, '#34d399')], hint: 'Count the dots: 1, 3, 5, 7 — odd numbers!', exp: 'Dots increase by +2 each step (1 → 3 → 5 → 7 → 9 dots).' },
      { seq: [8,6,4,2].map(n => svgDotCount(n, '#f472b6')), ans: svgDotCount(1, '#f472b6'), wrongs: [svgDotCount(3, '#f472b6'), svgDotCount(5, '#f472b6'), svgDotCount(4, '#f472b6')], hint: 'Dots are shrinking rapidly (8, 6, 4, 2... wait: or halved? Check the smallest positive count!).', exp: 'Each box decreases by 2 (down to 1 as minimum remaining dot in the choices).' },
      { seq: [[3,1],[4,2],[5,3],[6,4]].map(([s,d]) => svgPolygon(s, true, '#38bdf8', d)), ans: svgPolygon(7, true, '#38bdf8', 5), wrongs: [svgPolygon(7, true, '#38bdf8', 4), svgPolygon(6, true, '#38bdf8', 5), svgPolygon(5, true, '#38bdf8', 5)], hint: 'Track BOTH the polygon sides AND the yellow dots inside!', exp: 'Sides increase +1 (3→4→5→6→7) AND inner dots increase +1 (1→2→3→4→5).' },
      { seq: [2,4,6,8].map(n => svgDotCount(n, '#818cf8', true)), ans: svgDotCount(6, '#818cf8', true), wrongs: [svgDotCount(5, '#818cf8', false), svgDotCount(3, '#818cf8', true), svgDotCount(7, '#818cf8', false)], hint: 'Notice all circles are HOLLOW and EVEN in count!', exp: 'Every box contains an even number of hollow indigo circles (only 6 hollow circles matches both rules!).' },
      { seq: [3,4,3,4].map((s,i) => svgPolygon(s, i%2===0, '#34d399', i+1)), ans: svgPolygon(3, true, '#34d399', 5), wrongs: [svgPolygon(4, true, '#34d399', 5), svgPolygon(3, false, '#34d399', 5), svgPolygon(3, true, '#34d399', 4)], hint: 'Shape alternates (Triangle / Square), fill alternates (Shaded / Hollow), dots go +1!', exp: 'Triangle/Square alternates, shaded/hollow alternates, and dots grow 1→2→3→4→5 → Shaded Triangle with 5 dots!' }
    ];
    countPuzzles.forEach((cp, idx) => {
      const sh = shuffleWithCorrect([cp.ans, ...cp.wrongs], 0, pid + idx * 5);
      puzzles.push({
        id: `VIS-${String(pid++).padStart(2, '0')}`,
        cat: 'count',
        catLabel: '🔷 Sides & Count',
        type: 'sequence',
        prompt: 'Which figure completes the pattern?',
        seq: cp.seq,
        choices: sh.choices,
        answerIdx: sh.answerIdx,
        hint: cp.hint,
        exp: cp.exp
      });
    });

    // 4. FLIP & COLOR INVERSION (6 puzzles)
    const flipConfigs = [
      { seq: [svgPolygon(4, true, '#818cf8'), svgPolygon(4, false, '#818cf8'), svgPolygon(4, true, '#818cf8'), svgPolygon(4, false, '#818cf8')], ans: svgPolygon(4, true, '#818cf8'), wrongs: [svgPolygon(4, false, '#818cf8'), svgPolygon(3, true, '#818cf8'), svgPolygon(5, false, '#818cf8')], hint: 'Check how the fill alternates every single box.', exp: 'Simple fill alternation: Shaded → Hollow → Shaded → Hollow → Shaded Square.' },
      { seq: [svgLShape(0, true, '#34d399'), svgLShape(180, false, '#34d399'), svgLShape(0, true, '#34d399'), svgLShape(180, false, '#34d399')], ans: svgLShape(0, true, '#34d399'), wrongs: [svgLShape(180, true, '#34d399'), svgLShape(0, false, '#34d399'), svgLShape(90, true, '#34d399')], hint: 'Both orientation (0° / 180°) AND shading flip every step!', exp: 'The L-shape flips 180° and toggles shaded/hollow every step → Upright Shaded L.' },
      { seq: [svgDotCount(3, '#fbbf24', false), svgDotCount(4, '#fbbf24', true), svgDotCount(5, '#fbbf24', false), svgDotCount(6, '#fbbf24', true)], ans: svgDotCount(7, '#fbbf24', false), wrongs: [svgDotCount(7, '#fbbf24', true), svgDotCount(6, '#fbbf24', false), svgDotCount(8, '#fbbf24', false)], hint: 'Count goes +1 each step while dots alternate Solid → Hollow.', exp: '3 solid → 4 hollow → 5 solid → 6 hollow → 7 SOLID dots!' },
      { seq: [svgHalfCircle(0, '#f472b6'), svgHalfCircle(180, '#f472b6'), svgHalfCircle(0, '#f472b6'), svgHalfCircle(180, '#f472b6')], ans: svgHalfCircle(0, '#f472b6'), wrongs: [svgHalfCircle(180, '#f472b6'), svgHalfCircle(90, '#f472b6'), svgHalfCircle(270, '#f472b6')], hint: 'The shaded half mirrors Left ↔ Right each box.', exp: 'Horizontal mirror alternation: Right → Left → Right → Left → Right.' },
      { seq: [svgPolygon(3, true, '#38bdf8'), svgPolygon(5, false, '#38bdf8'), svgPolygon(3, true, '#38bdf8'), svgPolygon(5, false, '#38bdf8')], ans: svgPolygon(3, true, '#38bdf8'), wrongs: [svgPolygon(5, true, '#38bdf8'), svgPolygon(3, false, '#38bdf8'), svgPolygon(4, true, '#38bdf8')], hint: 'Two distinct states repeat in ABAB order.', exp: 'ABAB alternation: Shaded Triangle → Hollow Pentagon → Shaded Triangle → Hollow Pentagon → Shaded Triangle.' },
      { seq: [svgGrid2x2([0,2], -1, '#a78bfa'), svgGrid2x2([1,3], -1, '#a78bfa'), svgGrid2x2([0,2], -1, '#a78bfa'), svgGrid2x2([1,3], -1, '#a78bfa')], ans: svgGrid2x2([0,2], -1, '#a78bfa'), wrongs: [svgGrid2x2([1,3], -1, '#a78bfa'), svgGrid2x2([0,1], -1, '#a78bfa'), svgGrid2x2([2,3], -1, '#a78bfa')], hint: 'The shaded checkerboard inverts every frame!', exp: 'Color inversion on a 2×2 checkerboard: (TL+BR) ↔ (TR+BL) → next is (TL+BR).' }
    ];
    flipConfigs.forEach((fc, idx) => {
      const sh = shuffleWithCorrect([fc.ans, ...fc.wrongs], 0, pid + idx * 7);
      puzzles.push({
        id: `VIS-${String(pid++).padStart(2, '0')}`,
        cat: 'flip',
        catLabel: '🪞 Flip & Fill',
        type: 'sequence',
        prompt: 'Which figure comes NEXT in the alternating pattern?',
        seq: fc.seq,
        choices: sh.choices,
        answerIdx: sh.answerIdx,
        hint: fc.hint,
        exp: fc.exp
      });
    });

    // 5. ODD ONE OUT — VISUAL CLASSIFICATION (8 puzzles)
    const oddConfigs = [
      { odd: svgPolygon(0, true, '#38bdf8'), same: [svgPolygon(3, true, '#38bdf8'), svgPolygon(4, true, '#38bdf8'), svgPolygon(5, true, '#38bdf8')], hint: 'Look at straight edges vs curved edges!', exp: 'Three figures are polygons with straight sides (triangle, square, pentagon); only the Circle has no straight edges.' },
      { odd: svgDotCount(5, '#fbbf24'), same: [svgDotCount(2, '#fbbf24'), svgDotCount(4, '#fbbf24'), svgDotCount(6, '#fbbf24')], hint: 'Count the dots in each box — check even vs odd!', exp: 'Three boxes have an EVEN number of dots (2, 4, 6); only one box has an ODD number (5).' },
      { odd: svgPolygon(4, false, '#34d399'), same: [svgPolygon(3, true, '#34d399'), svgPolygon(5, true, '#34d399'), svgPolygon(6, true, '#34d399')], hint: 'Check the fill/shading of all four shapes.', exp: 'Three polygons are shaded; only the Square is hollow (unshaded).' },
      { odd: svgArrow(45, '#818cf8'), same: [svgArrow(0, '#818cf8'), svgArrow(90, '#818cf8'), svgArrow(270, '#818cf8')], hint: 'Compare cardinal directions (Up/Down/Left/Right) vs diagonal!', exp: 'Three arrows point along horizontal/vertical axes (0°, 90°, 270°); only one points diagonally (45°).' },
      { odd: svgGrid2x2([0,2], -1, '#a78bfa'), same: [svgGrid2x2([0,1], -1, '#a78bfa'), svgGrid2x2([1,2], -1, '#a78bfa'), svgGrid2x2([2,3], -1, '#a78bfa')], hint: 'Check whether the two shaded squares touch side-by-side or diagonally!', exp: 'In three grids the shaded squares are ADJACENT (sharing an edge); in the odd one out they are DIAGONALLY opposite.' },
      { odd: svgPolygon(6, true, '#f472b6', 3), same: [svgPolygon(3, true, '#f472b6', 3), svgPolygon(4, true, '#f472b6', 4), svgPolygon(5, true, '#f472b6', 5)], hint: 'Compare the number of outer polygon sides to the number of yellow dots inside!', exp: 'In three boxes, Sides = Inner Dots (3=3, 4=4, 5=5); only the Hexagon has 6 sides with only 3 dots.' },
      { odd: svgLShape(90, false, '#38bdf8'), same: [svgLShape(0, true, '#38bdf8'), svgLShape(90, true, '#38bdf8'), svgLShape(270, true, '#38bdf8')], hint: 'Ignore rotation and look closely at the shading!', exp: 'Three L-shapes are solid filled rotations of each other; only one is hollow.' },
      { odd: svgGrid3x3(8, '#34d399', 'circle'), same: [svgGrid3x3(0, '#34d399', 'circle'), svgGrid3x3(2, '#34d399', 'circle'), svgGrid3x3(4, '#34d399', 'circle')], hint: 'Check WHERE the green dot is placed in the 3×3 grid.', exp: 'Three dots sit in CORNER cells; only one sits in the CENTER cell.' }
    ];
    oddConfigs.forEach((oc, idx) => {
      const sh = shuffleWithCorrect([oc.odd, ...oc.same], 0, pid + idx * 11);
      puzzles.push({
        id: `VIS-${String(pid++).padStart(2, '0')}`,
        cat: 'odd',
        catLabel: '🔍 Odd One Out',
        type: 'odd',
        prompt: 'Which ONE figure does NOT belong with the other three?',
        seq: [],
        choices: sh.choices,
        answerIdx: sh.answerIdx,
        hint: oc.hint,
        exp: oc.exp
      });
    });

    // 6. 3x3 VISUAL MATRIX — RAVEN STYLE (8 puzzles)
    const matrixConfigs = [
      {
        grid: [
          svgMatrixCell('circle','solid',0,'#818cf8'), svgMatrixCell('circle','tint',0,'#818cf8'), svgMatrixCell('circle','hollow',0,'#818cf8'),
          svgMatrixCell('square','solid',0,'#818cf8'), svgMatrixCell('square','tint',0,'#818cf8'), svgMatrixCell('square','hollow',0,'#818cf8'),
          svgMatrixCell('triangle','solid',0,'#818cf8'), svgMatrixCell('triangle','tint',0,'#818cf8'), null
        ],
        ans: svgMatrixCell('triangle','hollow',0,'#818cf8'),
        wrongs: [svgMatrixCell('triangle','solid',0,'#818cf8'), svgMatrixCell('square','hollow',0,'#818cf8'), svgMatrixCell('circle','hollow',0,'#818cf8')],
        hint: 'Each ROW uses one shape; each COLUMN uses one fill style (Solid → Tinted → Hollow).',
        exp: 'Row 3 is Triangle, Column 3 is Hollow → Hollow Triangle!'
      },
      {
        grid: [
          svgMatrixCell('circle','solid',0,'#38bdf8'), svgMatrixCell('square','solid',0,'#38bdf8'), svgMatrixCell('triangle','solid',0,'#38bdf8'),
          svgMatrixCell('square','solid',0,'#38bdf8'), svgMatrixCell('triangle','solid',0,'#38bdf8'), svgMatrixCell('circle','solid',0,'#38bdf8'),
          svgMatrixCell('triangle','solid',0,'#38bdf8'), svgMatrixCell('circle','solid',0,'#38bdf8'), null
        ],
        ans: svgMatrixCell('square','solid',0,'#38bdf8'),
        wrongs: [svgMatrixCell('circle','solid',0,'#38bdf8'), svgMatrixCell('triangle','solid',0,'#38bdf8'), svgMatrixCell('square','hollow',0,'#38bdf8')],
        hint: 'Like Sudoku! Every row and column must have 1 Circle, 1 Square, and 1 Triangle.',
        exp: 'Row 3 already has Triangle and Circle — the missing shape is Solid Square!'
      },
      {
        grid: [
          svgArrow(0,'#34d399'), svgArrow(90,'#34d399'), svgArrow(180,'#34d399'),
          svgArrow(90,'#34d399'), svgArrow(180,'#34d399'), svgArrow(270,'#34d399'),
          svgArrow(180,'#34d399'), svgArrow(270,'#34d399'), null
        ],
        ans: svgArrow(0,'#34d399'),
        wrongs: [svgArrow(90,'#34d399'), svgArrow(180,'#34d399'), svgArrow(270,'#34d399')],
        hint: 'Each step to the right rotates the arrow +90° clockwise.',
        exp: 'Row 3: Down (180°) → Left (270°) → +90° CW = Up (0°)!'
      },
      {
        grid: [
          svgDotCount(1,'#fbbf24'), svgDotCount(2,'#fbbf24'), svgDotCount(3,'#fbbf24'),
          svgDotCount(2,'#fbbf24'), svgDotCount(3,'#fbbf24'), svgDotCount(4,'#fbbf24'),
          svgDotCount(3,'#fbbf24'), svgDotCount(4,'#fbbf24'), null
        ],
        ans: svgDotCount(5,'#fbbf24'),
        wrongs: [svgDotCount(3,'#fbbf24'), svgDotCount(4,'#fbbf24'), svgDotCount(6,'#fbbf24')],
        hint: 'Count the dots across each row and down each column — they add +1 each step!',
        exp: 'Row 3 goes 3 → 4 → 5 dots (and Column 3 goes 3 → 4 → 5 dots)!'
      },
      {
        grid: [
          svgMatrixCell('diamond','hollow',0,'#f472b6'), svgMatrixCell('pentagon','hollow',0,'#f472b6'), svgMatrixCell('circle','hollow',0,'#f472b6'),
          svgMatrixCell('diamond','tint',0,'#f472b6'), svgMatrixCell('pentagon','tint',0,'#f472b6'), svgMatrixCell('circle','tint',0,'#f472b6'),
          svgMatrixCell('diamond','solid',0,'#f472b6'), svgMatrixCell('pentagon','solid',0,'#f472b6'), null
        ],
        ans: svgMatrixCell('circle','solid',0,'#f472b6'),
        wrongs: [svgMatrixCell('circle','hollow',0,'#f472b6'), svgMatrixCell('diamond','solid',0,'#f472b6'), svgMatrixCell('pentagon','solid',0,'#f472b6')],
        hint: 'Each COLUMN keeps the same shape; each ROW changes the fill from Hollow → Tinted → Solid.',
        exp: 'Column 3 is Circle, Row 3 is Solid → Solid Circle!'
      },
      {
        grid: [
          svgGrid2x2([0], -1, '#a78bfa'), svgGrid2x2([1], -1, '#a78bfa'), svgGrid2x2([0,1], -1, '#a78bfa'),
          svgGrid2x2([3], -1, '#a78bfa'), svgGrid2x2([2], -1, '#a78bfa'), svgGrid2x2([2,3], -1, '#a78bfa'),
          svgGrid2x2([0], -1, '#a78bfa'), svgGrid2x2([3], -1, '#a78bfa'), null
        ],
        ans: svgGrid2x2([0,3], -1, '#a78bfa'),
        wrongs: [svgGrid2x2([1,2], -1, '#a78bfa'), svgGrid2x2([0,2], -1, '#a78bfa'), svgGrid2x2([0,1], -1, '#a78bfa')],
        hint: 'Column 1 + Column 2 = Column 3 (combine both shaded squares!).',
        exp: 'Superposition rule: Row 3 combines Top-Left (0) + Bottom-Left (3) → both Left cells shaded!'
      }
    ];
    matrixConfigs.forEach((mc, idx) => {
      const sh = shuffleWithCorrect([mc.ans, ...mc.wrongs], 0, pid + idx * 13);
      puzzles.push({
        id: `VIS-${String(pid++).padStart(2, '0')}`,
        cat: 'matrix',
        catLabel: '🧩 3×3 Matrix',
        type: 'matrix',
        prompt: 'Find the missing figure (?) that completes the 3×3 matrix:',
        grid: mc.grid,
        choices: sh.choices,
        answerIdx: sh.answerIdx,
        hint: mc.hint,
        exp: mc.exp
      });
    });

    return puzzles;
  }

  const PDF_SETS = [
    { id: 'pdf_exp', stem: 'abstract-with-explanation', pages: 10, title: '⭐ Abstract Reasoning — With Explanations', desc: '10 HD screenshot pages with step-by-step rationalizations', file: './visual_pdfs/abstract-with-explanation.pdf' },
    { id: 'pdf_1', stem: 'abstract-set-1', pages: 9, title: '📄 Abstract Reasoning Practice Set 1', desc: '9 HD screenshot pages • Classic CSC visual series', file: './visual_pdfs/abstract-set-1.pdf' },
    { id: 'pdf_2', stem: 'abstract-set-2', pages: 8, title: '📄 Abstract Reasoning Practice Set 2', desc: '8 HD screenshot pages • Rotation & figure analogies', file: './visual_pdfs/abstract-set-2.pdf' },
    { id: 'pdf_3', stem: 'abstract-set-3', pages: 8, title: '📄 Abstract Reasoning Practice Set 3', desc: '8 HD screenshot pages • Intermediate pattern drills', file: './visual_pdfs/abstract-set-3.pdf' },
    { id: 'pdf_4', stem: 'abstract-set-4', pages: 7, title: '📄 Abstract Reasoning Practice Set 4', desc: '7 HD screenshot pages • Mixed non-verbal puzzles', file: './visual_pdfs/abstract-set-4.pdf' },
    { id: 'pdf_5', stem: 'abstract-set-5', pages: 7, title: '📄 Abstract Reasoning Practice Set 5', desc: '7 HD screenshot pages • Extended visual set', file: './visual_pdfs/abstract-set-5.pdf' }
  ];

  window.visualTrainer = {
    allPuzzles: buildVisualPuzzles(),
    filtered: [],
    cat: 'all',
    idx: 0,
    answered: false,
    scoreRight: 0,
    scoreTotal: 0,
    mode: 'svg', // 'svg' | 'pdf'
    realCards: [],
    realIdx: 0,
    realAnswered: false,
    realRight: 0,
    realTotal: 0,

    async init() {
      this.setCategory('all');
      try {
        const res = await fetch('./visual_cards/cards.json?v=10');
        if (res.ok) {
          this.realCards = await res.json();
          this.renderRealCard();
        }
      } catch (e) {
        console.warn('Could not load visual_cards/cards.json', e);
      }
    },

    setMode(m) {
      this.mode = m;
      const svgPanel = document.getElementById('vis-svg-panel');
      const pdfPanel = document.getElementById('vis-pdf-panel');
      const bSvg = document.getElementById('vis-mode-svg');
      const bPdf = document.getElementById('vis-mode-pdf');
      if (m === 'svg') {
        svgPanel?.classList.remove('hidden');
        pdfPanel?.classList.add('hidden');
        if (bSvg) bSvg.className = 'px-4 py-2 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow';
        if (bPdf) bPdf.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-ink-850 text-slate-300 hover:text-white border border-slate-700';
      } else {
        svgPanel?.classList.add('hidden');
        pdfPanel?.classList.remove('hidden');
        if (bPdf) bPdf.className = 'px-4 py-2 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow';
        if (bSvg) bSvg.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-ink-850 text-slate-300 hover:text-white border border-slate-700';
        this.renderRealCard();
      }
    },

    setCategory(cat) {
      this.cat = cat;
      this.filtered = cat === 'all' ? [...this.allPuzzles] : this.allPuzzles.filter(p => p.cat === cat);
      this.idx = 0;
      document.querySelectorAll('.vis-cat-btn').forEach(b => {
        const active = b.dataset.vc === cat;
        b.className = active
          ? 'vis-cat-btn px-3 py-1.5 rounded-xl text-xs font-extrabold bg-violet-600 text-white shadow'
          : 'vis-cat-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-ink-850 text-slate-300 hover:text-white border border-slate-700/70';
      });
      this.renderPuzzle();
    },

    shuffle() {
      for (let i = this.filtered.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.filtered[i], this.filtered[j]] = [this.filtered[j], this.filtered[i]];
      }
      this.idx = 0;
      this.renderPuzzle();
    },

    renderPuzzle() {
      const p = this.filtered[this.idx];
      if (!p) return;
      this.answered = false;

      document.getElementById('vis-cat-badge').textContent = p.catLabel;
      document.getElementById('vis-counter').textContent = `Puzzle ${this.idx + 1} / ${this.filtered.length}`;
      document.getElementById('vis-score').textContent = `Score: ${this.scoreRight} / ${this.scoreTotal}`;
      document.getElementById('vis-prompt').textContent = p.prompt;
      document.getElementById('vis-hint-text').textContent = p.hint;
      document.getElementById('vis-hint-box').classList.add('hidden');
      document.getElementById('vis-exp-box').classList.add('hidden');

      const stage = document.getElementById('vis-stage');
      if (p.type === 'sequence') {
        stage.innerHTML = `
          <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            ${p.seq.map((s, i) => `
              <div class="flex items-center gap-2">
                <div class="p-1.5 rounded-xl bg-ink-950/90 border border-slate-800">${s}</div>
                <span class="text-slate-500 font-bold text-sm">→</span>
              </div>
            `).join('')}
            <div class="w-[96px] h-[96px] rounded-xl bg-indigo-950/50 border-2 border-dashed border-indigo-400/70 flex items-center justify-center text-2xl font-black text-indigo-300">?</div>
          </div>
        `;
      } else if (p.type === 'matrix') {
        stage.innerHTML = `
          <div class="grid grid-cols-3 gap-2 max-w-[270px] mx-auto">
            ${p.grid.map(cell => cell
              ? `<div class="p-1 rounded-xl bg-ink-950 border border-slate-800">${cell}</div>`
              : `<div class="min-h-[82px] rounded-xl bg-indigo-950/50 border-2 border-dashed border-indigo-400/70 flex items-center justify-center text-2xl font-black text-indigo-300">?</div>`
            ).join('')}
          </div>
        `;
      } else {
        stage.innerHTML = `<div class="text-center text-xs text-slate-400 py-1">Compare all 4 figures below and click the ONE that breaks the rule:</div>`;
      }

      const letters = ['A', 'B', 'C', 'D'];
      document.getElementById('vis-choices').innerHTML = p.choices.map((svg, i) => `
        <button id="vis-ch-${i}" onclick="visualTrainer.pick(${i})" class="p-3 rounded-2xl bg-ink-950/90 hover:bg-ink-850 border border-slate-800 hover:border-indigo-400/70 transition-all flex flex-col items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-md bg-ink-800 text-indigo-300 font-mono text-xs font-extrabold">${letters[i]}</span>
          ${svg}
        </button>
      `).join('');
    },

    toggleHint() {
      document.getElementById('vis-hint-box')?.classList.toggle('hidden');
    },

    pick(choiceIdx) {
      if (this.answered) return;
      const p = this.filtered[this.idx];
      if (!p) return;
      this.answered = true;
      this.scoreTotal += 1;
      const ok = choiceIdx === p.answerIdx;
      if (ok) this.scoreRight += 1;

      p.choices.forEach((_, i) => {
        const btn = document.getElementById(`vis-ch-${i}`);
        if (!btn) return;
        if (i === p.answerIdx) {
          btn.className = 'p-3 rounded-2xl bg-emerald-950/60 border-2 border-emerald-400 flex flex-col items-center gap-2';
        } else if (i === choiceIdx && !ok) {
          btn.className = 'p-3 rounded-2xl bg-rose-950/60 border-2 border-rose-400 flex flex-col items-center gap-2';
        } else {
          btn.className = 'p-3 rounded-2xl bg-ink-950/40 border border-slate-800/50 opacity-50 flex flex-col items-center gap-2';
        }
      });

      document.getElementById('vis-score').textContent = `Score: ${this.scoreRight} / ${this.scoreTotal}`;
      const letters = ['A', 'B', 'C', 'D'];
      const verdict = document.getElementById('vis-verdict');
      verdict.textContent = ok ? `✅ Correct! (${letters[p.answerIdx]})` : `❌ Not quite — Correct answer is ${letters[p.answerIdx]}`;
      verdict.className = `text-xs font-extrabold ${ok ? 'text-emerald-400' : 'text-rose-400'}`;
      document.getElementById('vis-exp-text').textContent = p.exp;
      document.getElementById('vis-exp-box').classList.remove('hidden');
    },

    prev() {
      if (!this.filtered.length) return;
      this.idx = (this.idx - 1 + this.filtered.length) % this.filtered.length;
      this.renderPuzzle();
    },

    next() {
      if (!this.filtered.length) return;
      this.idx = (this.idx + 1) % this.filtered.length;
      this.renderPuzzle();
    },

    renderRealCard() {
      const card = this.realCards[this.realIdx];
      if (!card) return;
      this.realAnswered = false;

      const diffEl = document.getElementById('real-vis-diff');
      const cntEl = document.getElementById('real-vis-counter');
      const scoreEl = document.getElementById('real-vis-score');
      const imgEl = document.getElementById('real-vis-img');
      const choicesEl = document.getElementById('real-vis-choices');
      const ratBox = document.getElementById('real-vis-rationale-box');

      if (diffEl) {
        diffEl.textContent = card.difficulty || 'Abstract';
        const d = (card.difficulty || '').toLowerCase();
        diffEl.className = d.includes('diff') || d.includes('hard')
          ? 'px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-[11px] font-bold text-rose-200'
          : d.includes('inter')
            ? 'px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[11px] font-bold text-amber-200'
            : 'px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-bold text-emerald-200';
      }
      if (cntEl) cntEl.textContent = `Card ${this.realIdx + 1} / ${this.realCards.length} • ${card.id}`;
      if (scoreEl) scoreEl.textContent = `Score: ${this.realRight} / ${this.realTotal}`;
      if (imgEl) imgEl.src = `${card.image}?v=10`;
      if (ratBox) ratBox.classList.add('hidden');

      if (choicesEl) {
        choicesEl.innerHTML = ['A', 'B', 'C', 'D'].map(letter => `
          <button id="real-vis-btn-${letter}" onclick="visualTrainer.pickRealCard('${letter}')" class="py-3.5 rounded-2xl bg-ink-950/90 hover:bg-indigo-600/25 border border-slate-700 hover:border-indigo-400 text-base font-black text-white transition-all shadow">
            ${letter}
          </button>
        `).join('');
      }
    },

    pickRealCard(letter) {
      if (this.realAnswered) return;
      const card = this.realCards[this.realIdx];
      if (!card) return;
      this.realAnswered = true;
      this.realTotal += 1;
      const ok = letter === card.answer;
      if (ok) this.realRight += 1;

      ['A', 'B', 'C', 'D'].forEach(l => {
        const btn = document.getElementById(`real-vis-btn-${l}`);
        if (!btn) return;
        if (l === card.answer) {
          btn.className = 'py-3.5 rounded-2xl bg-emerald-950/75 border-2 border-emerald-400 text-base font-black text-emerald-200 shadow';
        } else if (l === letter && !ok) {
          btn.className = 'py-3.5 rounded-2xl bg-rose-950/75 border-2 border-rose-400 text-base font-black text-rose-200 shadow';
        } else {
          btn.className = 'py-3.5 rounded-2xl bg-ink-950/40 border border-slate-800/50 text-base font-black text-slate-500 opacity-50';
        }
      });

      const scoreEl = document.getElementById('real-vis-score');
      const verdictEl = document.getElementById('real-vis-verdict');
      const ansEl = document.getElementById('real-vis-ans-text');
      const expEl = document.getElementById('real-vis-exp-text');
      const ratBox = document.getElementById('real-vis-rationale-box');

      if (scoreEl) scoreEl.textContent = `Score: ${this.realRight} / ${this.realTotal}`;
      if (verdictEl) {
        verdictEl.textContent = ok ? `✅ Correct! (${card.answer})` : `❌ Review Solution Below`;
        verdictEl.className = `text-xs font-extrabold ${ok ? 'text-emerald-400' : 'text-rose-400'}`;
      }
      if (ansEl) ansEl.textContent = `Choice ${card.answer}`;
      if (expEl) expEl.textContent = card.rationale || 'Follow the visual rotation, shading, and count sequence from left to right.';
      if (ratBox) ratBox.classList.remove('hidden');
      if (window.csApp) window.csApp.recordActivity();
    },

    prevRealCard() {
      if (!this.realCards.length) return;
      this.realIdx = (this.realIdx - 1 + this.realCards.length) % this.realCards.length;
      this.renderRealCard();
    },

    nextRealCard() {
      if (!this.realCards.length) return;
      this.realIdx = (this.realIdx + 1) % this.realCards.length;
      this.renderRealCard();
    },

    shuffleRealCards() {
      for (let i = this.realCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.realCards[i], this.realCards[j]] = [this.realCards[j], this.realCards[i]];
      }
      this.realIdx = 0;
      this.renderRealCard();
    }
  };
})();

// Project CS App — Civil Service Exam Professional Study Studio
const CS_STORAGE_KEY = 'project_cs_app_pro_v1';

const CONCEPT_GUIDES = [
  {
    id: 'number-series',
    badge: '🧮 Math & Logic',
    title: 'Number & Letter Series Mastery',
    pillar: 'numerical',
    subtopic: 'Number Series',
    intro: 'Number Series questions look scary at first, but 90% of Civil Service Exam series follow just 5 predictable patterns. Always test them in this exact order:',
    rules: [
      { name: '1. Constant Gap (Arithmetic)', desc: 'Subtract adjacent numbers. Example: 4, 9, 14, 19, __ → gap is +5 every step → Answer: 24.' },
      { name: '2. Growing Gap (2nd-Order Difference)', desc: 'The gap itself increases evenly. Example: 2, 5, 10, 17, 26, __ → gaps are +3, +5, +7, +9 → next gap is +11 → Answer: 37.' },
      { name: '3. Two Alternating Series (CSC Favorite!)', desc: 'When numbers jump UP and DOWN, split into Odd positions (1st, 3rd, 5th) and Even positions (2nd, 4th, 6th). Example: 5, 25, 7, 22, 9, 19 → Odd: 5, 7, 9 (+2); Even: 25, 22, 19 (-3).' },
      { name: '4. Multiply / Divide (Geometric)', desc: 'Numbers grow or shrink fast. Example: 3, 6, 12, 24, __ → ×2 each step → Answer: 48.' },
      { name: '5. Squares, Cubes & Fibonacci', desc: 'Memorize squares (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144) and check if each term is the sum of the previous two (1, 1, 2, 3, 5, 8, 13...).' }
    ],
    example: {
      q: 'Find the missing number: 5, 25, 7, ___, 9, 19',
      steps: [
        'Notice the numbers go UP then DOWN (5 → 25 → 7) — huge clue for an Alternating Series!',
        'Odd positions (1st, 3rd, 5th): 5, 7, 9 (+2 each time).',
        'Even positions (2nd, 4th, 6th): 25, ___, 19. From 25 to 19 in two equal steps is -3 each step.',
        '25 - 3 = 22 (and check: 22 - 3 = 19 ✓). Answer: 22!'
      ]
    }
  },
  {
    id: 'word-problems',
    badge: '🧮 Numerical',
    title: 'Age, Work, Rate & Ratio Word Problems',
    pillar: 'numerical',
    subtopic: 'Age Problems',
    intro: 'Don’t try to solve word problems in your head! Turn the story into a 3-line table or one of these 4 classic CSC formulas:',
    rules: [
      { name: '1. Age Problems (The 3-Column Table)', desc: 'Always set x = PRESENT age. "5 years ago" = x - 5. "In 8 years" = x + 8. Remember: everyone ages by the exact same number of years!' },
      { name: '2. Work / Pipe Problems', desc: 'Formula: (1 / Time A) + (1 / Time B) = (1 / Time Together). Shortcut for 2 workers: (A × B) ÷ (A + B).' },
      { name: '3. Distance, Speed & Time', desc: 'D = R × T. Moving TOWARD each other → ADD speeds. Moving SAME direction → SUBTRACT speeds. Always match hours vs minutes!' },
      { name: '4. Ratio & Proportion', desc: 'If ratio is 3:5 and total is 80: add parts (3 + 5 = 8 parts) → 1 part = 80 ÷ 8 = 10 → shares are 30 and 50.' }
    ],
    example: {
      q: 'Ana can finish a report in 6 hours. Ben can finish the same report in 3 hours. How long will it take if they work together?',
      steps: [
        'Use the 2-worker shortcut: (A × B) ÷ (A + B).',
        'Multiply: 6 × 3 = 18.',
        'Add: 6 + 3 = 9.',
        'Divide: 18 ÷ 9 = 2 hours! (Always check: together must be FASTER than the fastest person alone ✓).'
      ]
    }
  },
  {
    id: 'mental-math',
    badge: '🧮 No-Calculator Tricks',
    title: 'Fractions, Percents & PEMDAS Without a Calculator',
    pillar: 'numerical',
    subtopic: 'Fractions, Decimals & Percents',
    intro: 'The Civil Service Exam does NOT allow calculators. These 4 mental-math shortcuts will save you huge time and stop silly mistakes:',
    rules: [
      { name: '1. The 10% / 5% / 1% Anchor Trick', desc: 'To find 15% of 240: 10% = 24, 5% = half of 24 = 12 → 24 + 12 = 36! Never do long decimal multiplication when you can split by 10%.' },
      { name: '2. English-to-Math Translation', desc: '"of" = × (multiply), "is / was" = = (equals), "what number" = x, "percent" = ÷ 100.' },
      { name: '3. How to Convert ANY Decimal → Fraction (3 Easy Steps)', desc: '• Step 1 (Count Decimal Places): 1 digit → /10, 2 digits → /100, 3 digits → /1000. Example: 0.125 has 3 digits → 125/1000.\n• Step 2 (Simplify by 5 or 2): 125/1000 ÷ 5 = 25/200 ÷ 5 = 5/40 ÷ 5 = 1/8!\n• Step 3 (Percent → Decimal → Fraction): Move decimal 2 places LEFT first: 12.5% → 0.125 → 125/1000 = 1/8.\n• Must-Know Table: 0.5 = 1/2 • 0.25 = 1/4 • 0.75 = 3/4 • 0.2 = 1/5 • 0.125 = 1/8 • 0.375 = 3/8 • 0.625 = 5/8.' },
      { name: '4. PEMDAS Trap Warning', desc: 'Multiply & Divide have EQUAL priority — go strictly LEFT to RIGHT! Example: 12 ÷ 3 × 2 = 4 × 2 = 8 (NOT 12 ÷ 6 = 2!).' }
    ],
    example: {
      q: 'A ₱1,200 jacket is on sale at 25% off. What is the sale price?',
      steps: [
        '25% is simply 1/4 (divide by 4).',
        'Discount = 1,200 ÷ 4 = ₱300.',
        'Sale Price = 1,200 - 300 = ₱900 (or directly: 75% = 3/4 of 1,200 = 3 × 300 = ₱900).'
      ]
    }
  },
  {
    id: 'word-analogy',
    badge: '🧠 Analytical',
    title: 'Word Analogy — The Bridge Sentence Trick',
    pillar: 'analytical',
    subtopic: 'Word Analogy',
    intro: 'Never guess analogies by "vibe." Make ONE clear, specific sentence connecting the first pair, then test each choice with that exact sentence:',
    rules: [
      { name: '1. Build a Tight Bridge Sentence', desc: 'For DOCTOR : STETHOSCOPE → "A DOCTOR uses a STETHOSCOPE as a primary tool." Keep the order identical (left to right)!' },
      { name: '2. Top 6 CSE Analogy Relationships', desc: '• Synonym / Antonym (Happy : Joyful)\n• Part to Whole (Petal : Flower)\n• Cause & Effect (Virus : Illness)\n• Worker & Tool / Workplace (Chef : Kitchen)\n• Degree / Intensity (Warm : Boiling)\n• Category / Type (Mango : Fruit)' },
      { name: '3. Watch Out for Reversed Order!', desc: 'If the prompt is TOOL : WORKER (Hammer : Carpenter), reject WORKER : TOOL (Brush : Painter) — order must match!' }
    ],
    example: {
      q: 'SCALPEL : SURGEON :: _____ : _____',
      steps: [
        'Bridge sentence: "A SCALPEL is a precision cutting tool used by a SURGEON." (Order: TOOL → WORKER).',
        'Check choices: (A) Teacher : Chalk [wrong order], (B) Chisel : Sculptor ["A CHISEL is a cutting tool used by a SCULPTOR" ✓].',
        'Answer: Chisel : Sculptor!'
      ]
    }
  },
  {
    id: 'syllogisms',
    badge: '🧠 Logic',
    title: 'Syllogisms & Logical Deduction (Venn Method)',
    pillar: 'analytical',
    subtopic: 'Logical Deduction & Syllogisms',
    intro: 'In CSC Logic, forget real-world common sense — judge ONLY whether the conclusion MUST be 100% true based on the given statements:',
    rules: [
      { name: '1. "All A are B" (Circle A inside Circle B)', desc: 'Every A is a B, BUT it does NOT mean "All B are A"! Example: All dogs are animals ≠ All animals are dogs.' },
      { name: '2. "Some A are B" (Overlapping Circles)', desc: '"Some" means AT LEAST ONE. It does NOT automatically mean "Some A are NOT B"!' },
      { name: '3. "No A are B" (Two Separate Circles)', desc: 'Zero overlap. This one IS reversible: "No A are B" always means "No B are A".' },
      { name: '4. The Contrapositive Rule (If P → Q)', desc: 'If "If it rains, the ground is wet" is TRUE, then "If the ground is NOT wet, it did NOT rain" is ALSO 100% TRUE. (Flip + Negate both!)' }
    ],
    example: {
      q: 'Statements: All engineers are problem-solvers. Some athletes are engineers. Conclusion: Some athletes are problem-solvers.',
      steps: [
        'Draw Circle E (Engineers) completely inside Circle P (Problem-solvers).',
        'Circle A (Athletes) overlaps Circle E.',
        'Because the overlapping part is inside E, and ALL of E is inside P, that overlapping part MUST also be inside P!',
        'Therefore, "Some athletes are problem-solvers" is 100% VALID ✓.'
      ]
    }
  },
  {
    id: 'assumptions-ds',
    badge: '🧠 Analytical',
    title: 'Assumptions, Conclusions & Data Sufficiency',
    pillar: 'analytical',
    subtopic: 'Assumptions & Conclusions',
    intro: 'These are the highest-value Professional CSE questions. Master the strict CSC rules below and they become easy points:',
    rules: [
      { name: '1. Assumptions = Unstated Bridge', desc: 'An assumption is something the author MUST believe for their argument to make sense. Negation Test: If you make the assumption FALSE and the argument collapses, it’s the right assumption!' },
      { name: '2. Beware Extreme Words', desc: 'In Conclusions/Inferences, eliminate choices with "always", "never", "only", "all", or "must" unless the passage explicitly used them.' },
      { name: '3. Data Sufficiency (Test 1 Alone, Then 2 Alone!)', desc: '• Step 1: Can Statement 1 ALONE solve it? (Forget Statement 2 exists!)\n• Step 2: Can Statement 2 ALONE solve it? (Forget Statement 1 exists!)\n• Step 3: Only combine (1 + 2) if NEITHER works alone. Remember: you don’t need the final number — just know IF a unique answer can be found!' }
    ],
    example: {
      q: 'Data Sufficiency: What is the value of x? (1) 2x + 4 = 14. (2) x² = 25.',
      steps: [
        'Test (1) ALONE: 2x = 10 → x = 5 (one unique value → SUFFICIENT ✓).',
        'Test (2) ALONE: x² = 25 → x could be +5 OR -5 (two possible values → NOT sufficient ✗).',
        'Answer: Statement (1) ALONE is sufficient, but Statement (2) alone is not!'
      ]
    }
  },
  {
    id: 'visual-abstract',
    badge: '👁️ Visual & Abstract',
    title: '3-Second CSE Visual & Abstract Checklist',
    pillar: 'visual',
    subtopic: 'Visual & Abstract Reasoning',
    intro: 'Abstract Reasoning looks tricky until you stop staring at the whole picture and check ONE element at a time using this 5-point checklist:',
    rules: [
      { name: '1. Count (Sides, Dots, Lines)', desc: 'Count polygon sides (3→4→5→6) or dots (1→3→5→7). This solves ~30% of CSC visual items in 3 seconds!' },
      { name: '2. Rotation (45° / 90° CW or CCW)', desc: 'Pick ONE pointer/corner and track how many degrees it turns clockwise or counter-clockwise each box.' },
      { name: '3. Position / Movement', desc: 'In 2×2 or 3×3 grids, trace the path of a shaded cell or dot — usually +1 or +2 steps along the border.' },
      { name: '4. Shading & Fill Alternation', desc: 'Check Solid → Hollow → Solid, or color inversion (black ↔ white) between frames.' },
      { name: '5. Dual-Rule & 3×3 Matrix Strategy', desc: 'If two things move at once, track ONLY Element #1 first to eliminate 2 wrong choices immediately, then check Element #2!' }
    ],
    example: {
      q: 'An arrow rotates 90° clockwise each box while a green dot jumps 1 corner counter-clockwise. How do you solve it fast?',
      steps: [
        'Ignore the green dot first! Predict ONLY the arrow direction → this immediately eliminates 2 choices.',
        'Now ignore the arrow and trace ONLY the green dot counter-clockwise → picks the 1 exact answer with zero confusion!'
      ]
    }
  }
];

const STUDY_ROADMAP = [
  { id: 'w1_1', week: 'Week 1', title: 'Number Series & Patterns', desc: 'Learn the 5 series tricks + drill 25 items', action: () => csApp.openGuideThenPractice('number-series') },
  { id: 'w1_2', week: 'Week 1', title: 'No-Calc Fractions & Percents', desc: 'Master 10%/5% mental math + 25 items', action: () => csApp.openGuideThenPractice('mental-math') },
  { id: 'w2_1', week: 'Week 2', title: 'Age, Work & Rate Problems', desc: 'Table & formula methods + 25 items', action: () => csApp.openGuideThenPractice('word-problems') },
  { id: 'w2_2', week: 'Week 2', title: 'Word Analogy Bridge Method', desc: 'Master the 6 analogy patterns + 25 items', action: () => csApp.openGuideThenPractice('word-analogy') },
  { id: 'w3_1', week: 'Week 3', title: 'Syllogisms & Deduction', desc: 'Venn diagrams & contrapositive + 25 items', action: () => csApp.openGuideThenPractice('syllogisms') },
  { id: 'w3_2', week: 'Week 3', title: 'Assumptions & Data Sufficiency', desc: 'Negation test & DS rules + 25 items', action: () => csApp.openGuideThenPractice('assumptions-ds') },
  { id: 'w4_1', week: 'Week 4', title: 'Verbal & PH Constitution', desc: 'Grammar, Reading Comp & RA 6713', action: () => csApp.startPillarPractice('verbal') },
  { id: 'w4_2', week: 'Week 4', title: 'Full 80% Mock Exam Run', desc: 'Take a timed CSE Professional Mock', action: () => csApp.showView('mock') }
];

class ProjectCSApp {
  constructor() {
    this.db = null;
    this.itemsById = {};
    this.state = this.loadState();

    // Study state
    this.studyPillar = 'numerical';
    this.studySubtopic = 'ALL';
    this.studySetIdx = 0;
    this.studyFullFiltered = [];
    this.studyDeck = [];
    this.studyCardIdx = 0;
    this.studyAnswered = false;
    this.activeGuideId = CONCEPT_GUIDES[0].id;

    // Cloud sync state
    this.cloudProfile = this.loadCloudProfile();
    this._cloudSaveTimer = null;

    // Mock state
    this.mockItems = [];
    this.mockAnswers = {};
    this.mockFlags = {};
    this.mockIdx = 0;
    this.mockTimerSec = 0;
    this.mockInterval = null;
    this.mockTitle = '';
  }

  loadCloudProfile() {
    try {
      const raw = localStorage.getItem('project_cs_cloud_profile');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  loadState() {
    const def = {
      cards: {},       // itemId -> { status: 'weak'|'learning'|'mastered', attempts: n, correct: n }
      bookmarks: {},   // itemId -> true
      roadmapDone: {}, // id -> true
      streak: 0,
      lastStudyDate: '',
      todayCount: 0,
      todayDate: ''
    };
    try {
      const raw = localStorage.getItem(CS_STORAGE_KEY);
      if (!raw) return def;
      return { ...def, ...JSON.parse(raw) };
    } catch (e) {
      return def;
    }
  }

  saveState() {
    try { localStorage.setItem(CS_STORAGE_KEY, JSON.stringify(this.state)); } catch (e) {}
    this.scheduleCloudSave();
  }

  scheduleCloudSave() {
    if (!this.cloudProfile || !window.csCloud) return;
    clearTimeout(this._cloudSaveTimer);
    this._cloudSaveTimer = setTimeout(() => {
      window.csCloud.saveProgress(this.cloudProfile.usernameKey, this.state);
    }, 1500);
  }

  recordActivity() {
    const today = new Date().toISOString().slice(0, 10);
    if (this.state.todayDate !== today) {
      this.state.todayDate = today;
      this.state.todayCount = 0;
    }
    this.state.todayCount += 1;
    if (this.state.lastStudyDate !== today) {
      const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      this.state.streak = (this.state.lastStudyDate === yest) ? (this.state.streak + 1) : 1;
      this.state.lastStudyDate = today;
    }
    this.saveState();
    this.updateHeaderStats();
  }

  async init() {
    try {
      const res = await fetch('./cs_database.json?v=4');
      this.db = await res.json();
      for (const it of this.db.items) {
        this.itemsById[it.id] = it;
      }
      this.updateHeaderStats();
      this.updateCloudHeaderUI();
      this.renderDashboard();
      this.renderGuides();
      this.renderMockLobby();
      this.setStudyPillar('numerical', false);
      this.renderVault();
      if (window.visualTrainer) window.visualTrainer.init();
      document.getElementById('loading-overlay').classList.add('hidden');
      if (!this.cloudProfile) {
        this.openCloudModal(true);
      }
    } catch (err) {
      document.getElementById('loading-overlay').innerHTML = `
        <div class="text-rose-400 font-bold text-sm">Could not load cs_database.json</div>
        <div class="text-xs text-slate-400">Open this app via a local web server or GitHub Pages.</div>
      `;
    }
  }

  showView(view) {
    ['dashboard', 'guides', 'study', 'visual', 'mock', 'vault'].forEach(v => {
      document.getElementById(`view-${v}`)?.classList.add('hidden');
      const btn = document.getElementById(`nav-${v}`);
      if (btn) {
        btn.className = 'nav-btn px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-ink-800 transition-all';
      }
    });
    document.getElementById(`view-${view}`)?.classList.remove('hidden');
    const activeBtn = document.getElementById(`nav-${view}`);
    if (activeBtn) {
      activeBtn.className = 'nav-btn px-3.5 py-2 rounded-xl text-xs font-bold nav-active transition-all';
    }
    if (view === 'dashboard') this.renderDashboard();
    if (view === 'vault') this.renderVault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateHeaderStats() {
    const today = new Date().toISOString().slice(0, 10);
    const todayCnt = this.state.todayDate === today ? (this.state.todayCount || 0) : 0;
    const sEl = document.getElementById('hdr-streak');
    const tEl = document.getElementById('hdr-today');
    if (sEl) sEl.textContent = this.state.streak || 0;
    if (tEl) tEl.textContent = todayCnt;
  }

  // ==================== DASHBOARD ====================
  renderDashboard() {
    if (!this.db) return;
    const items = this.db.items;
    let totalMastered = 0, weakCount = 0, totalAttempts = 0, totalCorrect = 0;
    const byPillar = { numerical: [0, 0], analytical: [0, 0], verbal: [0, 0], geninfo: [0, 0] };

    for (const it of items) {
      if (byPillar[it.p]) byPillar[it.p][1] += 1;
      const st = this.state.cards[it.id];
      if (st) {
        totalAttempts += st.attempts || 0;
        totalCorrect += st.correct || 0;
        if (st.status === 'mastered') {
          totalMastered += 1;
          if (byPillar[it.p]) byPillar[it.p][0] += 1;
        }
        if (st.status === 'weak') weakCount += 1;
      }
    }

    const overallPct = items.length ? (totalMastered / items.length) * 100 : 0;
    document.getElementById('dash-mastered-pct').textContent = `${overallPct.toFixed(1)}%`;
    document.getElementById('dash-mastered-bar').style.width = `${overallPct}%`;
    document.getElementById('dash-stat-mastered').textContent = totalMastered.toLocaleString();
    document.getElementById('dash-stat-acc').textContent = totalAttempts > 0 ? `${Math.round((totalCorrect / totalAttempts) * 100)}%` : '—';
    document.getElementById('dash-stat-saved').textContent = Object.keys(this.state.bookmarks).length;
    document.getElementById('dash-weak-count').textContent = weakCount;

    const map = [
      ['numerical', 'num'], ['analytical', 'ana'], ['verbal', 'ver'], ['geninfo', 'gen']
    ];
    for (const [k, short] of map) {
      const [m, tot] = byPillar[k];
      const pct = tot ? (m / tot) * 100 : 0;
      document.getElementById(`p-${short}-count`).textContent = `${tot.toLocaleString()} items`;
      document.getElementById(`p-${short}-pct`).textContent = `${pct.toFixed(0)}%`;
      document.getElementById(`p-${short}-bar`).style.width = `${pct}%`;
    }

    // Roadmap
    const doneCnt = STUDY_ROADMAP.filter(r => this.state.roadmapDone[r.id]).length;
    document.getElementById('roadmap-progress-txt').textContent = `${doneCnt} / ${STUDY_ROADMAP.length} milestones done`;
    document.getElementById('roadmap-grid').innerHTML = STUDY_ROADMAP.map((r, idx) => {
      const done = !!this.state.roadmapDone[r.id];
      return `
        <div class="rounded-xl bg-ink-950/80 border ${done ? 'border-emerald-500/45' : 'border-slate-800'} p-3.5 flex flex-col justify-between gap-2.5">
          <div class="space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-300">${r.week}</span>
              <button onclick="csApp.toggleRoadmap('${r.id}')" class="text-[11px] font-bold ${done ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}">${done ? '✅ Done' : '○ Mark Done'}</button>
            </div>
            <div class="text-xs font-extrabold text-white">${r.title}</div>
            <div class="text-[11px] text-slate-400">${r.desc}</div>
          </div>
          <button onclick="csApp.runRoadmapStep(${idx})" class="w-full py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-[11px] font-bold transition-all">
            Start Step →
          </button>
        </div>
      `;
    }).join('');
  }

  toggleRoadmap(id) {
    if (this.state.roadmapDone[id]) delete this.state.roadmapDone[id];
    else this.state.roadmapDone[id] = true;
    this.saveState();
    this.renderDashboard();
  }

  runRoadmapStep(idx) {
    STUDY_ROADMAP[idx]?.action();
  }

  openGuideThenPractice(guideId) {
    this.activeGuideId = guideId;
    this.showView('guides');
    this.renderGuides();
  }

  // ==================== CONCEPT GUIDES ====================
  renderGuides() {
    const tabsEl = document.getElementById('guide-tabs');
    const contentEl = document.getElementById('guide-content');
    if (!tabsEl || !contentEl) return;

    tabsEl.innerHTML = CONCEPT_GUIDES.map(g => `
      <button onclick="csApp.selectGuide('${g.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${g.id === this.activeGuideId ? 'bg-indigo-600 text-white shadow' : 'bg-ink-900 border border-slate-800 text-slate-300 hover:text-white'}">
        ${g.badge} • ${g.title}
      </button>
    `).join('');

    const g = CONCEPT_GUIDES.find(x => x.id === this.activeGuideId) || CONCEPT_GUIDES[0];
    contentEl.innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div class="space-y-1">
          <span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-[11px] font-bold text-indigo-200">${g.badge}</span>
          <h2 class="text-lg sm:text-xl font-extrabold text-white">${g.title}</h2>
          <p class="text-xs sm:text-sm text-slate-300 max-w-3xl">${g.intro}</p>
        </div>
        <button onclick="csApp.practiceFromGuide('${g.pillar}', '${g.subtopic}')" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-ink-950 font-extrabold text-xs shadow-lg shrink-0">
          🧠 Practice "${g.subtopic}" Now →
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${g.rules.map(r => `
          <div class="rounded-xl bg-ink-950/80 border border-slate-800 p-4 space-y-1.5">
            <div class="text-xs font-extrabold text-indigo-300">${r.name}</div>
            <div class="text-xs text-slate-200 leading-relaxed whitespace-pre-line">${r.desc}</div>
          </div>
        `).join('')}
      </div>

      <div class="rounded-2xl bg-emerald-950/25 border border-emerald-500/35 p-4 sm:p-5 space-y-2.5">
        <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-300">✨ Worked Step-by-Step Example</div>
        <div class="text-sm font-bold text-white">${g.example.q}</div>
        <ol class="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-200">
          ${g.example.steps.map(s => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    `;
  }

  selectGuide(id) {
    this.activeGuideId = id;
    this.renderGuides();
  }

  practiceFromGuide(pillar, subtopic) {
    if (pillar === 'visual') {
      this.showView('visual');
      return;
    }
    this.showView('study');
    this.setStudyPillar(pillar, false);
    const sel = document.getElementById('study-subtopic-select');
    if (sel) {
      const opt = Array.from(sel.options).find(o => o.value === subtopic);
      if (opt) sel.value = subtopic;
    }
    this.onSubtopicChange();
  }

  // ==================== GUIDED PRACTICE STUDIO ====================
  startPillarPractice(pillar) {
    this.showView('study');
    this.setStudyPillar(pillar, true);
  }

  startWeakSpotsPractice() {
    this.showView('study');
    this.setStudyPillar('weak', true);
  }

  setStudyPillar(pillar, renderNow = true) {
    this.studyPillar = pillar;
    this.studySubtopic = 'ALL';
    this.studySetIdx = 0;

    document.querySelectorAll('.sp-btn').forEach(b => {
      const active = b.dataset.sp === pillar;
      b.className = active
        ? 'sp-btn px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow'
        : 'sp-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-ink-850 text-slate-300 hover:text-white border border-slate-700/70';
    });

    // Populate subtopics for this pillar
    const baseItems = this.getItemsForPillar(pillar);
    const subCounts = {};
    for (const it of baseItems) subCounts[it.s] = (subCounts[it.s] || 0) + 1;
    const subSel = document.getElementById('study-subtopic-select');
    if (subSel) {
      const sorted = Object.entries(subCounts).sort((a, b) => b[1] - a[1]);
      subSel.innerHTML = `<option value="ALL">All Subtopics (${baseItems.length})</option>` +
        sorted.map(([s, c]) => `<option value="${this.esc(s)}">${this.esc(s)} (${c})</option>`).join('');
    }
    if (renderNow) this.onSubtopicChange();
  }

  getItemsForPillar(pillar) {
    if (!this.db) return [];
    if (pillar === 'weak') {
      return this.db.items.filter(it => this.state.cards[it.id]?.status === 'weak');
    }
    if (pillar === 'saved') {
      return this.db.items.filter(it => this.state.bookmarks[it.id]);
    }
    return this.db.items.filter(it => it.p === pillar);
  }

  onSubtopicChange() {
    const sub = document.getElementById('study-subtopic-select')?.value || 'ALL';
    const expOnly = !!document.getElementById('study-exp-only')?.checked;
    this.studySubtopic = sub;

    let list = this.getItemsForPillar(this.studyPillar);
    if (sub !== 'ALL') list = list.filter(it => it.s === sub);
    if (expOnly) list = list.filter(it => it.e && it.e.length > 5);

    this.studyFullFiltered = list;
    const setSize = 25;
    const numSets = Math.max(1, Math.ceil(list.length / setSize));
    const setSel = document.getElementById('study-set-select');
    if (setSel) {
      let opts = '';
      for (let i = 0; i < numSets; i++) {
        const a = i * setSize + 1;
        const b = Math.min((i + 1) * setSize, list.length);
        opts += `<option value="${i}">Set ${i + 1} (${list.length ? `${a}–${b}` : '0'})</option>`;
      }
      setSel.innerHTML = opts;
    }
    this.studySetIdx = 0;
    this.loadStudySet(0);
  }

  onSetChange() {
    const idx = parseInt(document.getElementById('study-set-select')?.value || '0', 10);
    this.loadStudySet(idx);
  }

  loadStudySet(setIdx) {
    this.studySetIdx = setIdx;
    const start = setIdx * 25;
    this.studyDeck = this.studyFullFiltered.slice(start, start + 25);
    this.studyCardIdx = 0;
    this.renderStudyCard();
  }

  shuffleCurrentSet() {
    for (let i = this.studyDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.studyDeck[i], this.studyDeck[j]] = [this.studyDeck[j], this.studyDeck[i]];
    }
    this.studyCardIdx = 0;
    this.renderStudyCard();
  }

  renderStudyCard() {
    const qText = document.getElementById('q-text');
    const choicesBox = document.getElementById('q-choices');
    const solBox = document.getElementById('q-solution-box');
    const hintBox = document.getElementById('q-hint-box');
    const insBox = document.getElementById('q-instructions');
    const psgBox = document.getElementById('q-passage');

    solBox.classList.add('hidden');
    hintBox.classList.add('hidden');
    this.studyAnswered = false;

    if (!this.studyDeck || this.studyDeck.length === 0) {
      document.getElementById('q-subtopic-badge').textContent = this.studyPillar === 'weak' ? 'Weak Spots' : 'Empty Set';
      document.getElementById('q-counter').textContent = '0 / 0';
      insBox.classList.add('hidden');
      psgBox.classList.add('hidden');
      qText.textContent = this.studyPillar === 'weak'
        ? '🎉 Zero Weak Spots right now! Keep drilling Numerical or Analytical — any question you miss will appear here automatically.'
        : 'No questions match this filter. Try unchecking "With Solution Only" or picking another topic.';
      choicesBox.innerHTML = '';
      document.getElementById('study-minimap').innerHTML = '';
      return;
    }

    const card = this.studyDeck[this.studyCardIdx];
    document.getElementById('q-subtopic-badge').textContent = card.s;
    document.getElementById('q-counter').textContent = `Card ${this.studyCardIdx + 1} / ${this.studyDeck.length}`;
    document.getElementById('q-id-tag').textContent = `#${card.id}`;

    if (card.ins) {
      insBox.textContent = card.ins;
      insBox.classList.remove('hidden');
    } else insBox.classList.add('hidden');

    if (card.psg) {
      psgBox.textContent = card.psg;
      psgBox.classList.remove('hidden');
    } else psgBox.classList.add('hidden');

    qText.textContent = card.q;
    document.getElementById('q-hint-text').textContent = card.h || 'Break the problem into smaller steps and eliminate impossible choices first.';

    const bmBtn = document.getElementById('btn-bookmark');
    const isSaved = !!this.state.bookmarks[card.id];
    bmBtn.textContent = isSaved ? '🔖 Saved' : '🔖 Save';
    bmBtn.className = isSaved
      ? 'px-2.5 py-1 rounded-lg bg-amber-500/25 border border-amber-400/50 text-amber-200 text-[11px] font-bold'
      : 'px-2.5 py-1 rounded-lg bg-ink-850 hover:bg-ink-800 border border-slate-700 text-slate-300 text-[11px] font-bold';

    const letters = ['A', 'B', 'C', 'D', 'E'];
    choicesBox.innerHTML = card.c.map((ch, idx) => `
      <button id="choice-btn-${idx}" onclick="csApp.selectChoice(${idx})" class="w-full p-3.5 rounded-xl bg-ink-950/90 hover:bg-ink-850 border border-slate-800 hover:border-indigo-400/60 text-left transition-all flex items-start gap-3">
        <span class="w-6 h-6 rounded-lg bg-ink-800 text-indigo-300 font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">${letters[idx] || idx + 1}</span>
        <span class="text-xs sm:text-sm font-medium text-slate-100 leading-snug">${this.esc(ch)}</span>
      </button>
    `).join('');

    this.renderMinimap();
  }

  toggleHint() {
    document.getElementById('q-hint-box')?.classList.toggle('hidden');
  }

  toggleBookmark() {
    const card = this.studyDeck[this.studyCardIdx];
    if (!card) return;
    if (this.state.bookmarks[card.id]) delete this.state.bookmarks[card.id];
    else this.state.bookmarks[card.id] = true;
    this.saveState();
    this.renderStudyCard();
  }

  selectChoice(idx) {
    if (this.studyAnswered) return;
    const card = this.studyDeck[this.studyCardIdx];
    if (!card) return;
    this.studyAnswered = true;

    const chosen = card.c[idx];
    const isCorrect = chosen === card.a;

    // Style all choices
    card.c.forEach((ch, i) => {
      const btn = document.getElementById(`choice-btn-${i}`);
      if (!btn) return;
      if (ch === card.a) {
        btn.className = 'w-full p-3.5 rounded-xl bg-emerald-950/60 border-2 border-emerald-400 text-left flex items-start gap-3';
      } else if (i === idx && !isCorrect) {
        btn.className = 'w-full p-3.5 rounded-xl bg-rose-950/60 border-2 border-rose-400 text-left flex items-start gap-3';
      } else {
        btn.className = 'w-full p-3.5 rounded-xl bg-ink-950/50 border border-slate-800/60 opacity-60 text-left flex items-start gap-3';
      }
    });

    // Save attempt stats (auto-mark weak if missed!)
    const prev = this.state.cards[card.id] || { status: 'learning', attempts: 0, correct: 0 };
    prev.attempts += 1;
    if (isCorrect) prev.correct += 1;
    else prev.status = 'weak';
    this.state.cards[card.id] = prev;
    this.recordActivity();

    // Show Verified Answer & Rationale Box (with KaTeX textbook math formatting)
    const solBox = document.getElementById('q-solution-box');
    const verdict = document.getElementById('q-verdict-badge');
    verdict.textContent = isCorrect ? '✅ Correct!' : '❌ Review Solution Below';
    verdict.className = `text-xs font-extrabold ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`;
    document.getElementById('q-correct-ans').innerHTML = this.formatMathLine(card.a, true);
    document.getElementById('q-explanation-text').innerHTML = this.formatRationaleHtml(card);
    solBox.classList.remove('hidden');
    this.renderMinimap();
  }

  rateCurrentCard(status) {
    const card = this.studyDeck[this.studyCardIdx];
    if (!card) return;
    const prev = this.state.cards[card.id] || { status, attempts: 1, correct: status === 'mastered' ? 1 : 0 };
    prev.status = status;
    this.state.cards[card.id] = prev;
    this.saveState();
    this.nextCard();
  }

  prevCard() {
    if (!this.studyDeck.length) return;
    this.studyCardIdx = (this.studyCardIdx - 1 + this.studyDeck.length) % this.studyDeck.length;
    this.renderStudyCard();
  }

  nextCard() {
    if (!this.studyDeck.length) return;
    this.studyCardIdx = (this.studyCardIdx + 1) % this.studyDeck.length;
    this.renderStudyCard();
  }

  renderMinimap() {
    const box = document.getElementById('study-minimap');
    if (!box) return;
    box.innerHTML = this.studyDeck.map((c, i) => {
      const st = this.state.cards[c.id]?.status;
      let cls = 'bg-ink-950 border-slate-800 text-slate-400';
      if (st === 'mastered') cls = 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200';
      else if (st === 'weak') cls = 'bg-rose-500/25 border-rose-400/50 text-rose-200';
      else if (st === 'learning') cls = 'bg-amber-500/20 border-amber-400/40 text-amber-200';
      const ring = i === this.studyCardIdx ? 'ring-2 ring-indigo-400 text-white font-extrabold' : '';
      return `<button onclick="csApp.jumpToCard(${i})" class="h-8 rounded-lg border text-[11px] font-mono transition-all ${cls} ${ring}">${i + 1}</button>`;
    }).join('');
  }

  jumpToCard(idx) {
    this.studyCardIdx = idx;
    this.renderStudyCard();
  }

  insertSymbol(sym) {
    const ta = document.getElementById('study-scratchpad');
    if (!ta) return;
    const start = ta.selectionStart || ta.value.length;
    const end = ta.selectionEnd || ta.value.length;
    ta.value = ta.value.slice(0, start) + sym + ta.value.slice(end);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = start + sym.length;
  }

  clearScratchpad() {
    const ta = document.getElementById('study-scratchpad');
    if (ta) ta.value = '';
  }

  // ==================== MOCK EXAM SIMULATOR ====================
  renderMockLobby() {
    const grid = document.getElementById('mock-sets-grid');
    if (!grid || !this.db) return;
    grid.innerHTML = this.db.mocks.map(m => {
      const mins = Math.max(45, Math.round(m.ids.length * 1.1));
      return `
        <div class="rounded-xl bg-ink-950/85 border border-slate-800 hover:border-indigo-400/50 p-4 flex flex-col justify-between gap-3 transition-all">
          <div>
            <div class="text-xs font-extrabold text-white">${this.esc(m.name)}</div>
            <div class="text-[11px] font-mono text-indigo-300 mt-0.5">${m.ids.length} Items • ${mins} mins</div>
          </div>
          <button onclick="csApp.startSavedMock('${m.id}')" class="w-full py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-600 text-indigo-200 hover:text-white text-xs font-bold transition-all">
            Start Timed Mock →
          </button>
        </div>
      `;
    }).join('');
  }

  startSavedMock(mockId) {
    const m = this.db.mocks.find(x => x.id === mockId);
    if (!m) return;
    const items = m.ids.map(id => this.itemsById[id]).filter(Boolean);
    const mins = Math.max(45, Math.round(items.length * 1.1));
    this.beginMock(m.name, items, mins);
  }

  startCustomMock(mode, count, mins) {
    let pool = [];
    if (mode === 'math_logic') {
      const num = this.shuffleCopy(this.db.items.filter(i => i.p === 'numerical')).slice(0, Math.ceil(count / 2));
      const ana = this.shuffleCopy(this.db.items.filter(i => i.p === 'analytical')).slice(0, Math.floor(count / 2));
      pool = this.shuffleCopy([...num, ...ana]);
      this.beginMock('Math & Logic Focus Mock', pool, mins);
    } else {
      const num = this.shuffleCopy(this.db.items.filter(i => i.p === 'numerical')).slice(0, 9);
      const ana = this.shuffleCopy(this.db.items.filter(i => i.p === 'analytical')).slice(0, 9);
      const ver = this.shuffleCopy(this.db.items.filter(i => i.p === 'verbal')).slice(0, 8);
      const gen = this.shuffleCopy(this.db.items.filter(i => i.p === 'geninfo')).slice(0, 4);
      pool = this.shuffleCopy([...num, ...ana, ...ver, ...gen]);
      this.beginMock('Quick 30-Item CSE Mini-Mock', pool, mins);
    }
  }

  beginMock(title, items, mins) {
    this.mockTitle = title;
    this.mockItems = items;
    this.mockAnswers = {};
    this.mockFlags = {};
    this.mockIdx = 0;
    this.mockTimerSec = mins * 60;

    document.getElementById('mock-lobby').classList.add('hidden');
    document.getElementById('mock-results').classList.add('hidden');
    document.getElementById('mock-active').classList.remove('hidden');
    document.getElementById('mock-active-title').textContent = title;

    if (this.mockInterval) clearInterval(this.mockInterval);
    this.updateMockTimerDisplay();
    this.mockInterval = setInterval(() => {
      this.mockTimerSec -= 1;
      this.updateMockTimerDisplay();
      if (this.mockTimerSec <= 0) {
        clearInterval(this.mockInterval);
        this.submitMockExam(true);
      }
    }, 1000);
    this.renderMockQuestion();
  }

  updateMockTimerDisplay() {
    const h = Math.floor(this.mockTimerSec / 3600);
    const m = Math.floor((this.mockTimerSec % 3600) / 60);
    const s = Math.max(0, this.mockTimerSec % 60);
    const str = h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    document.getElementById('mock-timer').textContent = str;
  }

  renderMockQuestion() {
    const item = this.mockItems[this.mockIdx];
    if (!item) return;
    const ansCount = Object.keys(this.mockAnswers).length;
    document.getElementById('mock-active-progress').textContent = `Answered ${ansCount} / ${this.mockItems.length}`;
    document.getElementById('mock-q-meta').textContent = `Question ${this.mockIdx + 1} of ${this.mockItems.length} • ${item.s}`;

    const psg = document.getElementById('mock-q-passage');
    if (item.psg) { psg.textContent = item.psg; psg.classList.remove('hidden'); }
    else psg.classList.add('hidden');

    document.getElementById('mock-q-text').textContent = item.q;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const selected = this.mockAnswers[item.id];
    document.getElementById('mock-q-choices').innerHTML = item.c.map((ch, idx) => {
      const isSel = selected === ch;
      return `
        <button onclick="csApp.answerMock(${idx})" class="w-full p-3 rounded-xl text-left flex items-start gap-3 transition-all ${isSel ? 'bg-indigo-600/35 border-2 border-indigo-400 text-white' : 'bg-ink-950/90 hover:bg-ink-850 border border-slate-800 text-slate-200'}">
          <span class="w-6 h-6 rounded-md bg-ink-800 text-indigo-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">${letters[idx] || idx + 1}</span>
          <span class="text-xs sm:text-sm">${this.esc(ch)}</span>
        </button>
      `;
    }).join('');

    const navGrid = document.getElementById('mock-nav-grid');
    navGrid.innerHTML = this.mockItems.map((it, i) => {
      const answered = !!this.mockAnswers[it.id];
      const flagged = !!this.mockFlags[it.id];
      let cls = 'bg-ink-950 border-slate-800 text-slate-400';
      if (flagged) cls = 'bg-amber-500/25 border-amber-400 text-amber-200';
      else if (answered) cls = 'bg-indigo-500/30 border-indigo-400/60 text-indigo-100';
      const ring = i === this.mockIdx ? 'ring-2 ring-white' : '';
      return `<button onclick="csApp.jumpMock(${i})" class="h-7 rounded text-[10px] font-mono border ${cls} ${ring}">${i + 1}</button>`;
    }).join('');
  }

  answerMock(choiceIdx) {
    const item = this.mockItems[this.mockIdx];
    if (!item) return;
    this.mockAnswers[item.id] = item.c[choiceIdx];
    this.renderMockQuestion();
  }

  toggleMockFlag() {
    const item = this.mockItems[this.mockIdx];
    if (!item) return;
    if (this.mockFlags[item.id]) delete this.mockFlags[item.id];
    else this.mockFlags[item.id] = true;
    this.renderMockQuestion();
  }

  mockNav(delta) {
    this.mockIdx = Math.max(0, Math.min(this.mockItems.length - 1, this.mockIdx + delta));
    this.renderMockQuestion();
  }

  jumpMock(idx) {
    this.mockIdx = idx;
    this.renderMockQuestion();
  }

  submitMockExam(auto = false) {
    if (!auto && !confirm('Submit your Mock Exam and view your official CSC score breakdown?')) return;
    if (this.mockInterval) clearInterval(this.mockInterval);

    let correct = 0;
    const byP = { numerical: [0, 0], analytical: [0, 0], verbal: [0, 0], geninfo: [0, 0] };
    const missed = [];

    for (const it of this.mockItems) {
      if (byP[it.p]) byP[it.p][1] += 1;
      const ans = this.mockAnswers[it.id];
      const ok = ans === it.a;
      if (ok) {
        correct += 1;
        if (byP[it.p]) byP[it.p][0] += 1;
      } else {
        missed.push({ item: it, chosen: ans || '(No Answer)' });
        // Auto-add missed items to Weak Spots!
        const prev = this.state.cards[it.id] || { status: 'weak', attempts: 0, correct: 0 };
        prev.status = 'weak';
        prev.attempts += 1;
        this.state.cards[it.id] = prev;
      }
    }
    this.saveState();

    const pct = this.mockItems.length ? (correct / this.mockItems.length) * 100 : 0;
    const passed = pct >= 80;

    document.getElementById('mock-active').classList.add('hidden');
    document.getElementById('mock-results').classList.remove('hidden');

    const badge = document.getElementById('mock-res-badge');
    badge.textContent = passed ? '🎉 PASSED OFFICIAL CSC 80.00% STANDARD!' : '📈 KEEP GOING — TARGET IS 80.00%';
    badge.className = `inline-block px-3.5 py-1 rounded-full text-xs font-black ${passed ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300' : 'bg-amber-500/20 border border-amber-400 text-amber-200'}`;

    document.getElementById('mock-res-score').textContent = `${pct.toFixed(2)}%`;
    document.getElementById('mock-res-sub').textContent = `You scored ${correct} out of ${this.mockItems.length} in ${this.mockTitle}. All ${missed.length} missed items were saved to your Weak Spots deck!`;

    const names = { numerical: '🧮 Numerical', analytical: '🧠 Analytical', verbal: '📖 Verbal', geninfo: '🇵🇭 Gen Info' };
    document.getElementById('mock-res-pillars').innerHTML = Object.entries(byP)
      .filter(([, [, tot]]) => tot > 0)
      .map(([k, [c, tot]]) => {
        const p = Math.round((c / tot) * 100);
        return `
          <div class="rounded-xl bg-ink-950 border border-slate-800 p-3">
            <div class="text-[11px] font-bold text-slate-300">${names[k]}</div>
            <div class="font-mono text-lg font-extrabold ${p >= 80 ? 'text-emerald-400' : 'text-amber-300'}">${p}%</div>
            <div class="text-[10px] font-mono text-slate-400">${c} / ${tot}</div>
          </div>
        `;
      }).join('');

    document.getElementById('mock-res-review').innerHTML = missed.length === 0
      ? `<div class="text-sm text-emerald-400 font-bold text-center py-4">Perfect score — zero missed questions! 🎉</div>`
      : missed.slice(0, 60).map(({ item, chosen }) => `
        <div class="rounded-xl bg-ink-950 border border-slate-800 p-4 space-y-1.5">
          <div class="text-[11px] font-bold text-indigo-300">${this.esc(item.s)} • #${item.id}</div>
          <div class="text-xs sm:text-sm font-bold text-white whitespace-pre-line">${this.esc(item.q)}</div>
          <div class="text-xs text-rose-300">Your answer: ${this.esc(chosen)}</div>
          <div class="text-xs text-emerald-400 font-bold">Correct answer: ${this.esc(item.a)}</div>
          <div class="text-xs text-slate-300 pt-1 whitespace-pre-line">${this.esc(item.e || ('Hint: ' + item.h))}</div>
        </div>
      `).join('');
  }

  exitMockExam() {
    if (this.mockInterval) clearInterval(this.mockInterval);
    document.getElementById('mock-active').classList.add('hidden');
    document.getElementById('mock-results').classList.add('hidden');
    document.getElementById('mock-lobby').classList.remove('hidden');
  }

  // ==================== SEARCH VAULT & BACKUP ====================
  renderVault() {
    if (!this.db) return;
    const q = (document.getElementById('vault-search')?.value || '').toLowerCase().trim();
    const p = document.getElementById('vault-pillar')?.value || 'all';
    const filtered = this.db.items.filter(it => {
      if (p !== 'all' && it.p !== p) return false;
      if (q) return `${it.id} ${it.s} ${it.q} ${it.a} ${it.e}`.toLowerCase().includes(q);
      return true;
    });
    const slice = filtered.slice(0, 40);
    document.getElementById('vault-count').textContent = `Showing ${slice.length} of ${filtered.length.toLocaleString()} items`;
    document.getElementById('vault-list').innerHTML = slice.map(it => `
      <div class="card p-4 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span class="font-mono font-bold text-indigo-300">#${it.id} • ${this.esc(it.s)}</span>
          <span class="text-slate-500">${this.esc(it.src)}</span>
        </div>
        <div class="text-xs sm:text-sm font-bold text-white whitespace-pre-line">${this.esc(it.q)}</div>
        <div class="text-xs font-bold text-emerald-400">Answer: ${this.esc(it.a)}</div>
        ${it.e ? `<div class="text-xs text-slate-300 whitespace-pre-line">${this.esc(it.e)}</div>` : `<div class="text-[11px] text-amber-200/80">💡 ${this.esc(it.h)}</div>`}
      </div>
    `).join('');
  }

  exportProgress() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `project-cs-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  }

  shuffleCopy(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  plainExprToLatex(expr) {
    let s = String(expr || '').trim();
    s = s.replace(/√\(([^)]+)\)/g, '\\sqrt{$1}');
    s = s.replace(/√(\d+(?:\.\d+)?|[A-Za-z]+)/g, '\\sqrt{$1}');
    s = s.replace(/\^\(([^)]+)\)/g, '^{$1}');
    s = s.replace(/\^(-?[A-Za-z0-9\.]+)/g, '^{$1}');
    s = s.replace(/²/g, '^{2}').replace(/³/g, '^{3}');
    s = s.replace(/\b([A-Za-z])_([A-Za-z0-9]+)\b/g, '$1_{$2}');
    s = s.replace(/=>|⇒/g, ' \\Rightarrow ').replace(/->|→/g, ' \\rightarrow ');
    s = s.replace(/×/g, ' \\times ').replace(/÷/g, ' \\div ');
    s = s.replace(/≈/g, ' \\approx ').replace(/≤/g, ' \\le ').replace(/≥/g, ' \\ge ').replace(/±/g, ' \\pm ');
    s = s.replace(/π/g, '\\pi ').replace(/Δ/g, '\\Delta ').replace(/°/g, '^\\circ ');
    const unitDen = /^(s|hr|hrs|h|min|day|kg|g|m|cm|mm|km|L|mL|ha|gal|lb|lbs|ft|in|yr|year|C|K)$/i;
    // Mixed numbers like "2 1/2" -> "2\frac{1}{2}"
    s = s.replace(/\b(\d+)\s+(\d+)\/(\d+)\b/g, '$1\\frac{$2}{$3}');
    // Parenthesized numerator/denominator fractions: (2 × 2 + 1)/2 or (a)/(b)
    s = s.replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, '\\frac{$1}{$2}');
    s = s.replace(/\(([^()]+)\)\s*\/\s*(\d+(?:\.\d+)?|[A-Za-z])\b/g, '\\frac{$1}{$2}');
    s = s.replace(/\(([^()\/]+)\/([^()\/]+)\)/g, (m, a, b) => unitDen.test(b.trim()) ? m : `\\left(\\frac{${a.trim()}}{${b.trim()}}\\right)`);
    s = s.replace(/(?<![A-Za-z\\])(\d+(?:,\d{3})*(?:\.\d+)?|[A-Za-z]|\d+[A-Za-z])\s*\/\s*(\d+(?:,\d{3})*(?:\.\d+)?|[A-Za-z])/g, (m, a, b) => {
      if (unitDen.test(b.trim())) return m;
      return `\\frac{${a.trim()}}{${b.trim()}}`;
    });
    s = s.replace(/%/g, '\\%').replace(/\$/g, '\\$');
    return s;
  }

  renderKatexSafe(expr) {
    if (typeof window.katex !== 'undefined') {
      try {
        return window.katex.renderToString(this.plainExprToLatex(expr), { throwOnError: false, displayMode: false, strict: false });
      } catch (e) {}
    }
    return `<span class="font-mono text-emerald-200">${this.esc(expr)}</span>`;
  }

  formatRationaleHtml(card) {
    const raw = (card.e || '').trim();
    if (!raw) {
      return `
        <div class="space-y-1.5 pt-1">
          <div class="text-xs text-slate-300 leading-relaxed"><span class="font-bold text-amber-300">💡 Strategy Tip:</span> ${this.esc(card.h || 'Review the core pattern and verify each choice.')}</div>
          <div class="text-[11px] text-slate-400">Source: ${this.esc(card.src || 'CSE Professional Bank')} • ${this.esc(card.s || '')}</div>
        </div>
      `;
    }
    const hasMath = raw.includes('=') || /Given:|Formula:|Step \d+:/i.test(raw);
    if (!hasMath) {
      return `
        <div class="space-y-1.5 pt-1">
          <div class="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">${this.esc(raw)}</div>
          <div class="text-[11px] text-slate-400">Source: ${this.esc(card.src || 'CSE Professional Bank')} • ${this.esc(card.s || '')}</div>
        </div>
      `;
    }

    let normalized = raw
      .replace(/\s*(Given\s*:)/gi, '\n$1')
      .replace(/\s*(Formula\s*:)/gi, '\n$1')
      .replace(/\s*(Step\s*\d+\s*:)/gi, '\n$1')
      .replace(/\s*(⇒|=>)\s*/g, '\n⇒ ')
      .replace(/\s*(Answer\s*[=:]|Therefore\s*,?)/gi, '\n$1');

    const lines = normalized.split('\n').map(l => l.trim()).filter(Boolean);
    const htmlLines = lines.map(line => {
      const m = line.match(/^(Given|Formula|Step\s*\d+|Answer|Therefore)\s*[:=]?\s*(.*)$/i);
      if (m) {
        const lbl = m[1], rest = m[2].trim();
        const isAns = /^(Answer|Therefore)$/i.test(lbl);
        const cls = isAns ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200' : 'bg-indigo-500/20 border-indigo-400/40 text-indigo-200';
        return `
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1.5 py-0.5">
            <span class="px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase shrink-0 self-start ${cls}">${this.esc(lbl)}</span>
            <div class="text-xs sm:text-sm text-slate-100 leading-relaxed flex-1 overflow-x-auto">${this.formatMathLine(rest)}</div>
          </div>
        `;
      }
      // Pure math equation line ONLY (no 3+ English prose words!)
      const proseWords = (line.match(/\b[a-z]{4,}\b/g) || []).filter(w => !/^(sqrt|sin|cos|tan|log|mod|then|from|with|unit|days|hours|mins|years|bags|tons)$/i.test(w));
      const isPureEq = line.includes('=') && proseWords.length <= 1 && line.length < 110;
      if (isPureEq) {
        const eq = line.replace(/^⇒\s*/, '');
        const pre = line.startsWith('⇒') ? '<span class="text-emerald-400 font-bold mr-1.5">⇒</span>' : '';
        return `<div class="bg-ink-950/90 border border-emerald-500/25 rounded-xl px-3.5 py-2 my-1 overflow-x-auto text-emerald-100 text-sm">${pre}${this.renderKatexSafe(eq)}</div>`;
      }
      return `<div class="text-xs sm:text-sm text-slate-200 leading-relaxed py-0.5">${this.formatMathLine(line)}</div>`;
    });

    return `
      <div class="space-y-1.5 pt-1">
        ${htmlLines.join('')}
        <div class="text-[11px] text-slate-400 pt-1">Source: ${this.esc(card.src || 'CSE Professional Bank')} • ${this.esc(card.s || '')}</div>
      </div>
    `;
  }

  formatMathLine(text, isHeadline = false) {
    if (!text) return '';
    // If the ENTIRE text is a pure math expression (e.g. "3/4 + 5/2 + 1/3" or "24 ÷ 4 = 6" or "2 1/2"), render it completely in KaTeX!
    const proseWords = (text.match(/\b[a-z]{3,}\b/gi) || []).filter(w => !/^(sin|cos|tan|log|mod|lcm|gcf|hcf)$/i.test(w));
    const hasMathOp = /[=+\-×÷\/^√²³]/.test(text) && /\d/.test(text);
    if (proseWords.length === 0 && hasMathOp && text.length <= 95) {
      if (isHeadline) return this.renderKatexSafe(text);
      return `<span class="inline-block bg-ink-950/85 border border-emerald-500/20 rounded-lg px-2.5 py-1 text-emerald-100">${this.renderKatexSafe(text)}</span>`;
    }
    if (isHeadline) return this.esc(text);

    // Keep all English prose cleanly spaced! Render inline equations, compound expressions, mixed numbers, and fractions in KaTeX
    const escaped = this.esc(text);
    const mathChunkRe = /(\(\s*\d[\d\s\+\-\*×÷\/\(\)]*\)\s*\/\s*\d+|\b\d+\s+\d+\/\d+\b|\b\d+\/\d+(?:\s*[\+\-×÷=]\s*(?:\d+\s+)?\d+\/\d+|\s*[\+\-×÷=]\s*\d+(?:\.\d+)?)+|\(?[0-9A-Za-z√πΔ][0-9A-Za-z_\.\s\+\-\*\/×÷\^²³\(\)]{0,24}=\s*-?[0-9A-Za-z_\.\s\+\-\*\/×÷\^²³√π%]{1,24}\)?|\b\d+\/\d+\b|\b\d+\s*[×÷]\s*\d+\b)/g;

    return escaped.replace(mathChunkRe, (match) => {
      const rawEq = match.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      const innerProse = (rawEq.match(/\b(or|is|to|by|of|in|at|as|an|be|so|if|[a-z]{3,})\b/gi) || []);
      if (innerProse.length === 0 && /[0-9√^\/×÷²³]/.test(rawEq)) {
        return `<span class="inline-block bg-ink-950/80 border border-emerald-500/20 rounded px-1.5 py-0.5 mx-0.5 text-emerald-100 align-middle">${this.renderKatexSafe(rawEq)}</span>`;
      }
      return match;
    });
  }

  // ==================== SUPABASE CLOUD SYNC ====================
  updateCloudHeaderUI() {
    const btn = document.getElementById('hdr-cloud-btn');
    if (!btn) return;
    if (this.cloudProfile) {
      btn.textContent = `☁️ ${this.cloudProfile.name}`;
      btn.className = 'px-2.5 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-[11px] font-extrabold text-emerald-200 transition-all';
    } else {
      btn.textContent = '☁️ Cloud Sync';
      btn.className = 'px-2.5 py-1 rounded-full bg-indigo-500/20 hover:bg-indigo-500/35 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 transition-all';
    }
  }

  openCloudModal(locked = false) {
    const modal = document.getElementById('cs-cloud-modal');
    const closeBtn = document.getElementById('cs-cloud-close-btn');
    const signedBox = document.getElementById('cs-cloud-signedin-box');
    const adminPanel = document.getElementById('cs-admin-codes-panel');
    const formBox = document.getElementById('cs-cloud-form');
    const nameSpan = document.getElementById('cs-cloud-active-name');
    const msgEl = document.getElementById('cs-cloud-msg');
    if (msgEl) { msgEl.classList.add('hidden'); msgEl.textContent = ''; }
    if (this.cloudProfile) {
      if (nameSpan) nameSpan.textContent = this.cloudProfile.name;
      signedBox?.classList.remove('hidden');
      formBox?.classList.add('hidden');
      closeBtn?.classList.remove('hidden');
      const isAdmin = !!(window.csCloud && window.csCloud.isAdmin && window.csCloud.isAdmin(this.cloudProfile.name));
      if (isAdmin) {
        adminPanel?.classList.remove('hidden');
        this.loadAdminCodes();
      } else {
        adminPanel?.classList.add('hidden');
      }
    } else {
      signedBox?.classList.add('hidden');
      adminPanel?.classList.add('hidden');
      formBox?.classList.remove('hidden');
      if (locked) closeBtn?.classList.add('hidden');
      else closeBtn?.classList.remove('hidden');
      this.onCloudNameInput();
    }
    modal?.classList.remove('hidden');
  }

  closeCloudModal() {
    if (!this.cloudProfile) return;
    document.getElementById('cs-cloud-modal')?.classList.add('hidden');
  }

  onCloudNameInput() {
    const nameVal = (document.getElementById('cs-cloud-name')?.value || '').trim();
    const vipBadge = document.getElementById('cs-cloud-vip-badge');
    const invWrap = document.getElementById('cs-cloud-invite-wrap');
    const isVip = !!(window.csCloud && window.csCloud.isWhitelisted && window.csCloud.isWhitelisted(nameVal));
    const isAdmin = !!(window.csCloud && window.csCloud.isAdmin && window.csCloud.isAdmin(nameVal));
    if (isVip) {
      if (vipBadge) {
        vipBadge.textContent = isAdmin
          ? '👑 Welcome Bryan (Owner)! VIP Whitelisted — Invite Code Generator unlocked.'
          : '✨ Welcome Shaireen! VIP Whitelisted — No Invite Code needed.';
        vipBadge.classList.remove('hidden');
      }
      invWrap?.classList.add('hidden');
    } else {
      vipBadge?.classList.add('hidden');
      invWrap?.classList.remove('hidden');
    }
  }

  async loadAdminCodes() {
    const listEl = document.getElementById('cs-admin-codes-list');
    if (!listEl || !window.csCloud) return;
    listEl.innerHTML = '<div class="text-slate-400 text-[11px]">Loading invite codes...</div>';
    const res = await window.csCloud.listInviteCodes();
    if (!res.ok) {
      listEl.innerHTML = `<div class="text-rose-300 text-[11px]">⚠️ Run the cs_invite_codes SQL table in Supabase first (${this.esc(res.error)}).</div>`;
      return;
    }
    if (!res.data.length) {
      listEl.innerHTML = '<div class="text-slate-400 text-[11px]">No generated codes yet. Click above to create one!</div>';
      return;
    }
    listEl.innerHTML = res.data.map(r => {
      const active = r.active && (r.uses_count < r.max_uses);
      return `
        <div class="flex items-center justify-between gap-2 rounded-lg bg-ink-950/90 border ${active ? 'border-emerald-500/35' : 'border-slate-800 opacity-60'} px-2.5 py-2">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="font-mono font-extrabold text-white">${this.esc(r.code)}</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded ${active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}">${r.uses_count}/${r.max_uses} used</span>
            </div>
            ${r.note || r.used_by ? `<div class="text-[10px] text-slate-400 truncate">${this.esc(r.note || '')}${r.used_by ? ` • Used by: ${this.esc(r.used_by)}` : ''}</div>` : ''}
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button onclick="navigator.clipboard?.writeText('${this.esc(r.code)}'); this.textContent='Copied!'; setTimeout(()=>this.textContent='Copy',1200)" class="px-2 py-1 rounded bg-indigo-600/40 hover:bg-indigo-600 text-[10px] font-bold text-indigo-100">Copy</button>
            ${active ? `<button onclick="csApp.revokeAdminCode('${this.esc(r.code)}')" class="px-2 py-1 rounded bg-rose-950/70 hover:bg-rose-800 text-[10px] font-bold text-rose-200">Revoke</button>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  async generateAdminCode() {
    if (!this.cloudProfile || !window.csCloud) return;
    const note = document.getElementById('cs-admin-code-note')?.value || '';
    const maxUses = Number(document.getElementById('cs-admin-code-uses')?.value || 1);
    const btn = document.getElementById('cs-admin-gen-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Generating...'; }
    const res = await window.csCloud.createInviteCode(this.cloudProfile.name, note, maxUses);
    if (btn) { btn.disabled = false; btn.textContent = '+ Generate New Invite Code'; }
    if (!res.ok) {
      alert(`⚠️ Could not create code: ${res.error}\n\nMake sure you ran the cs_invite_codes SQL table in Supabase!`);
      return;
    }
    const noteIn = document.getElementById('cs-admin-code-note');
    if (noteIn) noteIn.value = '';
    try { navigator.clipboard?.writeText(res.row.code); } catch (e) {}
    this.loadAdminCodes();
  }

  async revokeAdminCode(code) {
    if (!window.csCloud) return;
    await window.csCloud.revokeInviteCode(code);
    this.loadAdminCodes();
  }

  async submitCloudSync() {
    const nameIn = document.getElementById('cs-cloud-name');
    const pinIn = document.getElementById('cs-cloud-pin');
    const invIn = document.getElementById('cs-cloud-invite');
    const msgEl = document.getElementById('cs-cloud-msg');
    const btn = document.getElementById('cs-cloud-submit-btn');
    const username = (nameIn?.value || '').trim();
    const pin = (pinIn?.value || '').trim();
    const inviteCode = (invIn?.value || '').trim();

    if (!window.csCloud) {
      if (msgEl) {
        msgEl.textContent = 'Cloud sync adapter not loaded. Please refresh.';
        msgEl.className = 'text-xs font-semibold text-rose-400';
        msgEl.classList.remove('hidden');
      }
      return;
    }

    if (btn) { btn.disabled = true; btn.textContent = 'Verifying access...'; }
    const res = await window.csCloud.loginOrRegister(username, pin, this.state, inviteCode);
    if (btn) { btn.disabled = false; btn.textContent = '🔓 Unlock & Sync Study Studio'; }

    if (!res.ok) {
      if (msgEl) {
        msgEl.textContent = `⚠️ ${res.error}`;
        msgEl.className = 'text-xs font-semibold text-rose-400';
        msgEl.classList.remove('hidden');
      }
      return;
    }

    this.cloudProfile = res.profile;
    try { localStorage.setItem('project_cs_cloud_profile', JSON.stringify(res.profile)); } catch (e) {}
    if (res.state && typeof res.state === 'object') {
      this.state = {
        cards: { ...(this.state.cards || {}), ...(res.state.cards || {}) },
        bookmarks: { ...(this.state.bookmarks || {}), ...(res.state.bookmarks || {}) },
        roadmapDone: { ...(this.state.roadmapDone || {}), ...(res.state.roadmapDone || {}) },
        streak: Math.max(this.state.streak || 0, res.state.streak || 0),
        lastStudyDate: res.state.lastStudyDate || this.state.lastStudyDate || '',
        todayCount: Math.max(this.state.todayCount || 0, res.state.todayCount || 0),
        todayDate: res.state.todayDate || this.state.todayDate || ''
      };
      this.saveState();
    }
    this.updateCloudHeaderUI();
    this.updateHeaderStats();
    this.renderDashboard();
    if (pinIn) pinIn.value = '';
    if (invIn) invIn.value = '';
    this.closeCloudModal();
  }

  async forceCloudSave() {
    if (!this.cloudProfile || !window.csCloud) return;
    const ok = await window.csCloud.saveProgress(this.cloudProfile.usernameKey, this.state);
    alert(ok ? '✅ Progress saved to Supabase Cloud!' : '⚠️ Could not save right now. Make sure the cs_profiles table SQL has been run in Supabase.');
  }

  signOutCloud() {
    this.cloudProfile = null;
    try { localStorage.removeItem('project_cs_cloud_profile'); } catch (e) {}
    this.updateCloudHeaderUI();
    this.openCloudModal(true);
  }
}

const csApp = new ProjectCSApp();
window.csApp = csApp;
window.addEventListener('DOMContentLoaded', () => csApp.init());

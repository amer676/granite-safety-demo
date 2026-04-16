export type ScreenType = 'slide' | 'video' | 'quiz' | 'stat' | 'welcome' | 'results';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
  correctFeedback: string;
  wrongFeedback: string;
}

export interface Screen {
  id: string;
  type: ScreenType;
  title: string;
  // Slide content
  heading?: string;
  body?: string;
  bodyHtml?: string;
  // Video
  videoDuration?: string;
  videoDescription?: string;
  videoNarration?: string;
  // Quiz
  quizQuestions?: QuizQuestion[];
  quizLabel?: string;
  isGraded?: boolean;
  // Stat cards
  statCards?: { value: string; label: string; sublabel?: string }[];
  // General
  designNote?: string;
}

export interface Section {
  id: string;
  title: string;
  shortTitle: string;
  screens: Screen[];
  icon: string;
}

export interface CourseData {
  title: string;
  subtitle: string;
  sections: Section[];
  finalAssessment: QuizQuestion[];
}

function q(question: string, options: [string, boolean][], correctFeedback: string, wrongFeedback: string = ''): QuizQuestion {
  return {
    question,
    options: options.map(([text, isCorrect], i) => ({ id: `opt-${i}`, text, isCorrect })),
    correctFeedback,
    wrongFeedback: wrongFeedback || correctFeedback,
  };
}

export const courseData: CourseData = {
  title: 'Electrical Safety for Construction',
  subtitle: 'OSHA 1926 Subpart K | ~90 minutes | Certificate included',
  sections: [
    // INTRODUCTION
    {
      id: 'intro',
      title: 'Introduction',
      shortTitle: 'Intro',
      icon: '👋',
      screens: [
        {
          id: 'welcome',
          type: 'welcome',
          title: 'Welcome',
          heading: 'Electrical Safety for Construction',
          body: 'OSHA 1926 Subpart K | ~90 minutes | Certificate included',
          statCards: [
            { value: '⚡', label: '10 Modules' },
            { value: '📋', label: 'OSHA Compliant' },
            { value: '🏆', label: 'Certificate' },
            { value: '70%', label: 'to Pass' },
          ],
        },
        {
          id: 'overview',
          type: 'slide',
          title: 'Course Overview',
          heading: 'About This Course',
          bodyHtml: `<div class="space-y-3">
            <p>This course covers:</p>
            <ul class="list-disc pl-6 space-y-1">
              <li>The four types of electrical hazards on construction sites</li>
              <li>OSHA electrical safety standards and your rights</li>
              <li>How to use and test GFCI protection</li>
              <li>Lockout/Tagout (LOTO) procedures — step by step</li>
              <li>Safe distances from overhead power lines</li>
              <li>Extension cord and temporary wiring rules</li>
              <li>Electrical PPE — what to wear and how to inspect it</li>
              <li>What to do when someone is electrocuted</li>
            </ul>
            <p>You'll complete knowledge checks throughout and a 20-question final assessment at the end. A passing score of 70% earns your certificate.</p>
          </div>`,
          statCards: [
            { value: '#3', label: 'OSHA Fatal Four rank' },
            { value: '150+', label: 'U.S. deaths/year from electrocution' },
            { value: '120V', label: 'Most fatal voltage' },
            { value: '100%', label: 'Preventable with training' },
          ],
        },
        {
          id: 'objectives',
          type: 'slide',
          title: 'Learning Objectives',
          heading: 'By the end of this course, you will be able to:',
          bodyHtml: `<ol class="space-y-4 objectives-list">
            <li><span class="icon">⚡</span> Identify the four main types of electrical hazards</li>
            <li><span class="icon">📏</span> State OSHA minimum approach distances for power lines</li>
            <li><span class="icon">🔒</span> Describe the 6 steps of Lockout/Tagout</li>
            <li><span class="icon">🔌</span> Test a GFCI correctly before use</li>
            <li><span class="icon">🧤</span> Select and inspect the correct electrical PPE</li>
            <li><span class="icon">🚨</span> Respond correctly to an electrical emergency</li>
            <li><span class="icon">📜</span> Identify your rights and employer obligations under OSHA 1926 Subpart K</li>
          </ol>`,
        },
        {
          id: 'pre-assessment',
          type: 'quiz',
          title: 'Pre-Assessment',
          quizLabel: 'Quick Check — What Do You Already Know?',
          isGraded: false,
          quizQuestions: [
            q('What does GFCI stand for?', [
              ['General Fault Current Indicator', false],
              ['Ground Fault Circuit Interrupter', true],
              ['Grounded Flow Control Interface', false],
              ['General Field Current Insulator', false],
            ], 'Correct! GFCI stands for Ground Fault Circuit Interrupter — one of the most important safety devices on a construction site.', 'The correct answer is Ground Fault Circuit Interrupter. You\'ll learn all about GFCIs in Section 4.'),
            q('True or False: Most fatal electrocutions on construction sites involve high-voltage lines over 1,000V.', [
              ['True', false],
              ['False', true],
            ], 'Correct! Most involve standard 120V circuits — the same voltage in a household outlet.', 'Actually, most fatal electrocutions involve standard 120V circuits. We\'ll cover why in Section 2.'),
            q('In a Lockout/Tagout procedure, who is allowed to remove another worker\'s personal padlock?', [
              ['The site supervisor', false],
              ['Any qualified electrician', false],
              ['The safety officer', false],
              ['Only the worker who placed it', true],
            ], 'Correct! Only the worker who placed the lock may remove it. This is a fundamental LOTO rule.', 'Only the worker who placed the lock may remove it. You\'ll learn more in Section 5.'),
          ],
        },
      ],
    },

    // SECTION 1: WHAT IS ELECTRICITY?
    {
      id: 'section-1',
      title: 'What Is Electricity?',
      shortTitle: 'Electricity',
      icon: '⚡',
      screens: [
        {
          id: 's1-how-electricity-works',
          type: 'slide',
          title: 'How Electricity Works',
          heading: 'How electricity works',
          bodyHtml: `<div class="space-y-4">
            <p>Electricity is the flow of electrons through a conductor. Three properties govern every electrical circuit and every electrical hazard:</p>
            <p><strong>Voltage (V)</strong> — the pressure that pushes electrons through a circuit. Think of it like water pressure in a pipe.</p>
            <p><strong>Current (A / amps)</strong> — the actual flow of electrons. This is what causes injury and death. Current — not voltage — is what kills.</p>
            <p><strong>Resistance (Ω / ohms)</strong> — opposition to the flow of current. The human body has resistance, but that resistance drops dramatically when wet.</p>
            <p class="font-medium"><strong>Ohm's Law:</strong> Current = Voltage ÷ Resistance</p>
          </div>`,
          statCards: [
            { value: '100,000Ω', label: 'Dry skin resistance' },
            { value: '1,000Ω', label: 'Wet skin resistance' },
            { value: '100×', label: 'A wet worker is 100× more vulnerable' },
          ],
        },
        {
          id: 's1-video-vcr',
          type: 'video',
          title: 'Voltage, Current & Resistance',
          heading: 'Voltage, Current & Resistance Explained',
          videoDuration: '~90 seconds',
          videoDescription: 'A construction site trainer stands at a workbench demonstrating Ohm\'s Law with a simple battery, wire, and light bulb circuit. He shows how wet conditions increase current flow and explains why voltage alone doesn\'t determine lethality.',
          videoNarration: '"Voltage is pressure. Current is flow. Resistance is what slows that flow down. Your body has natural resistance — but the moment your hands are wet, or you\'re standing in a puddle, that resistance drops to almost nothing. That\'s when a normal 120-volt outlet becomes lethal. It\'s not the volts that kill you. It\'s the amps that flow through your heart."',
        },
        {
          id: 's1-conductors-insulators',
          type: 'slide',
          title: 'Conductors & Insulators',
          heading: 'Conductors and insulators',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 class="text-lg font-medium mb-3 text-danger">Conductors — allow electricity to flow:</h3>
              <ul class="space-y-2">
                <li>Copper wire</li>
                <li>Steel beams and rebar</li>
                <li>Water (especially saltwater)</li>
                <li>Wet concrete</li>
                <li>The human body</li>
                <li>Aluminum scaffolding</li>
              </ul>
            </div>
            <div>
              <h3 class="text-lg font-medium mb-3 text-success">Insulators — resist electricity:</h3>
              <ul class="space-y-2">
                <li>Rubber</li>
                <li>Plastic / PVC</li>
                <li>Porcelain</li>
                <li>Dry wood</li>
                <li>Glass</li>
                <li>Fiberglass (when dry)</li>
              </ul>
            </div>
          </div>`,
          statCards: [
            { value: '⚠️', label: 'Scaffolding, ladders, and cranes are conductors', sublabel: 'Touching them while they contact a live wire makes YOU part of the circuit.' },
          ],
        },
        {
          id: 's1-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 1 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('Which of the following best describes what actually causes death from electrical shock?', [
              ['Voltage — the pressure of electricity', false],
              ['Current — the flow of electricity through the body', true],
              ['Resistance — the opposition to current flow', false],
              ['Wattage — the power of the circuit', false],
            ], 'Exactly right. Voltage pushes current, but current is what does the damage. As few as 100–200 milliamps flowing through the chest can cause fatal ventricular fibrillation.',
            'Not quite. It\'s actually current — the flow of electricity — that causes injury and death. Voltage is just the pressure that drives that current.'),
            q('A worker\'s hands are wet from rain. How does this affect their electrical risk?', [
              ['It has no effect — voltage levels determine risk', false],
              ['It dramatically increases risk by lowering the body\'s resistance', true],
              ['It slightly increases risk, but only for voltages above 240V', false],
              ['It reduces risk because water dissipates electricity', false],
            ], 'Correct. Wet skin can reduce body resistance from ~100,000 ohms down to ~1,000 ohms — a 100x increase in current flow for the same voltage.',
            'Wet skin dramatically lowers the body\'s resistance, allowing much more current to flow for the same voltage. Wet conditions are one of the most dangerous variables.'),
          ],
        },
      ],
    },

    // SECTION 2: ELECTRICAL HAZARDS
    {
      id: 'section-2',
      title: 'Electrical Hazards',
      shortTitle: 'Hazards',
      icon: '⚠️',
      screens: [
        {
          id: 's2-four-hazards',
          type: 'slide',
          title: 'The Four Hazard Types',
          heading: 'The four primary electrical hazards',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 rounded-xl border-2 border-danger/20 bg-danger/5">
              <div class="text-3xl mb-2">⚡</div>
              <h3 class="font-medium text-lg mb-2">Electrocution</h3>
              <p class="text-text-light">Electrical current passes through the body — potentially fatal at as little as 100 milliamps.</p>
            </div>
            <div class="p-6 rounded-xl border-2 border-danger/20 bg-danger/5">
              <div class="text-3xl mb-2">✋</div>
              <h3 class="font-medium text-lg mb-2">Electric Shock (Non-Fatal)</h3>
              <p class="text-text-light">Non-fatal shocks cause muscle damage, nervous system injury, and secondary injuries from falls.</p>
            </div>
            <div class="p-6 rounded-xl border-2 border-danger/20 bg-danger/5">
              <div class="text-3xl mb-2">💥</div>
              <h3 class="font-medium text-lg mb-2">Arc Flash & Blast</h3>
              <p class="text-text-light">An explosive release of electrical energy. Temperatures reach 35,000°F — four times hotter than the sun.</p>
            </div>
            <div class="p-6 rounded-xl border-2 border-danger/20 bg-danger/5">
              <div class="text-3xl mb-2">🔥</div>
              <h3 class="font-medium text-lg mb-2">Electrical Fire</h3>
              <p class="text-text-light">Overloaded circuits and damaged wiring ignite fires in combustible construction materials.</p>
            </div>
          </div>`,
        },
        {
          id: 's2-video-electrocution',
          type: 'video',
          title: 'Electrocution Scenario',
          heading: 'Electrocution Scenario — Wrong vs. Right',
          videoDuration: '~2 minutes',
          videoDescription: 'A construction worker uses a power drill on a wet concrete floor with a damaged cord. The scene stops before contact. Narrator explains what would happen and why. Scene replays showing correct choices: cord inspected, GFCI used, rubber gloves worn.',
          videoNarration: '"Electrical fatalities almost never happen because someone was careless. They happen because of small decisions that seemed fine in the moment. A cord that looked okay but wasn\'t. An outlet that didn\'t have GFCI because it was \'just for a minute.\' This is how most electrocutions start — not with a dramatic mistake, but with a series of small ones."',
        },
        {
          id: 's2-current-effects',
          type: 'stat',
          title: 'Current Level Effects',
          heading: 'What current levels do to the human body',
          bodyHtml: `<div class="space-y-0 rounded-xl overflow-hidden border border-border">
            <div class="grid grid-cols-[120px_1fr] border-b border-border">
              <div class="p-4 font-mono font-medium bg-bg-sidebar">1 mA</div>
              <div class="p-4">Barely perceptible — slight tingle</div>
            </div>
            <div class="grid grid-cols-[120px_1fr] border-b border-border">
              <div class="p-4 font-mono font-medium bg-bg-sidebar">5 mA</div>
              <div class="p-4">Slight shock — startling but not painful</div>
            </div>
            <div class="grid grid-cols-[120px_1fr] border-b border-border bg-primary/5 border-l-4 border-l-primary">
              <div class="p-4 font-mono font-medium">10–20 mA</div>
              <div class="p-4 font-medium">⚠️ Muscle paralysis — CAN'T LET GO</div>
            </div>
            <div class="grid grid-cols-[120px_1fr] border-b border-border bg-danger/5 border-l-4 border-l-danger">
              <div class="p-4 font-mono font-medium">50 mA</div>
              <div class="p-4 font-medium">Severe shock — possible respiratory failure</div>
            </div>
            <div class="grid grid-cols-[120px_1fr] border-b border-border bg-danger/10 border-l-4 border-l-danger">
              <div class="p-4 font-mono font-medium">100–200 mA</div>
              <div class="p-4 font-medium">☠️ Ventricular fibrillation — FATAL</div>
            </div>
            <div class="grid grid-cols-[120px_1fr] bg-danger/15 border-l-4 border-l-danger">
              <div class="p-4 font-mono font-medium">200+ mA</div>
              <div class="p-4 font-medium">☠️ Severe burns, cardiac arrest — FATAL</div>
            </div>
          </div>`,
          statCards: [
            { value: '20A', label: 'A standard 120V outlet can deliver 20 amps', sublabel: '200 times the amount needed to stop your heart.' },
          ],
        },
        {
          id: 's2-arc-flash',
          type: 'slide',
          title: 'Arc Flash & Arc Blast',
          heading: 'Arc flash and arc blast',
          bodyHtml: `<div class="space-y-4">
            <p>An arc flash occurs when electricity jumps (arcs) through the air between two conductors. The result is an explosive release of energy.</p>
            <h3 class="font-medium text-lg">What makes arc flash unique:</h3>
            <ul class="list-disc pl-6 space-y-1">
              <li>It requires NO physical contact with a conductor</li>
              <li>It can occur with NO warning whatsoever</li>
              <li>The pressure wave (arc blast) can throw workers across a room</li>
              <li>Temperatures can exceed 35,000°F — four times hotter than the sun's surface</li>
            </ul>
            <h3 class="font-medium text-lg mt-4">Common arc flash triggers on construction sites:</h3>
            <ul class="list-disc pl-6 space-y-1">
              <li>Tools accidentally bridging two conductors in a panel</li>
              <li>Damaged or deteriorated insulation</li>
              <li>Exposed conductors in dusty or wet conditions</li>
              <li>Improperly rated equipment for the voltage level</li>
            </ul>
          </div>`,
          statCards: [
            { value: '35,000°F', label: 'Arc flash temperature', sublabel: '4× hotter than the sun\'s surface. Causes: severe burns, blindness, hearing loss, death.' },
          ],
        },
        {
          id: 's2-video-arcflash',
          type: 'video',
          title: 'Arc Flash Scenario',
          heading: 'Arc Flash Hazards — What You Need to Know',
          videoDuration: '~75 seconds',
          videoDescription: 'A safety trainer in a classroom setting stands next to a monitor showing a simulated arc flash diagram. Explains conditions leading to arc flash, distance factor, and why arc-flash-specific PPE is required. Ends with message: the best protection is de-energizing equipment.',
          videoNarration: '"An arc flash doesn\'t need you to touch anything. It can happen in the space of air between two live conductors. The energy release is immediate and violent. Workers have been killed or severely burned from arc flash events while standing several feet away. The only reliable protection is to de-energize equipment before you work on it — which is exactly what Lockout/Tagout is designed to do."',
        },
        {
          id: 's2-shock-secondary',
          type: 'slide',
          title: 'Electric Shock & Secondary Injuries',
          heading: 'Electric shock — the hidden danger',
          bodyHtml: `<div class="space-y-4">
            <p>Non-fatal electrical shocks are often more dangerous than they appear. Workers who survive a shock frequently suffer from:</p>
            <ul class="space-y-3">
              <li><strong>Secondary injuries</strong> — falling from a ladder, scaffold, or elevated surface after being startled or knocked by a shock</li>
              <li><strong>Internal burns</strong> — electrical current burns tissue from the inside out; visible entry/exit burns are often less severe than internal damage</li>
              <li><strong>Cardiac arrhythmias</strong> — heart rhythm problems that may not appear for hours after the incident</li>
              <li><strong>Neurological effects</strong> — numbness, tingling, memory loss, and personality changes in months following</li>
            </ul>
          </div>`,
          statCards: [
            { value: '⚠️', label: 'ALL electrical shock victims must receive a medical evaluation', sublabel: 'Even if they say they feel fine. Internal injuries are not visible.' },
          ],
        },
        {
          id: 's2-fires',
          type: 'slide',
          title: 'Electrical Fires',
          heading: 'Electrical fires on construction sites',
          bodyHtml: `<div class="space-y-4">
            <p>Electrical fires are the third most common type of fire on construction sites. Unlike other fires, they cannot be safely fought with water.</p>
            <h3 class="font-medium text-lg">Common causes:</h3>
            <ul class="list-disc pl-6 space-y-1">
              <li>Overloaded circuits (too many tools on one circuit)</li>
              <li>Daisy-chained extension cords creating excessive resistance</li>
              <li>Damaged wiring covered by insulation or drywall while still live</li>
              <li>Improper connections — wire nuts not fully engaged, splices exposed to moisture</li>
            </ul>
            <h3 class="font-medium text-lg mt-4">If an electrical fire starts:</h3>
            <ol class="list-decimal pl-6 space-y-1">
              <li>Disconnect power if it can be done safely</li>
              <li>Use a <strong>Class C</strong> fire extinguisher — rated for electrical fires</li>
              <li>Never use water on an electrical fire</li>
              <li>Evacuate and call 911 if fire cannot be immediately controlled</li>
            </ol>
          </div>`,
        },
        {
          id: 's2-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 2 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('At approximately what current level does muscle paralysis begin — making it impossible to release an energized conductor?', [
              ['1 milliamp', false],
              ['5 milliamps', false],
              ['10–20 milliamps', true],
              ['50 milliamps', false],
            ], 'Right. This is called \'lock-on\' — involuntary muscle contraction so severe you can\'t let go.',
            'The correct answer is 10–20 milliamps. At this level, the electrical current causes involuntary muscle contraction — you physically cannot release your grip.'),
            q('Which of the following BEST describes an arc flash?', [
              ['A small spark caused by a loose wire connection', false],
              ['A flicker in electrical service from a power surge', false],
              ['An explosive release of electrical energy through the air', true],
              ['A fire caused by a frayed extension cord', false],
            ], 'Exactly. An arc flash is a violent, instantaneous explosion of energy. Temperatures exceed 35,000°F.',
            'An arc flash is an explosive release of electrical energy through the air. It requires no physical contact.'),
            q('A coworker receives a shock and says they feel okay — just a little tingling. What should happen?', [
              ['Have them sit for 10 minutes and monitor them', false],
              ['Apply a bandage to visible burns and let them return to work', false],
              ['Document the incident and continue the shift', false],
              ['Require an immediate medical evaluation', true],
            ], 'Correct. Internal burns, cardiac arrhythmias, and neurological effects from electrical shock can be invisible and delayed.',
            'All shock victims must be medically evaluated — no exceptions. Internal injuries can be invisible and delayed.'),
            q('You discover an electrical fire in a wall outlet area. Which type of fire extinguisher should you use?', [
              ['Class A (water-based)', false],
              ['Class B (flammable liquids)', false],
              ['Class C (electrical fires)', true],
              ['Class D (metal fires)', false],
            ], 'Correct. Class C extinguishers use non-conductive agents safe for electrical fires.',
            'Class C extinguishers are rated for electrical fires. Water (Class A) conducts electricity.'),
          ],
        },
      ],
    },

    // SECTION 3: OSHA STANDARDS
    {
      id: 'section-3',
      title: 'OSHA Standards & Your Rights',
      shortTitle: 'OSHA',
      icon: '📜',
      screens: [
        {
          id: 's3-subpart-k',
          type: 'slide',
          title: '29 CFR 1926 Subpart K',
          heading: 'The standard that protects you',
          bodyHtml: `<div class="space-y-4">
            <p>OSHA's electrical safety requirements for construction are found in <strong>29 CFR Part 1926, Subpart K</strong>. Key areas:</p>
            <div class="rounded-xl overflow-hidden border border-border">
              <div class="grid grid-cols-[140px_1fr] border-b border-border">
                <div class="p-3 font-mono text-sm bg-bg-sidebar font-medium">1926.403</div>
                <div class="p-3">General electrical requirements</div>
              </div>
              <div class="grid grid-cols-[140px_1fr] border-b border-border">
                <div class="p-3 font-mono text-sm bg-bg-sidebar font-medium">1926.404</div>
                <div class="p-3">Wiring design and GFCI protection</div>
              </div>
              <div class="grid grid-cols-[140px_1fr] border-b border-border">
                <div class="p-3 font-mono text-sm bg-bg-sidebar font-medium">1926.405</div>
                <div class="p-3">Wiring methods</div>
              </div>
              <div class="grid grid-cols-[140px_1fr] border-b border-border">
                <div class="p-3 font-mono text-sm bg-bg-sidebar font-medium">1926.416</div>
                <div class="p-3">Safe work practices near energized parts</div>
              </div>
              <div class="grid grid-cols-[140px_1fr]">
                <div class="p-3 font-mono text-sm bg-bg-sidebar font-medium">1926.417</div>
                <div class="p-3">Lockout and tagging of circuits</div>
              </div>
            </div>
          </div>`,
        },
        {
          id: 's3-rights',
          type: 'slide',
          title: 'Your Rights as a Worker',
          heading: 'You have rights — know them',
          bodyHtml: `<div class="space-y-5">
            <div class="flex gap-4 items-start"><span class="text-2xl">🛡️</span><div><strong>The right to a safe workplace</strong><br/>Your employer must provide a job site free from recognized electrical hazards.</div></div>
            <div class="flex gap-4 items-start"><span class="text-2xl">🗣️</span><div><strong>The right to speak up</strong><br/>You can refuse work you believe poses an imminent danger — and you cannot be legally retaliated against.</div></div>
            <div class="flex gap-4 items-start"><span class="text-2xl">🔍</span><div><strong>The right to an OSHA inspection</strong><br/>You can request that OSHA inspect your workplace at any time, anonymously.</div></div>
            <div class="flex gap-4 items-start"><span class="text-2xl">📋</span><div><strong>The right to training</strong><br/>Your employer must provide electrical safety training in a language you understand.</div></div>
            <div class="flex gap-4 items-start"><span class="text-2xl">📊</span><div><strong>The right to information</strong><br/>You can review records of workplace injuries and illnesses on your site.</div></div>
          </div>`,
          statCards: [
            { value: '30 days', label: 'Retaliation for reporting a safety hazard is illegal', sublabel: 'Under Section 11(c) of the OSH Act. File a complaint within 30 days.' },
          ],
        },
        {
          id: 's3-employer',
          type: 'slide',
          title: 'Employer Responsibilities',
          heading: 'What your employer is required to do',
          bodyHtml: `<div class="space-y-4">
            <p>Employers must by law:</p>
            <ul class="list-disc pl-6 space-y-2">
              <li>Install and maintain GFCI protection on all 120V, 15- and 20-amp temporary receptacles</li>
              <li>Ensure all electrical equipment is maintained in safe condition</li>
              <li>Provide electrical safety training before workers are exposed to hazards</li>
              <li>Post danger signs and barricades around exposed electrical hazards</li>
              <li>Keep working spaces around electrical equipment clear and unobstructed</li>
              <li>Ensure proper grounding of all electrical equipment and tools</li>
            </ul>
            <p class="mt-4 font-medium">If your employer is not meeting these requirements: Contact OSHA at 1-800-321-OSHA.</p>
          </div>`,
        },
        {
          id: 's3-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 3 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('OSHA\'s electrical safety standard for construction is found in:', [
              ['29 CFR 1910 Subpart S', false],
              ['29 CFR 1926 Subpart K', true],
              ['29 CFR 1926 Subpart P', false],
              ['NFPA 70E Article 130', false],
            ], 'Correct. 29 CFR 1926 Subpart K is the construction electrical standard.',
            '29 CFR 1926 Subpart K is the construction standard. 1910 Subpart S is general industry. 1926 Subpart P covers excavations.'),
            q('A worker reports a dangerous electrical condition to OSHA. Their employer fires them a week later. This is:', [
              ['Legal, if the employer has documentation of performance issues', false],
              ['A gray area — depends on state law', false],
              ['Illegal — retaliation for safety complaints is prohibited', true],
              ['Legal, since the employer is not required to keep the worker', false],
            ], 'Correct. Section 11(c) of the OSH Act explicitly prohibits retaliation.',
            'Retaliation is illegal under Section 11(c) of the OSH Act. The worker has 30 days to file a complaint.'),
            q('Which circuits require GFCI protection on a construction site?', [
              ['Any circuit over 100 volts', false],
              ['240V single-phase circuits only', false],
              ['All circuits regardless of voltage', false],
              ['120V, single-phase, 15- and 20-amp receptacle outlets', true],
            ], 'Right. OSHA 1926.404(b)(1) requires GFCI protection on 120-volt, single-phase, 15- and 20-amp receptacle outlets.',
            'GFCI protection is specifically required on 120V, single-phase, 15- and 20-amp receptacle outlets on construction sites.'),
          ],
        },
      ],
    },

    // SECTION 4: GFCI
    {
      id: 'section-4',
      title: 'GFCI & Protective Devices',
      shortTitle: 'GFCI',
      icon: '🔌',
      screens: [
        {
          id: 's4-what-is-gfci',
          type: 'slide',
          title: 'What Is a GFCI?',
          heading: 'Ground Fault Circuit Interrupter (GFCI)',
          bodyHtml: `<div class="space-y-4">
            <p>A GFCI is one of the most effective electrical safety devices ever developed. OSHA requires them on all construction site temporary power circuits.</p>
            <h3 class="font-medium text-lg">How it works:</h3>
            <p>A GFCI continuously monitors current flowing in a circuit. It compares current on the hot wire to current returning on the neutral wire. If there's a difference of <strong>5 milliamps or more</strong> — indicating current is leaking somewhere, possibly through a person — the GFCI cuts power.</p>
          </div>`,
          statCards: [
            { value: '1/40s', label: 'That\'s how fast a GFCI shuts off power', sublabel: 'Fast enough to prevent electrocution in most cases.' },
          ],
        },
        {
          id: 's4-video-gfci',
          type: 'video',
          title: 'Testing a GFCI',
          heading: 'GFCI Test Procedure — Step by Step',
          videoDuration: '~90 seconds',
          videoDescription: 'A safety trainer at a construction site workbench demonstrates: 1) Plugs lamp into GFCI adapter, 2) Lamp turns on, 3) Presses TEST — lamp turns off, 4) Presses RESET — lamp returns, 5) Shows a failed GFCI where lamp stays on after TEST, 6) Removes the failed unit from service.',
          videoNarration: '"A GFCI only protects you if it works. Every time — every single time — before you plug tools into an outlet on this site, test the GFCI. It takes 10 seconds. And it\'s the only way to know that the protection is actually there."',
        },
        {
          id: 's4-types',
          type: 'slide',
          title: 'Types of GFCI Protection',
          heading: 'Four types of GFCI protection',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 rounded-xl border border-border bg-white">
              <div class="text-2xl mb-2">🔲</div>
              <h3 class="font-medium mb-1">GFCI Outlet</h3>
              <p class="text-sm text-text-light">Built into the wall outlet. Has TEST/RESET buttons. Protects the outlet and all downstream outlets.</p>
            </div>
            <div class="p-5 rounded-xl border border-border bg-white">
              <div class="text-2xl mb-2">⚡</div>
              <h3 class="font-medium mb-1">GFCI Circuit Breaker</h3>
              <p class="text-sm text-text-light">Installed at the breaker panel. Protects the entire circuit. Has a TEST button on the breaker.</p>
            </div>
            <div class="p-5 rounded-xl border border-border bg-white">
              <div class="text-2xl mb-2">🔌</div>
              <h3 class="font-medium mb-1">Portable GFCI Adapter</h3>
              <p class="text-sm text-text-light">Plugs into any existing outlet. Required when no GFCI outlet is available. Has TEST/RESET buttons.</p>
            </div>
            <div class="p-5 rounded-xl border border-border bg-white">
              <div class="text-2xl mb-2">🔗</div>
              <h3 class="font-medium mb-1">GFCI Extension Cord</h3>
              <p class="text-sm text-text-light">Extension cord with built-in GFCI at the plug end. Ideal for temporary setups far from a fixed outlet.</p>
            </div>
          </div>`,
        },
        {
          id: 's4-other-devices',
          type: 'slide',
          title: 'Other Protective Devices',
          heading: 'Additional protection devices',
          bodyHtml: `<div class="space-y-5">
            <div>
              <h3 class="font-medium text-lg">Assured Equipment Grounding Conductor Program (AEGCP)</h3>
              <p class="text-text-light">An alternative to GFCI under OSHA. Requires a written program, regular inspection and testing, and color-coded inspection records. More complex than GFCI — GFCIs are strongly preferred.</p>
            </div>
            <div>
              <h3 class="font-medium text-lg">Double Insulation</h3>
              <p class="text-text-light">Some power tools have two layers of insulation so a grounding wire is not required. Identified by the double-square symbol (⧈). These still require GFCI protection.</p>
            </div>
            <div>
              <h3 class="font-medium text-lg">AFCI (Arc Fault Circuit Interrupter)</h3>
              <p class="text-text-light">Detects arcing conditions — useful in some temporary power applications. Not a substitute for GFCI on construction sites.</p>
            </div>
          </div>`,
        },
        {
          id: 's4-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 4 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('What is the minimum current imbalance that causes a GFCI to trip?', [
              ['1 milliamp', false],
              ['5 milliamps', true],
              ['15 milliamps', false],
              ['20 milliamps', false],
            ], 'Correct! A GFCI trips at a 5 milliamp imbalance — detecting even tiny current leaks.', 'A GFCI trips at 5 milliamps of current imbalance.'),
            q('How quickly does a functioning GFCI shut off power?', [
              ['1 second', false],
              ['1/4 of a second', false],
              ['1/40 of a second', true],
              ['5 seconds', false],
            ], 'Right! 1/40 of a second — fast enough to prevent electrocution in most cases.', 'A GFCI trips in 1/40 of a second.'),
            q('You press the TEST button on a GFCI outlet. The plugged-in lamp stays on. What does this mean?', [
              ['The GFCI is working correctly', false],
              ['The lamp is faulty', false],
              ['The GFCI has failed and must be removed from service', true],
              ['The GFCI needs to be reset first', false],
            ], 'Correct. When you press TEST, the lamp should lose power. If it stays on, the GFCI is not functioning.', 'If the lamp stays on after pressing TEST, the GFCI has failed. Remove it from service immediately.'),
            q('Under OSHA, which of the following is an acceptable alternative to GFCI protection?', [
              ['Double-insulated tools', false],
              ['Rubber gloves rated for the voltage', false],
              ['An Assured Equipment Grounding Conductor Program (AEGCP)', true],
              ['Annual electrical equipment inspection', false],
            ], 'Correct. AEGCP is the only OSHA-accepted alternative to GFCI protection.', 'The AEGCP is the only OSHA-accepted alternative to GFCI protection.'),
          ],
        },
      ],
    },

    // SECTION 5: LOTO
    {
      id: 'section-5',
      title: 'Lockout/Tagout (LOTO)',
      shortTitle: 'LOTO',
      icon: '🔒',
      screens: [
        {
          id: 's5-why-loto',
          type: 'slide',
          title: 'Why LOTO Matters',
          heading: 'Every year, workers die because LOTO wasn\'t followed',
          bodyHtml: `<p>Lockout/Tagout is the procedure for making sure equipment cannot be accidentally energized while someone is working on it. It applies to electrical, hydraulic, pneumatic, thermal, mechanical, and gravitational energy.</p><p class="mt-2">The standard: OSHA 29 CFR 1910.147 (general industry) and 1926.417 (construction).</p>`,
          statCards: [
            { value: '50,000', label: 'Workers injured every year' },
            { value: '120', label: 'Workers killed every year' },
            { value: '100%', label: 'All preventable with proper LOTO' },
          ],
        },
        {
          id: 's5-video-loto',
          type: 'video',
          title: 'The 6 LOTO Steps',
          heading: 'The 6 LOTO Steps — Full Walkthrough',
          videoDuration: '~3 minutes',
          videoDescription: 'A maintenance worker services an electrical panel, demonstrating all 6 LOTO steps: 1) PREPARE — survey all energy sources, 2) NOTIFY — inform colleagues, 3) SHUT DOWN — normal stop procedure, 4) ISOLATE — open disconnect switch, 5) LOCK AND TAG — personal padlock + tag, 6) RELEASE & VERIFY — bleed stored pressure, test for zero energy.',
          videoNarration: '"Six steps. Every time. No shortcuts. The second you skip one of these steps is the second someone gets killed — usually not you, because you knew to stay back, but the person who walked up not knowing the circuit was live."',
        },
        {
          id: 's5-lock-vs-tag',
          type: 'slide',
          title: 'Lock vs. Tag',
          heading: 'Lock vs. tag — they are not the same',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 rounded-xl border-2 border-success bg-success/5">
              <h3 class="font-medium text-xl mb-4 text-success">🔒 LOCK</h3>
              <ul class="space-y-2">
                <li>Physical barrier</li>
                <li>Cannot be bypassed without the key</li>
                <li>One worker = one lock</li>
                <li>Your lock. Your key. Only you remove it.</li>
                <li class="font-medium mt-3">Level of protection: ABSOLUTE</li>
              </ul>
            </div>
            <div class="p-6 rounded-xl border-2 border-danger bg-danger/5">
              <h3 class="font-medium text-xl mb-4 text-danger">🏷️ TAG</h3>
              <ul class="space-y-2">
                <li>Warning label only</li>
                <li>Can be removed or ignored</li>
                <li>Does NOT prevent re-energization</li>
                <li>Used when lockout is physically impossible</li>
                <li class="font-medium mt-3">Level of protection: WARNING ONLY</li>
              </ul>
            </div>
          </div>`,
          statCards: [
            { value: '1 lock per worker', label: 'Each worker performing LOTO applies their OWN personal padlock', sublabel: 'Multiple workers = multiple locks. Never share a lock. Never remove another worker\'s lock.' },
          ],
        },
        {
          id: 's5-group-loto',
          type: 'slide',
          title: 'Group LOTO & Shift Changes',
          heading: 'Group LOTO and shift changes',
          bodyHtml: `<div class="space-y-5">
            <div>
              <h3 class="font-medium text-lg mb-2">Group LOTO:</h3>
              <ul class="list-disc pl-6 space-y-1">
                <li>Use a LOTO hasp — allows multiple padlocks on one device</li>
                <li>Each worker attaches their personal lock</li>
                <li>Equipment cannot be re-energized until ALL locks are removed</li>
              </ul>
            </div>
            <div>
              <h3 class="font-medium text-lg mb-2">Shift Changes:</h3>
              <ol class="list-decimal pl-6 space-y-1">
                <li>Outgoing worker applies a lock</li>
                <li>Incoming worker applies their own lock</li>
                <li>Only then does the outgoing worker remove their lock</li>
                <li>There is always at least one lock at all times</li>
              </ol>
            </div>
            <div>
              <h3 class="font-medium text-lg mb-2">If a worker forgets to remove their lock:</h3>
              <ul class="list-disc pl-6 space-y-1">
                <li>Do NOT cut the lock</li>
                <li>Follow the employer's Emergency Lock Removal Procedure</li>
                <li>Requires management authorization and documentation</li>
              </ul>
            </div>
          </div>`,
        },
        {
          id: 's5-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 5 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('Worker A applies LOTO and leaves for lunch. Worker B needs the panel. What should happen?', [
              ['Worker B removes Worker A\'s lock since work is paused', false],
              ['The supervisor removes the lock', false],
              ['Worker A\'s lock stays on. The panel is inaccessible until Worker A returns.', true],
              ['Any qualified electrician may remove the lock', false],
            ], 'Correct. Only the worker who placed the lock may remove it.', 'Only the worker who placed the lock may remove it. Worker A\'s lock stays until they return.'),
            q('What is the correct final step in a LOTO procedure before starting work?', [
              ['Apply the padlock', false],
              ['Notify affected employees', false],
              ['Shut down the equipment', false],
              ['Attempt to start the equipment to verify zero energy', true],
            ], 'Right. After locking out, you MUST verify zero energy by attempting to start the equipment.', 'The final step is verifying zero energy by attempting to start the equipment.'),
            q('A tag placed on an energy-isolating device without a lock provides:', [
              ['The same protection as a padlock', false],
              ['Full protection for qualified workers', false],
              ['Warning only — it does not physically prevent re-energization', true],
              ['Legal protection but not physical protection', false],
            ], 'Correct. A tag is a warning only — it cannot physically prevent someone from re-energizing equipment.', 'A tag is a warning only. It does not physically prevent re-energization.'),
            q('Three workers are servicing the same equipment under LOTO. How many locks should be on the device?', [
              ['One lock for the team leader', false],
              ['One lock per piece of equipment', false],
              ['Two locks — supervisor and lead worker', false],
              ['Three — one personal lock from each worker', true],
            ], 'Correct. Each worker applies their own personal padlock. Three workers = three locks.', 'Each worker applies their own personal padlock. Three workers means three locks.'),
          ],
        },
      ],
    },

    // SECTION 6: OVERHEAD POWER LINES
    {
      id: 'section-6',
      title: 'Overhead Power Lines',
      shortTitle: 'Power Lines',
      icon: '🏗️',
      screens: [
        {
          id: 's6-rule-one',
          type: 'slide',
          title: 'The #1 Rule',
          heading: 'Assume every overhead line is energized. Always.',
          bodyHtml: `<div class="space-y-4">
            <p>Contact with overhead power lines is one of the leading causes of construction fatalities. Cranes, boom lifts, dump trucks, ladders, scaffolding, and pipes have all made contact with energized lines.</p>
            <blockquote class="border-l-4 border-danger pl-4 py-2 italic bg-danger/5 rounded-r-lg">Treat every overhead line as energized — even if you've been told it's de-energized, even if it looks dead, even if the utility said it was shut off.</blockquote>
            <p><strong>This applies to:</strong> Distribution lines (4–35kV), transmission lines (up to 765kV), service drops, and any line you can't identify.</p>
          </div>`,
        },
        {
          id: 's6-video-crane',
          type: 'video',
          title: 'Crane Clearance Scenario',
          heading: 'Crane Clearance Gone Wrong — Scenario',
          videoDuration: '~2 minutes',
          videoDescription: 'Two versions: WRONG — operator lifts near power lines with no spotter, boom drifts toward line. RIGHT — pre-task planning, 10-foot danger zone marked, dedicated spotter with radio calls "10 feet... clear."',
          videoNarration: '"The majority of overhead line fatalities involving cranes are not caused by inexperienced operators. They happen to experienced workers on familiar sites. Familiarity creates complacency."',
        },
        {
          id: 's6-distances',
          type: 'stat',
          title: 'Minimum Approach Distances',
          heading: 'OSHA minimum approach distances from overhead lines',
          bodyHtml: `<div class="rounded-xl overflow-hidden border border-border">
            <div class="grid grid-cols-2 border-b border-border bg-bg-sidebar font-medium">
              <div class="p-3">Voltage Level</div><div class="p-3">Minimum Distance</div>
            </div>
            <div class="grid grid-cols-2 border-b border-border"><div class="p-3">Up to 50 kV</div><div class="p-3 font-mono font-medium">10 feet</div></div>
            <div class="grid grid-cols-2 border-b border-border"><div class="p-3">50–200 kV</div><div class="p-3 font-mono font-medium">15 feet</div></div>
            <div class="grid grid-cols-2 border-b border-border"><div class="p-3">200–350 kV</div><div class="p-3 font-mono font-medium">20 feet</div></div>
            <div class="grid grid-cols-2 border-b border-border"><div class="p-3">350–500 kV</div><div class="p-3 font-mono font-medium">25 feet</div></div>
            <div class="grid grid-cols-2 border-b border-border"><div class="p-3">500–750 kV</div><div class="p-3 font-mono font-medium">35 feet</div></div>
            <div class="grid grid-cols-2 bg-primary/10 border-l-4 border-l-primary"><div class="p-3 font-medium">Unknown voltage</div><div class="p-3 font-mono font-medium">10 feet minimum</div></div>
          </div>`,
          statCards: [
            { value: '10 ft', label: 'The 10-foot rule applies to ALL overhead lines', sublabel: 'Distribution lines on neighborhood utility poles are typically 4–35kV — inside the 10-foot zone, they will kill you.' },
          ],
        },
        {
          id: 's6-planning',
          type: 'slide',
          title: 'Planning Work Near Lines',
          heading: 'Before working near overhead power lines',
          bodyHtml: `<div class="space-y-4">
            <div class="flex gap-4 items-start"><div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-medium shrink-0">1</div><div><strong>SURVEY</strong><br/>Walk the site. Identify every overhead line. Mark locations on the site plan.</div></div>
            <div class="flex gap-4 items-start"><div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-medium shrink-0">2</div><div><strong>CONTACT THE UTILITY</strong><br/>Request de-energization or line insulation if work must occur within the clearance zone.</div></div>
            <div class="flex gap-4 items-start"><div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-medium shrink-0">3</div><div><strong>ESTABLISH THE DANGER ZONE</strong><br/>Mark a no-equipment zone with cones, tape, or barriers at the required clearance distance.</div></div>
            <div class="flex gap-4 items-start"><div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-medium shrink-0">4</div><div><strong>ASSIGN A SPOTTER</strong><br/>One person — not the operator — whose only job is to watch clearance distances.</div></div>
            <div class="flex gap-4 items-start"><div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-medium shrink-0">5</div><div><strong>BRIEF EVERY OPERATOR</strong><br/>Everyone working near lines gets a pre-task brief before work starts.</div></div>
          </div>`,
        },
        {
          id: 's6-contact',
          type: 'slide',
          title: 'If Contact Occurs',
          heading: 'If equipment contacts an overhead line',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 rounded-xl border-2 border-primary bg-primary/5">
              <h3 class="font-medium text-lg mb-4">IF YOU ARE THE OPERATOR:</h3>
              <ol class="space-y-3">
                <li><strong>1. STAY IN THE CAB</strong><br/><span class="text-text-light">You are safest inside.</span></li>
                <li><strong>2. WARN BYSTANDERS</strong><br/><span class="text-text-light">Use the horn. Shout. Signal everyone to stay away.</span></li>
                <li><strong>3. CALL 911</strong><br/><span class="text-text-light">Contact emergency services immediately.</span></li>
                <li><strong>4. WAIT</strong><br/><span class="text-text-light">Stay in the cab until the utility de-energizes and confirms safe.</span></li>
              </ol>
            </div>
            <div class="p-6 rounded-xl border-2 border-danger bg-danger/5">
              <h3 class="font-medium text-lg mb-4">IF YOU ARE A BYSTANDER:</h3>
              <ol class="space-y-3">
                <li><strong>1. DO NOT TOUCH</strong><br/><span class="text-text-light">The entire machine is energized.</span></li>
                <li><strong>2. STAY BACK — FAR BACK</strong><br/><span class="text-text-light">Step potential can electrocute you 30+ feet away.</span></li>
                <li><strong>3. CLEAR THE AREA</strong><br/><span class="text-text-light">Move everyone away.</span></li>
                <li><strong>4. CALL 911</strong><br/><span class="text-text-light">Do not assume someone else called.</span></li>
              </ol>
            </div>
          </div>`,
        },
        {
          id: 's6-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 6 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('What is the minimum required clearance from all overhead lines where voltage is unknown?', [
              ['3 feet', false], ['6 feet', false], ['10 feet', true], ['25 feet', false],
            ], 'Correct. The 10-foot rule applies when voltage is unknown.', 'The minimum is 10 feet when voltage is unknown.'),
            q('A crane boom contacts an overhead power line. What should the operator do FIRST?', [
              ['Immediately exit the cab', false],
              ['Use crane controls to swing away', false],
              ['Stay in the cab and warn bystanders to stay away', true],
              ['Shut down the engine', false],
            ], 'Correct — and counterintuitive. Exiting the cab creates a path to ground through your body. Stay in the cab.', 'Stay in the cab. Exiting creates a path to ground through your body.'),
            q('Before work begins near overhead power lines, which step comes FIRST?', [
              ['Establish the danger zone with barriers', false],
              ['Assign a spotter', false],
              ['Brief the crane operator', false],
              ['Survey the site to identify all overhead lines', true],
            ], 'Correct. You can\'t plan around what you don\'t know is there.', 'Survey the site first to identify all overhead lines.'),
          ],
        },
      ],
    },

    // SECTION 7: EXTENSION CORDS
    {
      id: 'section-7',
      title: 'Extension Cords & Temporary Wiring',
      shortTitle: 'Cords',
      icon: '🔗',
      screens: [
        {
          id: 's7-cord-rules',
          type: 'slide',
          title: 'Extension Cord Rules',
          heading: 'Extension cord rules — do\'s and don\'ts',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-5 rounded-xl bg-success/5 border border-success/20">
              <h3 class="font-medium text-lg mb-3 text-success">✅ DO:</h3>
              <ul class="space-y-2 text-sm">
                <li>Use outdoor-rated (W, WA, WJ) cords</li>
                <li>Use 3-prong grounded cords</li>
                <li>Inspect before each use</li>
                <li>Run overhead or through protective covers</li>
                <li>Use a cord rated for the tool's amperage</li>
                <li>Coil cords properly when storing</li>
                <li>Replace damaged cords immediately</li>
              </ul>
            </div>
            <div class="p-5 rounded-xl bg-danger/5 border border-danger/20">
              <h3 class="font-medium text-lg mb-3 text-danger">❌ NEVER:</h3>
              <ul class="space-y-2 text-sm">
                <li>Use indoor cords outdoors</li>
                <li>Remove the ground prong</li>
                <li>Use a cord with ANY insulation damage</li>
                <li>Run under doors, rugs, or over sharp edges</li>
                <li>Overload with multiple high-draw tools</li>
                <li>Wrap tightly around objects</li>
                <li>Repair with electrical tape</li>
              </ul>
            </div>
          </div>`,
        },
        {
          id: 's7-video-mistakes',
          type: 'video',
          title: 'Common Cord Mistakes',
          heading: 'Common Cord Mistakes — Scenario',
          videoDuration: '~90 seconds',
          videoDescription: 'A walkthrough showing 5 common extension cord mistakes with on-screen labels: 1) Indoor cord outdoors, 2) Daisy-chaining, 3) Cord under a doorway, 4) Tape repair, 5) Yanking by the cord instead of the plug. Each shown with the correct alternative.',
          videoNarration: '"These five mistakes happen every day on job sites across the country. Each one seems minor. None of them are."',
        },
        {
          id: 's7-gauge',
          type: 'slide',
          title: 'Cord Length & Gauge',
          heading: 'Choosing the right cord — length and gauge',
          bodyHtml: `<div class="space-y-4">
            <p>Longer cords have more resistance, causing voltage drop. Longer runs require heavier (lower AWG number) wire.</p>
            <div class="rounded-xl overflow-hidden border border-border">
              <div class="grid grid-cols-3 border-b border-border bg-bg-sidebar font-medium text-sm">
                <div class="p-3">Distance</div><div class="p-3">Tool Draw</div><div class="p-3">Min Gauge</div>
              </div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3">Up to 25 ft</div><div class="p-3">0–2 amps</div><div class="p-3 font-mono">18 AWG</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3">Up to 25 ft</div><div class="p-3">10–15 amps</div><div class="p-3 font-mono">14 AWG</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3">25–50 ft</div><div class="p-3">10–15 amps</div><div class="p-3 font-mono">14 AWG</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3">50–100 ft</div><div class="p-3">10–15 amps</div><div class="p-3 font-mono">12 AWG</div></div>
              <div class="grid grid-cols-3 text-sm"><div class="p-3">100–150 ft</div><div class="p-3">10–15 amps</div><div class="p-3 font-mono">10 AWG</div></div>
            </div>
            <p class="text-sm text-text-light">Remember: Lower AWG number = thicker wire = more capacity</p>
          </div>`,
          statCards: [
            { value: '10 AWG', label: 'Running more than 100 feet?', sublabel: 'Use 10 AWG minimum. Undersized cords cause overheating, voltage drop, and fire risk.' },
          ],
        },
        {
          id: 's7-temp-wiring',
          type: 'slide',
          title: 'Temporary Wiring Requirements',
          heading: 'Temporary wiring — OSHA requirements',
          bodyHtml: `<div class="space-y-4">
            <p>Under OSHA 1926.405, temporary wiring must:</p>
            <ul class="list-disc pl-6 space-y-2">
              <li>Originate from an approved distribution panel or center</li>
              <li>Be removed immediately when its purpose is complete</li>
              <li>Use grounding-type receptacles only</li>
              <li>Have all lamps protected from contact or breakage</li>
              <li>Not be spliced between the panel and the first outlet</li>
            </ul>
            <div class="p-4 rounded-xl bg-danger/5 border border-danger/20 mt-4">
              <p class="font-medium text-danger">Common violation:</p>
              <p class="text-sm">Running temporary wiring and then drywall-ing over it, burying it in concrete, or leaving it in place. This is a citation-level OSHA violation and a fire hazard.</p>
            </div>
          </div>`,
        },
        {
          id: 's7-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 7 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('A worker needs to run a 100-foot cord to power a 12-amp saw. What minimum wire gauge should they use?', [
              ['18 AWG', false], ['16 AWG', false], ['14 AWG', false], ['12 AWG', true],
            ], 'Right. For 50–100 feet with a 10–15 amp tool, 12 AWG is the minimum.', '12 AWG is the minimum for 50–100 foot runs at 10–15 amps.'),
            q('Which of the following is PROHIBITED when using extension cords on a construction site?', [
              ['Running the cord overhead between two poles', false],
              ['Using an outdoor-rated cord in wet conditions', false],
              ['Using a 3-prong grounded cord', false],
              ['Connecting multiple extension cords in series (daisy-chaining)', true],
            ], 'Correct. Daisy-chaining extension cords is prohibited — it creates excessive resistance and fire risk.', 'Daisy-chaining extension cords is prohibited on construction sites.'),
            q('A cord has a small cut on the outer jacket, but the inner wires appear okay. What should the worker do?', [
              ['Wrap with electrical tape and continue', false],
              ['Note it in the site log', false],
              ['Only use for low-amp tools', false],
              ['Remove from service and replace it immediately', true],
            ], 'Correct. Any damage to a cord\'s insulation means immediate removal from service.', 'Any cord damage means immediate removal from service. Tape is not a repair.'),
          ],
        },
      ],
    },

    // SECTION 8: PPE
    {
      id: 'section-8',
      title: 'Electrical PPE',
      shortTitle: 'PPE',
      icon: '🧤',
      screens: [
        {
          id: 's8-hierarchy',
          type: 'slide',
          title: 'Hierarchy of Controls',
          heading: 'PPE is the last resort, not the first',
          bodyHtml: `<div class="space-y-1">
            <div class="p-4 rounded-t-xl bg-success text-white text-center"><strong>ELIMINATION</strong><br/><span class="text-sm">De-energize the circuit — most effective</span></div>
            <div class="p-4 bg-success/80 text-white text-center"><strong>SUBSTITUTION</strong><br/><span class="text-sm">Battery-powered tools instead</span></div>
            <div class="p-4 bg-primary/80 text-white text-center"><strong>ENGINEERING CONTROLS</strong><br/><span class="text-sm">GFCIs, barriers, interlocks</span></div>
            <div class="p-4 bg-primary text-white text-center"><strong>ADMINISTRATIVE CONTROLS</strong><br/><span class="text-sm">LOTO procedures, training, permits</span></div>
            <div class="p-4 rounded-b-xl bg-danger text-white text-center"><strong>PPE</strong><br/><span class="text-sm">Gloves, arc flash suits, face shields — LEAST EFFECTIVE, LAST RESORT</span></div>
          </div>`,
        },
        {
          id: 's8-gloves',
          type: 'slide',
          title: 'Rubber Insulating Gloves',
          heading: 'Voltage-rated rubber insulating gloves',
          bodyHtml: `<div class="space-y-4">
            <div class="rounded-xl overflow-hidden border border-border">
              <div class="grid grid-cols-3 border-b border-border bg-bg-sidebar font-medium text-sm">
                <div class="p-3">Class</div><div class="p-3">Max Use Voltage</div><div class="p-3">Color</div>
              </div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3 font-mono">00</div><div class="p-3">500V AC</div><div class="p-3">Beige</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3 font-mono">0</div><div class="p-3">1,000V AC</div><div class="p-3">Red</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3 font-mono">1</div><div class="p-3">7,500V AC</div><div class="p-3">White</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3 font-mono">2</div><div class="p-3">17,000V AC</div><div class="p-3">Yellow</div></div>
              <div class="grid grid-cols-3 border-b border-border text-sm"><div class="p-3 font-mono">3</div><div class="p-3">26,500V AC</div><div class="p-3">Green</div></div>
              <div class="grid grid-cols-3 text-sm"><div class="p-3 font-mono">4</div><div class="p-3">36,000V AC</div><div class="p-3">Orange</div></div>
            </div>
            <h3 class="font-medium">Inspection — before every use:</h3>
            <ol class="list-decimal pl-6 space-y-1 text-sm">
              <li>Roll the cuff toward fingers to trap air</li>
              <li>Squeeze trapped air and check for holes or distortion</li>
              <li>Inspect entire surface for cuts, cracks, or brittleness</li>
              <li>If any defect is found — remove from service</li>
            </ol>
          </div>`,
          statCards: [
            { value: 'ALWAYS', label: 'Wear leather protectors OVER rubber insulating gloves', sublabel: 'Rubber gloves alone are too easily damaged by sharp edges and tools.' },
          ],
        },
        {
          id: 's8-video-ppe',
          type: 'video',
          title: 'Inspecting & Donning PPE',
          heading: 'Inspecting and Donning Electrical PPE',
          videoDuration: '~2 minutes',
          videoDescription: 'A qualified electrician demonstrates the full PPE sequence: 1) Check glove class vs voltage, 2) Air-inflation glove test, 3) Rubber gloves then leather protectors, 4) Class E hard hat, 5) Arc flash face shield, 6) Final check — nothing loose, rings removed.',
          videoNarration: '"PPE only works when it\'s the right PPE, worn correctly, in good condition. The two minutes it takes to inspect and properly don your gear is the two minutes that saves your life."',
        },
        {
          id: 's8-additional-ppe',
          type: 'slide',
          title: 'Additional PPE',
          heading: 'Electrical PPE beyond gloves',
          bodyHtml: `<div class="space-y-5">
            <div class="p-4 rounded-xl bg-white border border-border">
              <h3 class="font-medium">Class E Hard Hat</h3>
              <p class="text-sm text-text-light">Rated to 20,000 volts. Look for the Class E label inside. Class G (2,200V) is not adequate for most construction electrical work.</p>
            </div>
            <div class="p-4 rounded-xl bg-white border border-border">
              <h3 class="font-medium">Arc Flash Face Shield</h3>
              <p class="text-sm text-text-light">Rated in cal/cm². Rating must match the arc flash hazard level. Regular safety glasses are NOT arc flash rated.</p>
            </div>
            <div class="p-4 rounded-xl bg-white border border-border">
              <h3 class="font-medium">Dielectric Boots</h3>
              <p class="text-sm text-text-light">Rubber-soled, insulating footwear. Protects against step potential and contact with energized surfaces underfoot.</p>
            </div>
            <div class="p-4 rounded-xl bg-white border border-border">
              <h3 class="font-medium">Insulated Tools</h3>
              <p class="text-sm text-text-light">Hand tools rated for specific voltage levels (typically 1,000V). Identified by the double-triangle IEC symbol.</p>
            </div>
          </div>`,
        },
        {
          id: 's8-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 8 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('In the hierarchy of controls, where does PPE fall?', [
              ['First — worn before approaching any electrical work', false],
              ['Second — after engineering controls', false],
              ['Third — alongside administrative controls', false],
              ['Last — PPE is the final line of defense', true],
            ], 'Correct. PPE is the least effective control. Always try to eliminate the hazard first.', 'PPE is the last resort — the least effective control in the hierarchy.'),
            q('What hard hat class is required where electrical hazards are present?', [
              ['Class A', false], ['Class B', false], ['Class E', true], ['Class G', false],
            ], 'Right. Class E is rated to 20,000 volts. Class G is only 2,200V — inadequate for most construction work.', 'Class E (Electrical) hard hats are rated to 20,000 volts.'),
            q('Before using rubber insulating gloves, you should:', [
              ['Wipe them with a dry cloth', false],
              ['Soak them in water to check for leaks', false],
              ['Roll the cuff to trap air and squeeze to check for holes', true],
              ['Verify the color matches the job voltage', false],
            ], 'Correct. The air-inflation test is the standard pre-use inspection method.', 'Roll the cuff to trap air, squeeze, and check for holes — the air-inflation test.'),
          ],
        },
      ],
    },

    // SECTION 9: EMERGENCIES
    {
      id: 'section-9',
      title: 'Electrical Emergencies',
      shortTitle: 'Emergencies',
      icon: '🚨',
      screens: [
        {
          id: 's9-first-rule',
          type: 'slide',
          title: 'The First Rule',
          heading: 'Do NOT touch them',
          bodyHtml: `<div class="space-y-4">
            <p>If someone is being electrocuted, every instinct you have will tell you to grab them and pull them away. <strong>You must override that instinct.</strong></p>
            <p>If the person is still in contact with an energized source, touching them will electrocute you. You will become a victim.</p>
            <p class="font-medium">Every year, bystanders are killed trying to rescue electrical shock victims by touching them.</p>
          </div>`,
          statCards: [
            { value: 'STOP', label: 'If the person is still in contact with a live source', sublabel: 'DO NOT TOUCH THEM. Call out for help and disconnect the power first.' },
          ],
        },
        {
          id: 's9-video-emergency',
          type: 'video',
          title: 'Emergency Response Scenario',
          heading: 'Emergency Response — Correct vs. Wrong',
          videoDuration: '~2.5 minutes',
          videoDescription: 'Two versions played side by side: WRONG — Worker B grabs electrocuted Worker A and is also shocked. RIGHT — Worker B stops, shouts "Power off!", Worker C disconnects breaker, confirmed safe, then approach, CPR, call 911.',
          videoNarration: '"The most dangerous moment in an electrical emergency is the first three seconds — when instinct says \'grab him\' and training says \'stop.\' This is why you practice this now, before the emergency."',
        },
        {
          id: 's9-steps',
          type: 'slide',
          title: 'Step-by-Step Response',
          heading: 'Electrical emergency response — step by step',
          bodyHtml: `<div class="space-y-4">
            <div class="flex gap-4 items-start p-4 rounded-xl bg-primary/5 border border-primary/20">
              <div class="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-medium shrink-0">1</div>
              <div><strong>DON'T TOUCH</strong><br/><span class="text-text-light">If in contact with source — do not touch. Call out for help immediately.</span></div>
            </div>
            <div class="flex gap-4 items-start p-4 rounded-xl bg-primary/5 border border-primary/20">
              <div class="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-medium shrink-0">2</div>
              <div><strong>DISCONNECT POWER</strong><br/><span class="text-text-light">Shut off the breaker, unplug the cord, or use a dry non-conductive object to separate the victim.</span></div>
            </div>
            <div class="flex gap-4 items-start p-4 rounded-xl bg-danger/5 border border-danger/20">
              <div class="w-10 h-10 rounded-full bg-danger text-white flex items-center justify-center font-medium shrink-0">3</div>
              <div><strong>CALL 911</strong><br/><span class="text-text-light">Do this now — do not wait to assess the victim first.</span></div>
            </div>
            <div class="flex gap-4 items-start p-4 rounded-xl bg-success/5 border border-success/20">
              <div class="w-10 h-10 rounded-full bg-success text-white flex items-center justify-center font-medium shrink-0">4</div>
              <div><strong>ASSESS</strong><br/><span class="text-text-light">Once power is confirmed OFF, approach. Check responsiveness: tap and shout "Are you okay?"</span></div>
            </div>
            <div class="flex gap-4 items-start p-4 rounded-xl bg-success/5 border border-success/20">
              <div class="w-10 h-10 rounded-full bg-success text-white flex items-center justify-center font-medium shrink-0">5</div>
              <div><strong>BEGIN CPR IF NEEDED</strong><br/><span class="text-text-light">If unresponsive and not breathing normally, begin CPR immediately.</span></div>
            </div>
            <div class="flex gap-4 items-start p-4 rounded-xl bg-success/5 border border-success/20">
              <div class="w-10 h-10 rounded-full bg-success text-white flex items-center justify-center font-medium shrink-0">6</div>
              <div><strong>USE AED IF AVAILABLE</strong><br/><span class="text-text-light">Know where your site's AED is located BEFORE an emergency happens.</span></div>
            </div>
          </div>`,
        },
        {
          id: 's9-signs',
          type: 'slide',
          title: 'Signs of Electrical Injury',
          heading: 'Signs of electrical injury to watch for',
          bodyHtml: `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-5 rounded-xl bg-danger/5 border border-danger/20">
              <h3 class="font-medium mb-3 text-danger">Immediate Signs:</h3>
              <ul class="space-y-1 text-sm">
                <li>Burns at entry and exit points</li>
                <li>Unconsciousness or confusion</li>
                <li>Irregular heartbeat or cardiac arrest</li>
                <li>Muscle pain, contractions, or tremors</li>
                <li>Breathing difficulty</li>
              </ul>
            </div>
            <div class="p-5 rounded-xl bg-primary/5 border border-primary/20">
              <h3 class="font-medium mb-3 text-primary-dark">Delayed Signs (hours to days):</h3>
              <ul class="space-y-1 text-sm">
                <li>Numbness or tingling in extremities</li>
                <li>Memory loss or difficulty concentrating</li>
                <li>Personality or mood changes</li>
                <li>Kidney damage from muscle breakdown</li>
                <li>Arrhythmias developing after initial treatment</li>
              </ul>
            </div>
          </div>`,
          statCards: [
            { value: 'ALL', label: 'ALL electrical shock victims must receive medical evaluation', sublabel: 'Regardless of how they feel. Internal injuries can be invisible and life-threatening.' },
          ],
        },
        {
          id: 's9-cpr',
          type: 'slide',
          title: 'CPR & AED',
          heading: 'CPR and AED use after electrical shock',
          bodyHtml: `<div class="space-y-4">
            <p><strong>Ventricular fibrillation</strong> — the most common fatal result of electrical shock. CPR maintains blood flow while an AED resets the heart's rhythm.</p>
            <h3 class="font-medium text-lg">For bystanders without medical training:</h3>
            <ol class="list-decimal pl-6 space-y-2">
              <li>Call 911 immediately</li>
              <li>Begin chest compressions — 100–120 per minute, hard and fast, center of the chest</li>
              <li>If an AED is available, attach it and follow its audio/visual instructions exactly</li>
              <li>Continue CPR until EMS arrives or the person begins breathing normally</li>
            </ol>
            <p class="font-medium mt-4">Every minute without CPR reduces survival by ~10%.</p>
          </div>`,
          statCards: [
            { value: 'AED', label: 'Know your AED location', sublabel: 'Before your next shift, find the nearest AED. In a cardiac emergency, you will not have time to look.' },
          ],
        },
        {
          id: 's9-quiz',
          type: 'quiz',
          title: 'Knowledge Check',
          quizLabel: 'Section 9 — Knowledge Check',
          isGraded: true,
          quizQuestions: [
            q('A coworker is being electrocuted — still touching a live wire. What is your FIRST action?', [
              ['Grab them and pull them away', false],
              ['Throw water on the wire', false],
              ['Disconnect the power or use a non-conductive object to separate them', true],
              ['Start CPR immediately', false],
            ], 'Correct. Break the circuit safely first — disconnect power or use a dry non-conductive object.', 'Do not touch the victim. First disconnect power or separate them with a non-conductive object.'),
            q('After safely disconnecting power, the victim is unresponsive and not breathing. You should:', [
              ['Place them in recovery position and wait for EMS', false],
              ['Give water and keep them warm', false],
              ['Wait for a trained first responder', false],
              ['Begin CPR immediately and use an AED if available', true],
            ], 'Correct. Begin CPR immediately — every minute without CPR reduces survival by ~10%.', 'Begin CPR immediately. Every minute without CPR reduces survival by approximately 10%.'),
            q('A worker receives a shock but seems alert and says they feel fine. Correct action?', [
              ['Monitor them through the shift', false],
              ['Document the incident and let them return to work', false],
              ['Apply first aid to visible burns only', false],
              ['Require an immediate medical evaluation regardless of how they feel', true],
            ], 'Correct. Internal injuries can be invisible and delayed. All shock victims need medical evaluation.', 'All shock victims must be medically evaluated, even if they feel fine.'),
          ],
        },
      ],
    },
  ],

  // FINAL ASSESSMENT — 20 questions
  finalAssessment: [
    q('What does GFCI stand for?', [['General Fault Current Indicator', false], ['Ground Fault Circuit Interrupter', true], ['Grounded Flow Control Interface', false], ['General Field Current Insulator', false]], 'Ground Fault Circuit Interrupter.'),
    q('Current — not voltage — is what kills. At what level does ventricular fibrillation begin?', [['1 mA', false], ['10 mA', false], ['50 mA', false], ['100–200 mA', true]], '100–200 milliamps causes fatal ventricular fibrillation.'),
    q('A GFCI trips at what current imbalance?', [['1 mA', false], ['5 mA', true], ['20 mA', false], ['50 mA', false]], '5 milliamps.'),
    q('How fast does a GFCI shut off power?', [['1 second', false], ['1/4 second', false], ['1/40 second', true], ['5 seconds', false]], '1/40 of a second.'),
    q('What is the minimum safe distance from an overhead line of unknown voltage?', [['3 feet', false], ['6 feet', false], ['10 feet', true], ['20 feet', false]], '10 feet.'),
    q('OSHA\'s construction electrical standard is:', [['1910 Subpart S', false], ['1926 Subpart K', true], ['1926 Subpart P', false], ['NFPA 70E', false]], '29 CFR 1926 Subpart K.'),
    q('What is the final step of LOTO before starting work?', [['Apply padlock', false], ['Notify employees', false], ['Shut down equipment', false], ['Verify zero energy', true]], 'Verify zero energy by attempting to start the equipment.'),
    q('A tag without a lock provides:', [['Full protection', false], ['Warning only', true], ['Legal protection', false], ['Same as a lock', false]], 'Warning only. A tag cannot physically prevent re-energization.'),
    q('Arc flash temperatures can exceed:', [['1,000°F', false], ['5,000°F', false], ['15,000°F', false], ['35,000°F', true]], '35,000°F — four times hotter than the sun\'s surface.'),
    q('Wet skin resistance drops to approximately:', [['50,000 ohms', false], ['10,000 ohms', false], ['1,000 ohms', true], ['100 ohms', false]], 'About 1,000 ohms — 100x lower than dry skin.'),
    q('What class hard hat is required for electrical hazards?', [['Class A', false], ['Class B', false], ['Class E', true], ['Class G', false]], 'Class E — rated to 20,000 volts.'),
    q('A coworker is being electrocuted. Your first action?', [['Grab and pull them away', false], ['Start CPR', false], ['Disconnect power safely', true], ['Throw water', false]], 'Disconnect power or separate them with a non-conductive object.'),
    q('What fire extinguisher class for electrical fires?', [['Class A', false], ['Class B', false], ['Class C', true], ['Class D', false]], 'Class C — rated for electrical fires.'),
    q('How many locks for 3 workers doing LOTO on the same equipment?', [['1', false], ['2', false], ['3', true], ['Depends on supervisor', false]], 'Three — one personal lock from each worker.'),
    q('Which is NOT a type of GFCI protection?', [['GFCI outlet', false], ['GFCI circuit breaker', false], ['GFCI extension cord', false], ['GFCI voltage regulator', true]], 'GFCI voltage regulator is not a real product.'),
    q('Who may remove a worker\'s personal LOTO padlock?', [['Supervisor', false], ['Safety officer', false], ['Any electrician', false], ['Only the worker who placed it', true]], 'Only the worker who placed the lock may remove it.'),
    q('Retaliation for reporting safety hazards is:', [['Legal with documentation', false], ['A gray area', false], ['Illegal under Section 11(c)', true], ['Legal after 30 days', false]], 'Illegal under Section 11(c) of the OSH Act.'),
    q('All electrical shock victims should:', [['Rest for 10 minutes', false], ['Receive medical evaluation', true], ['Apply bandages and return to work', false], ['Document and continue', false]], 'Receive an immediate medical evaluation.'),
    q('For a 100-foot cord at 12 amps, minimum gauge is:', [['18 AWG', false], ['16 AWG', false], ['14 AWG', false], ['12 AWG', true]], '12 AWG for 50–100 feet at 10–15 amps.'),
    q('PPE falls where in the hierarchy of controls?', [['First', false], ['Second', false], ['Third', false], ['Last', true]], 'Last — PPE is the least effective control, a last resort.'),
  ],
};

// Helper to flatten all screens
export function getAllScreens(): { sectionIndex: number; screenIndex: number; screen: Screen; section: Section }[] {
  const result: { sectionIndex: number; screenIndex: number; screen: Screen; section: Section }[] = [];
  courseData.sections.forEach((section, si) => {
    section.screens.forEach((screen, sci) => {
      result.push({ sectionIndex: si, screenIndex: sci, screen, section });
    });
  });
  return result;
}

export function getTotalScreenCount(): number {
  return courseData.sections.reduce((acc, s) => acc + s.screens.length, 0);
}

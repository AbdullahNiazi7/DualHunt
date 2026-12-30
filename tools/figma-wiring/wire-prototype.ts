// DualHunt wiring: names the 19 screen frames and adds click-to-navigate prototype links.
const F = {
  S0: '5:2', A1: '5:170', R1: '5:597', R2: '5:978', R3: '5:1403', R4: '5:1860', R5: '5:2204', R6: '5:2628',
  C0: '5:3057', C1: '5:3212', C2: '5:3371', C3: '5:3543', C4: '5:3686', C5: '5:3829',
  F1: '5:3906', F2: '5:4292', F3: '5:4687', F4: '5:4970', F5: '5:5266'
};
const NAMES = {
  S0: 'S0 Start', A1: 'A1 Admin', R1: 'R1 Jobs', R2: 'R2 New job', R3: 'R3 Ranked candidates', R4: 'R4 Candidate report',
  R5: 'R5 Compare candidates', R6: 'R6 Rubric editor', C0: 'C0 Job page and application', C1: 'C1 Invite and consent',
  C2: 'C2 Mic check', C3: 'C3 Interview', C4: 'C4 Done', C5: 'C5 Phone', F1: 'F1 Knowledge base', F2: 'F2 Leads',
  F3: 'F3 Lead workspace', F4: 'F4 Approval inbox', F5: 'F5 Conversation thread'
};
const DARK = ['A1', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'F1', 'F2', 'F3', 'F4', 'F5'];
const SIDEBAR = [['DualHunt', 'S0'], ['Jobs', 'R1'], ['New job', 'R2'], ['Candidates', 'R3'], ['Candidate report', 'R4'],
  ['Knowledge base', 'F1'], ['Leads', 'F2'], ['Lead workspace', 'F3'], ['Approval inbox', 'F4'],
  ['Reports and audit', 'A1'], ['Candidate view', 'C1']];
// [screen, exact text, target]; every match of the text in that screen becomes a link
const LINKS = [
  ['S0', 'Sign in', 'R1'], ['S0', 'Recruiter', 'R1'], ['S0', 'Candidate', 'C1'], ['S0', 'Freelancer or agency', 'F1'], ['S0', 'Admin', 'A1'],
  ['R1', 'Junior backend developer', 'R3'], ['R1', 'UI/UX designer', 'R3'], ['R1', 'QA intern', 'R2'],
  ['R1', '5 interviews ready to review', 'R3'], ['R1', '2 candidates flagged', 'R4'], ['R1', 'QA intern rubric is a draft', 'R2'],
  ['R1', 'Name-swap check due', 'A1'],
  ['R2', 'Save draft', 'R1'], ['R2', 'Publish and start screening', 'R3'], ['R2', 'Rubric v1', 'R6'],
  ['R3', 'Edit weights', 'R2'], ['R3', 'Interviewed 2', 'R5'],
  ['R3', 'Ayesha R.', 'R4'], ['R3', 'Hamza K.', 'R4'], ['R3', 'Sana M.', 'R4'], ['R3', 'Bilal A.', 'R4'], ['R3', 'Zara T.', 'R4'],
  ['R3', 'Hira N.', 'R4'], ['R3', 'Omar F.', 'R4'], ['R3', 'Danish T.', 'R4'],
  ['R4', 'Back to list', 'R3'],
  ['R5', 'Back to list', 'R3'], ['R5', 'Ayesha R.', 'R4'], ['R5', 'Sana M.', 'R4'], ['R5', 'Hamza K.', 'R4'], ['R5', 'Open full reports', 'R4'],
  ['R6', 'Back to job', 'R2'],
  ['C0', 'Send application', 'C1'],
  ['C1', 'Continue to mic check', 'C2'],
  ['C2', 'Back', 'C1'], ['C2', 'Start interview', 'C3'],
  ['C3', "I'm ready, start answering", 'C4'],
  ['C4', 'Back to start', 'S0'],
  ['F1', 'Go to leads', 'F2'],
  ['F2', 'Brightlane Logistics', 'F3'], ['F2', 'Greenfield Clinics', 'F3'], ['F2', 'Harbor Foods', 'F3'], ['F2', 'Atlas Print Shop', 'F3'],
  ['F2', 'Nova Tutors', 'F3'], ['F2', 'Kite Courier', 'F3'], ['F2', 'Answer their reply', 'F4'], ['F2', 'Review draft', 'F3'],
  ['F2', 'Fix in inbox', 'F4'], ['F2', 'Open lead', 'F3'], ['F2', 'Add role', 'F3'], ['F2', 'Add details', 'F3'],
  ['F3', 'All leads', 'F2'], ['F3', 'Draft outreach', 'F4'],
  ['F4', 'Greenfield Clinics', 'F5'], ['F4', 'Agent rules', 'F1'],
  ['F5', 'Lead workspace', 'F3']
];
for (const s of DARK) for (const [t, to] of SIDEBAR) LINKS.push([s, t, to]);

const norm = s => s.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();

// The clickable layer: the nearest frame or group around the text, if it is small (a button or link), else the text itself.
function hotspot(text, screen) {
  let n = text.parent;
  while (n && n.id !== screen.id) {
    if ((n.type === 'FRAME' || n.type === 'GROUP' || n.type === 'INSTANCE') && n.width < 760 && n.height < 140) return n;
    if (n.width >= 760 || n.height >= 140) break;
    n = n.parent;
  }
  return text;
}


  const frames = {};
  for (const k in F) {
    const node = await figma.getNodeByIdAsync(F[k]);
    if (!node) throw new Error('Could not find frame ' + k + ' (' + F[k] + ')');
    node.name = NAMES[k];
    frames[k] = node;
  }
  let made = 0;
  const missing = [];
  const done = new Set();
  for (const [s, t, to] of LINKS) {
    const screen = frames[s];
    const texts = screen.findAll(n => n.type === 'TEXT' && norm(n.characters) === norm(t));
    if (!texts.length) { missing.push(s + ': ' + t); continue; }
    for (const tx of texts) {
      const hit = hotspot(tx, screen);
      if (done.has(hit.id)) continue;
      done.add(hit.id);
      await hit.setReactionsAsync([{
        trigger: { type: 'ON_CLICK' },
        actions: [{ type: 'NODE', destinationId: frames[to].id, navigation: 'NAVIGATE', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 }, preserveScrollPosition: false }]
      }]);
      made++;
    }
  }
  const page = frames.S0.parent;
  page.flowStartingPoints = [
    { nodeId: frames.S0.id, name: 'DualHunt (start here)' },
    { nodeId: frames.C0.id, name: 'Candidate applies' },
    { nodeId: frames.F1.id, name: 'Freelancer client hunting' }
  ];
  print('DualHunt: named 19 frames, added ' + made + ' links.' + (missing.length ? ' Not found: ' + missing.join('; ') : ''));

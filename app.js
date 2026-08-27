const states = {
  marketing: {
    dept: 'Marketing', name: '“New patron”',
    question: 'What event makes a household “new,” what lookback period applies, and which ticketing source is authoritative?',
    formula: 'Agree the qualifying event and lookback rule before build.', grain: 'Choose person vs household deliberately.', owner: 'Name one business metric owner.', cadence: 'Set the review rhythm to the decision.', source: 'Identify one authoritative source and reconciliation path.', sensitivity: 'Classify patron data before distribution.',
    decision: 'Can Marketing distinguish acquisition from reactivation and change channel investment accordingly?'
  },
  development: {
    dept: 'Development', name: '“Active donor”',
    question: 'Which gifts, pledge states, dates, and household relationships qualify someone as active for a given fundraising decision?',
    formula: 'Define qualifying gifts and status rules.', grain: 'Resolve individual vs household view.', owner: 'Assign one Development metric owner.', cadence: 'Align to campaign and stewardship rhythm.', source: 'Name the fundraising system of record.', sensitivity: 'Set access rules for donor data.',
    decision: 'Can Development focus stewardship and renewal effort using a definition everyone accepts?'
  },
  finance: {
    dept: 'Finance', name: '“Revenue”',
    question: 'Which revenue view is being requested - earned, contributed, recognized, cash received, or a decision-specific combination?',
    formula: 'State exactly which revenue components count.', grain: 'Define transaction, performance, campaign, or period.', owner: 'Assign Finance ownership for the metric definition.', cadence: 'Tie refresh to close and decision cadence.', source: 'Document ledger and sub-system reconciliation.', sensitivity: 'Apply financial-data access controls.',
    decision: 'Can leaders compare performance without mixing accounting definitions and operating views?'
  },
  education: {
    dept: 'Education', name: '“Engagement”',
    question: 'What behavior constitutes meaningful engagement across schooltime, digital learning, community programming, and repeat participation?',
    formula: 'Define the behavior before counting it.', grain: 'Choose learner, classroom, school, event, or household.', owner: 'Name the program metric owner.', cadence: 'Match the learning/program cycle.', source: 'Document registration and attendance sources.', sensitivity: 'Protect participant and youth-related data appropriately.',
    decision: 'Can Education distinguish reach from depth and decide which programs deserve more attention?'
  },
  operations: {
    dept: 'Operations', name: '“Performance health”',
    question: 'Which operational signals are leading indicators of a clean patron and event experience before a problem reaches the audience?',
    formula: 'Define a bounded set of leading signals.', grain: 'Set event, day, venue, or workflow level.', owner: 'Assign the operational decision owner.', cadence: 'Use a rhythm fast enough to intervene.', source: 'Reconcile operational systems and manual inputs.', sensitivity: 'Separate public, operational, and restricted fields.',
    decision: 'Can Operations see and act on risk early enough to change the event outcome?'
  }
};

const ids = ['metricDept','metricName','metricQuestion','metricFormula','metricGrain','metricOwner','metricCadence','metricSource','metricSensitivity','metricDecision'];
let token = 0;
function applyState(key, animate=true){
  const s = states[key]; if(!s) return; token += 1; const t = token;
  document.querySelectorAll('.dept-tabs [role="tab"]').forEach(btn => btn.setAttribute('aria-selected', String(btn.dataset.dept === key)));
  const card = document.querySelector('.metric-card');
  if(animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) card.classList.add('changing');
  const update = () => {
    if(t !== token) return;
    ids.forEach(id => { const k=id.replace('metric',''); const prop=k.charAt(0).toLowerCase()+k.slice(1); document.getElementById(id).textContent=s[prop]; });
    card.classList.remove('changing'); card.classList.add('resolved'); setTimeout(()=>card.classList.remove('resolved'),500);
  };
  animate ? setTimeout(update,150) : update();
}

document.querySelectorAll('.dept-tabs [role="tab"]').forEach(btn => btn.addEventListener('click',()=>applyState(btn.dataset.dept)));
document.getElementById('resetScore').addEventListener('click',()=>applyState('marketing'));

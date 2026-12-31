/* Real runs of the presenting agent, answers shortened. t = think, a = act, o = observe, s = stop, v = my opinion. */
{
  const RUNS = [
    ['Which stakeholder is least represented?', 'Which stakeholder is least represented here, and how could this system fail or negatively affect them?', [
      ['t', 'Asks for one tool.'],
      ['a', 'read_section("3.4 Limitations of the Interview")'],
      ['o', 'The section on who was, and was not, interviewed.'],
      ['t', 'Checks if this is enough evidence, then asks for one more tool.'],
      ['a', 'read_section("4.3 Ethical Risk Factors and Design Considerations")'],
      ['o', 'The section on social pressure, privacy and responsibility.'],
      ['s', 'The helpers and human coordinators, because they were not interviewed (Section 3.4). Repeated requests could pressure helpers, and location tracking could expose their routines. For coordinators, responsibility for errors and the workload are unresolved (Section 4.3).'],
      ['v', 'A good answer. It found both groups and the risks. It could also have mentioned the protections already in the design, such as declining privately and turning off location sharing.']]],
    ['What if a helper never finishes the task?', 'What happens if a helper accepts an urgent medication collection request but never completes it?', [
      ['t', 'Asks for three tools at once.'],
      ['a', 'read_section("4.4.3 Revised System Following the Stakeholder Interview")\nread_visual("V03")\nread_section("5.4.1 Homepage and Request Management")'],
      ['o', 'The text about the process, the flowchart itself, and the coordinator’s home page.', 'flow-revised', 'Revised flowchart (V03)'],
      ['t', 'Checks if this is enough evidence, and stops looking.'],
      ['s', 'The coordinator can follow every request and its status on a central board, and see which ones need attention. But the Project Book does not describe an automatic alert when a helper fails to finish an accepted task (Section 5.4.1).'],
      ['v', 'Correct. I never wrote about an automatic alert, and it said so instead of inventing one. It also understood from the interface that the coordinator follows up.']]],
    ['Which design decision was dropped?', 'Tell me about an earlier design decision that was changed or dropped, and why.', [
      ['t', 'Asks for one tool.'],
      ['a', 'read_section("4.2 Design Changes Following the Stakeholder Interview")'],
      ['o', 'The section with all its parts, from communication to the removal of reciprocal assistance.'],
      ['t', 'Checks if this is enough evidence, and stops looking.'],
      ['s', 'Reciprocal assistance was removed. The idea was that older adults could give something back and feel less dependent. The participant said “I get tired”, so it could have become another burden (Section 4.2.5).'],
      ['v', 'A good and correct answer, from one look in the right place.']]]
  ];
  const KIND = { t: ['think', 'Think'], a: ['act', 'Act'], o: ['observe', 'Observe'], s: ['stop', 'Stop and answer'], v: ['mine', 'My opinion'] };
  const el = (id) => document.getElementById(id);
  let run = 0, n = 0;
  el('asks').innerHTML = RUNS.map(([q], i) => `<button type="button" data-run="${i}">${q}</button>`).join('');
  function draw() {
    const steps = RUNS[run][2], now = steps[n][0] === 'v' ? 'mine' : KIND[steps[n][0]][0], ring = now === 'mine' ? 'stop' : now;
    document.querySelectorAll('[data-run]').forEach((b, i) => b.setAttribute('aria-pressed', i === run));
    document.querySelectorAll('#ring li').forEach((l) => { l.dataset.k === ring ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); });
    el('log').innerHTML = `<p class="q"><b>Question</b> ${RUNS[run][1]}</p>` + steps.slice(0, n + 1).map(([k, x, img, cap], i) => `<div class="st ${KIND[k][0]}${i === n ? ' now' : ''}"><b>${KIND[k][1]}</b>${k === 'a' ? `<code>${x}</code>` : `<p>${x}</p>`}${img ? `<button type="button" class="shot" data-img="images/${img}.webp" data-t="${cap}"><img src="images/${img}.webp" alt="${cap}"><span>Enlarge the flowchart</span></button>` : ''}</div>`).join('');
    el('back').setAttribute('aria-disabled', n === 0);
    el('on').setAttribute('aria-disabled', n === steps.length - 1);
  }
  el('back').onclick = () => { n = Math.max(0, n - 1); draw(); };
  el('on').onclick = () => { n = Math.min(RUNS[run][2].length - 1, n + 1); draw(); };
  el('asks').onclick = (e) => { const b = e.target.closest('[data-run]'); if (b) { run = Number(b.dataset.run); n = 2; draw(); } };
  // Play moves through the run by itself
  let clock = 0;
  const pause = () => { clearInterval(clock); clock = 0; el('auto').textContent = 'Play'; };
  el('auto').onclick = () => {
    if (clock) return pause();
    if (n === RUNS[run][2].length - 1) n = 0; draw();
    el('auto').textContent = 'Pause';
    clock = setInterval(() => { n += 1; draw(); if (n === RUNS[run][2].length - 1) pause(); }, 3500);
  };
  ['back', 'on', 'asks'].forEach((id) => el(id).addEventListener('click', pause));
  n = 2; draw();
}

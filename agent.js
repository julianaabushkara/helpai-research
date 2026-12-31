/* Example runs of the presenting agent. t = think, a = act, o = observe, s = stop. */
{
  const RUNS = [
    ['What were the limitations of the interview?', [
      ['t', 'I need evidence from the report before I can answer.'],
      ['a', 'semantic_search("What were the limitations of the interview?")'],
      ['o', 'The three closest passages: 3.4 Limitations of the Interview (0.892), 3.4 again (0.887), and 3.2 Conducting the Interview (0.845).'],
      ['t', 'These are only parts of section 3.4. I should read all of it.'],
      ['a', 'read_section("3.4 Limitations of the Interview")'],
      ['o', 'The full section: one participant, a strong family network, and an interview translated from Arabic.'],
      ['s', 'The interview involved one older adult with a strong family network, so it cannot speak for all older adults. It was held in Arabic and translated, so some nuance may be lost. (Section 3.4)']]],
    ['Show and explain the older adult homepage.', [
      ['t', 'The contents list says section 5.2.1 has image V04. I need both the text and the picture.'],
      ['a', 'read_visual("V04")\nread_section("5.2.1 Homepage")'],
      ['o', 'The original wireframe, and the text that explains it.', 'older-home'],
      ['t', 'I can see the buttons and the request list. Why they are there has to come from the text.'],
      ['s', 'The homepage lets older adults send a request, follow its status, manage preferences and contact the coordinator. A form with clear labels was chosen because the participant was unsure of unfamiliar technology. It is a proposed design. (Section 5.2.1, V04)']]],
    ['Would volunteers feel pressured to say yes?', [
      ['t', 'This is about helpers. I need to find what the report says about pressure.'],
      ['a', 'semantic_search("helpers feeling pressure or obligation")\nread_section("4.3 Ethical Risk Factors and Design Considerations")'],
      ['o', 'Repeated requests could create a sense of obligation, particularly in families. Helpers should be able to decline without a reason.'],
      ['t', 'That is a risk the report describes. Did anyone ask volunteers?'],
      ['a', 'read_section("3.4 Limitations of the Interview")'],
      ['o', 'One older adult was interviewed. No helpers were.'],
      ['s', 'The report names pressure as a risk, and lets helpers decline privately. Whether volunteers would feel it: “This was not examined.” Helpers were not interviewed. (Sections 4.3 and 3.4)']]]
  ];
  const KIND = { t: ['think', 'Think'], a: ['act', 'Act'], o: ['observe', 'Observe'], s: ['stop', 'Stop and answer'] };
  const el = (id) => document.getElementById(id);
  let run = 0, n = 0;
  el('asks').innerHTML = RUNS.map(([q], i) => `<button type="button" data-run="${i}">${q}</button>`).join('');
  function draw() {
    const steps = RUNS[run][1], now = KIND[steps[n][0]][0];
    document.querySelectorAll('[data-run]').forEach((b, i) => b.setAttribute('aria-pressed', i === run));
    document.querySelectorAll('#ring li').forEach((l) => { l.dataset.k === now ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); });
    el('log').innerHTML = steps.slice(0, n + 1).map(([k, x, img], i) => `<div class="st ${KIND[k][0]}${i === n ? ' now' : ''}"><b>${KIND[k][1]}</b>${k === 'a' ? `<code>${x}</code>` : `<p>${x}</p>`}${img ? `<button type="button" class="shot" data-img="images/${img}.webp" data-t="Older adult homepage (V04)"><img src="images/${img}.webp" alt="Wireframe of the older adult homepage"><span>Enlarge V04</span></button>` : ''}</div>`).join('');
    el('back').setAttribute('aria-disabled', n === 0);
    el('on').setAttribute('aria-disabled', n === steps.length - 1);
  }
  el('back').onclick = () => { n = Math.max(0, n - 1); draw(); };
  el('on').onclick = () => { n = Math.min(RUNS[run][1].length - 1, n + 1); draw(); };
  el('asks').onclick = (e) => { const b = e.target.closest('[data-run]'); if (b) { run = Number(b.dataset.run); n = 2; draw(); } };
  n = 2; draw();
}

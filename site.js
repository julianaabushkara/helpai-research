{
  const $ = (q) => document.querySelector(q);

  // 188 posts: 3 requests, 5 offers
  if ($('#dots')) $('#dots').innerHTML = Array.from({ length: 188 }, (_, i) => `<i${i < 3 ? ' class="ask"' : i < 8 ? ' class="offer"' : ''}></i>`).join('');

  // ---------- Wireframes and flowcharts ----------
  const SHOTS = {
    older: [['older-home', 'Home page'], ['older-preferences', 'Who may help'], ['older-ride', 'Asking for a ride'], ['older-manage', 'Declining is not cancelling']],
    helper: [['helper-home', 'Availability and privacy'], ['helper-task', 'Accept or decline privately']],
    coord: [['coordinator-workspace', 'Request overview'], ['coordinator-intake', 'Collecting details by phone'], ['coordinator-taxi', 'Checking a taxi']]
  };
  const ALT = { flows: 'Flowchart', older: 'Older adult wireframe', helper: 'Helper wireframe', coord: 'Coordinator wireframe' };
  document.querySelectorAll('[data-shots]').forEach((box) => {
    const k = box.dataset.shots;
    box.innerHTML = SHOTS[k].map(([f, t]) => `<button type="button" data-img="images/${f}.webp" data-t="${t}"><img src="images/${f}.webp" alt="${ALT[k]}" loading="lazy"><span>${t}</span></button>`).join('');
  });
  const viewer = $('#viewer'), body = viewer.querySelector('.vb'), img = body.querySelector('img');
  const zoom = (on) => { body.classList.toggle('full', on); $('#vz').setAttribute('aria-pressed', on); $('#vz').textContent = on ? 'Fit to screen' : 'Full size'; };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-img]');
    if (!b) return;
    img.src = b.dataset.img; img.alt = `${b.querySelector('img').alt}: ${b.dataset.t}`; $('#vt').textContent = b.dataset.t; zoom(false); viewer.showModal();
  });
  $('#vz').onclick = () => zoom(!body.classList.contains('full'));
  $('#vc').onclick = () => viewer.close();

  // ---------- Before and after (report sections 4.4.2 and 4.4.3) ----------
  const O = (t) => ['older', t], C = (t) => ['coord', t], A = (t) => ['ai', t], END = (t, bad) => [bad ? 'end bad' : 'end', t];
  function before({ need, urgent, who, accept }) {
    const s = [O('Tells HelpAI what is needed'), A(need === 'ride' ? 'Checks which volunteers are free at that time' : 'Checks which volunteers are near the shop or service')];
    if (who === 'none') {
      if (need === 'errand' && !urgent) s.push(A('Keeps the request open to all volunteers and rechecks for 48 hours'));
      return [...s, END('Closed. “No available volunteer.”', true)];
    }
    s.push(A(need === 'ride' ? 'Shows the request to suitable volunteers until 12 hours before' : 'Shows the request to nearby volunteers until the deadline'));
    if (!accept) return [...s, END('Closed. “No available volunteer.”', true)];
    return [...s, who === 'stranger' ? END('An unfamiliar volunteer is assigned. Nobody asked whether that is acceptable.', true) : END('A volunteer is assigned')];
  }
  function after({ need, urgent, who, allow, accept, taxi }) {
    const ride = need === 'ride', eligible = who === 'trusted' || (who === 'stranger' && allow);
    const s = [O('Contacts a human coordinator, or fills in a simple form'), C('Reviews the details and asks about anything unclear'), A('Reads who this person allows to help'),
      A(who === 'stranger' && !allow ? 'Leaves out the unfamiliar volunteer and finds no one else' : eligible ? 'Finds a suitable helper who is allowed' : 'Finds no suitable helper')];
    if (eligible) {
      s.push(A(ride ? 'Shows the request on that helper’s board until 12 hours before the ride' : 'Shows the request on that helper’s board for up to 48 hours'));
      if (accept) return [...s, END('The helper is assigned and the older adult is told')];
    } else if (!ride && !urgent) s.push(A('Keeps the request open to all allowed helpers and rechecks for 48 hours'));
    if (ride && !taxi) return [...s, C('Explains that no one was found, and that taxis are switched off'), END('No assistance this time, explained by a person', true)];
    return [...s, C(ride ? 'Checks taxi availability and cost' : 'Checks delivery with local shops and pharmacies'), O('Sees the cost and time, then approves or declines'), END(`Approved: the ${ride ? 'taxi' : 'delivery'} is arranged. Declined: nothing is booked and the request stays open.`)];
  }
  const WHY = [
    [/^Contacts a human/, 'the participant wanted a person to talk to, not an AI.'],
    [/^Reviews/, 'a person can notice what an AI misunderstands.'],
    [/^Reads who/, 'the participant refused help from people he does not know.'],
    [/^Leaves out/, 'being available is not enough. The older adult has to agree to that kind of helper.'],
    [/^Checks taxi/, 'the participant would rather pay for a taxi than ask a stranger.'],
    [/^Checks delivery/, 'the participant already gets help from staff at a local bakery.'],
    [/^Sees the cost/, 'it is the older adult’s money, so it is their decision.'],
    [/^Explains/, 'no answer at all could feel like rejection.']
  ];
  const reason = (t) => { const w = WHY.find(([r]) => r.test(t)); return w ? `<span class="why3">${w[1]}</span>` : ''; };
  const form = $('#sim');
  function draw() {
    const v = Object.fromEntries(new FormData(form));
    const on = { errand: v.need === 'errand', ride: v.need === 'ride', stranger: v.who === 'stranger', someone: v.who !== 'none' };
    form.querySelectorAll('[data-only]').forEach((f) => { f.hidden = !on[f.dataset.only]; });
    const list = (s, why) => s.map(([c, t]) => `<li class="${c}">${t}${why ? reason(t) : ''}</li>`).join('');
    $('#old').innerHTML = list(before(v)); $('#new').innerHTML = list(after(v), true);
  }
  if (form) {
    form.addEventListener('change', draw);
    form.addEventListener('submit', (e) => e.preventDefault());
    draw();
  }

  // ---------- Mark the current section in the page menu ----------
  const links = [...document.querySelectorAll('.sub a')], seen = links.map((l) => document.querySelector(l.hash));
  const mark = () => {
    let k = -1;
    seen.forEach((x, n) => { if (x.getBoundingClientRect().top < 170) k = n; });
    links.forEach((l, n) => { n === k ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); });
  };
  let wait = 0;
  addEventListener('scroll', () => { if (!wait) wait = requestAnimationFrame(() => { wait = 0; mark(); }); }, { passive: true });
  mark();

  // Pictures load late and push the page down, so go to the linked part again once everything is there
  addEventListener('load', () => { const t = location.hash.startsWith('#find-') && document.querySelector(location.hash); if (t) t.scrollIntoView({ behavior: 'instant' }); });
}

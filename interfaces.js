/* Three stories. Each step: who acts, what happens, the screen, and what each person sees. */
{
  const STORIES = [
    ['A cousin helps with groceries', [
      ['older', 'David asks for groceries', 'older-grocery', 'His request, marked “Needs review”.', 'A new item waiting for her review.', 'Nothing yet.'],
      ['coord', 'Rina checks the details', 'coordinator-grocery', 'The same status, until she has finished.', 'The request beside David’s preferences and contact details.', 'Nothing yet.'],
      ['ai', 'HelpAI finds who fits', 'proto-matching', '“Finding a helper”.', 'Which helpers can see it, and why.', 'A new task on his trusted network board. He already plans to be nearby.'],
      ['helper', 'Samir accepts', 'helper-task', '“Samir will help you with this.”', '“Helper assigned”.', 'The task under his accepted requests. It leaves everyone else’s board.'],
      ['helper', 'Samir marks it completed', 'helper-home', '“Completed”.', 'The request closes and the activity list is updated.', 'A finished task.']]],
    ['No one is free for a ride', [
      ['older', 'David contacts Rina', 'older-home', 'A choice of a phone call or a message.', 'His message in her inbox.', 'Nothing.'],
      ['coord', 'Rina records the ride', 'coordinator-intake', 'The ride appears in his list.', 'A form that needs a confirmed time and place.', 'The ride, if he is free then and takes ride requests.'],
      ['ai', 'No one accepts by 12 hours before', 'coordinator-workspace', 'That Rina is looking for another way. He does not have to do anything.', 'The ride under “Alternatives needed”.', 'The ride is no longer on his board.'],
      ['coord', 'Rina checks a taxi', 'coordinator-taxi', 'No change until there is an offer.', 'A place to record the provider, cost and time. She does this only because David allows taxis.', 'Nothing.'],
      ['older', 'David decides', 'detail-approval', 'The cost and time, with Approve and Decline set apart. This example shows a delivery.', 'His answer. If he declines, the request stays open and she can look again.', 'Nothing.']]],
    ['David opens up to volunteers', [
      ['older', 'David changes his preferences', 'older-preferences', 'A box that allows registered volunteers.', 'The change, in his profile.', 'No change to current requests.'],
      ['helper', 'Someone registers to help', 'helper-register', 'Nothing. Volunteers are never listed by name to him.', 'A new entry in volunteer contacts.', 'A form asking for contact details and consent.'],
      ['coord', 'Rina makes contact', 'coordinator-volunteers', 'Nothing.', 'The phone number, and a place for a contact note.', 'A call from Rina before any request appears.'],
      ['ai', 'David’s next request reaches more people', 'helper-boards', '“Finding a helper”.', 'Trusted people and volunteers among the possible helpers.', 'Volunteers find it on the community board.']]]
  ];
  const ROLE = { older: 'Older adult', coord: 'Coordinator', helper: 'Helper', ai: 'HelpAI' };
  const el = (id) => document.getElementById(id);
  let story = 0, step = 0;
  el('tabs').innerHTML = STORIES.map(([t], i) => `<button type="button" data-story="${i}">${t}</button>`).join('');
  function draw() {
    const steps = STORIES[story][1], [who, what, img, david, rina, helper] = steps[step];
    document.querySelectorAll('[data-story]').forEach((b, i) => b.setAttribute('aria-pressed', i === story));
    el('count').innerHTML = `Step ${step + 1} of ${steps.length} <span class="chip ${who}">${ROLE[who]} acts</span>`;
    el('what').textContent = what;
    el('pic').innerHTML = `<button type="button" class="shot" data-img="images/${img}.webp" data-t="${what}"><img src="images/${img}.webp" alt="Screen for this step"><span>Enlarge this screen</span></button>`;
    el('eyes').innerHTML = [['older', 'David sees', david], ['coord', 'Rina sees', rina], ['helper', 'Helpers see', helper]].map(([c, t, x]) => `<div class="${c}${c === who ? ' on' : ''}"><h3>${t}</h3><p>${x}</p></div>`).join('');
    // aria-disabled keeps keyboard focus on the button at either end
    el('prev').setAttribute('aria-disabled', step === 0);
    el('next').setAttribute('aria-disabled', step === steps.length - 1);
  }
  const move = (n) => { const m = STORIES[story][1].length - 1; step = Math.min(m, Math.max(0, step + n)); draw(); };
  el('prev').onclick = () => move(-1);
  el('next').onclick = () => move(1);
  el('tabs').onclick = (e) => { const b = e.target.closest('[data-story]'); if (b) { story = Number(b.dataset.story); step = 0; draw(); } };
  draw();

  // ---------- One screen at a time in each role's section; #older-home and similar links still work ----------
  document.documentElement.classList.add('js');
  const pick = (id) => {
    const s = document.getElementById(id);
    if (!s || !s.classList.contains('screen')) return false;
    const box = s.parentElement;
    box.querySelectorAll('.screen').forEach((x) => x.classList.toggle('on', x === s));
    box.querySelectorAll('.jump a').forEach((a) => { a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    return true;
  };
  document.querySelectorAll('.jump').forEach((n) => {
    pick(n.querySelector('a').hash.slice(1));
    n.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { e.preventDefault(); pick(a.hash.slice(1)); } });
  });
  const fromHash = () => { const id = location.hash.slice(1); if (id && pick(id)) document.getElementById(id).parentElement.scrollIntoView(); };
  addEventListener('hashchange', fromHash); fromHash();

  // ---------- Map: who shares what ----------
  const WHO = {
    older: ['Older adult', 'David', 16, 50, [['coord', 'The request, messages, and a yes or no to a cost'], ['ai', 'Who may help, favourite places, and if a taxi is allowed']],
      ['The status of each request, in plain words', 'The name of the person who accepts', 'The cost and time of a taxi or delivery, before it is booked'], ['Who declined', 'A helper’s location or schedule']],
    coord: ['Coordinator', 'Rina', 50, 17, [['ai', 'A request that is checked and complete'], ['older', 'A taxi or delivery to approve, or an explanation']],
      ['Every request, with the person’s preferences', 'Contact details, and her own private notes'], ['She cannot approve a cost. That is the older adult’s choice.']],
    ai: ['HelpAI', 'in the background', 50, 83, [['helper', 'Only requests that suit them, on the right board']],
      ['The older adult’s preferences', 'When helpers are free, and any plans they chose to share'], ['The coordinator’s private notes', 'It does not talk to the older adult']],
    helper: ['Helper', 'Samir', 84, 50, [['older', 'Their name when they accept, and when the task is done']],
      ['What is needed, where, and by when', 'How much time a ride takes in total'], ['Phone numbers, private notes and personal records', 'Requests from people who have not allowed them to help']]
  };
  const net = el('net'), svg = net.querySelector('svg');
  let me = 'older';
  net.insertAdjacentHTML('beforeend', Object.entries(WHO).map(([k, w]) => `<button type="button" class="${k}" data-who="${k}" style="left:${w[2]}%;top:${w[3]}%"><b>${w[0]}</b>${w[1]}</button>`).join(''));
  function lines() {
    const W = net.clientWidth, H = net.clientHeight, b = net.querySelector('button');
    const hw = b.offsetWidth / 2 + 8, hh = b.offsetHeight / 2 + 8;
    svg.innerHTML = Object.entries(WHO).flatMap(([k, w]) => w[4].map(([to]) => {
      const t = WHO[to], both = t[4].some(([x]) => x === k);
      let x1 = w[2] * W / 100, y1 = w[3] * H / 100, x2 = t[2] * W / 100, y2 = t[3] * H / 100;
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, o = both ? 11 : 0;
      const edge = Math.min(hw / Math.max(Math.abs(ux), 1e-6), hh / Math.max(Math.abs(uy), 1e-6)) + (both ? 6 : 0);
      x1 += ux * edge - uy * o; y1 += uy * edge + ux * o; x2 -= ux * (edge + 14) + uy * o; y2 -= uy * (edge + 14) - ux * o;
      return `<g class="${k === me ? 'on' : ''}"><path d="M${x1} ${y1}L${x2} ${y2}"/><path class="hd" d="M${x2 - uy * 9} ${y2 + ux * 9}L${x2 + ux * 15} ${y2 + uy * 15}L${x2 + uy * 9} ${y2 - ux * 9}z"/></g>`;
    })).join('');
  }
  function person(k) {
    me = k;
    const [role, , , , sends, sees, not] = WHO[k], li = (a) => a.map((x) => `<li>${x}</li>`).join('');
    net.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.who === k));
    el('info').innerHTML = `<h3>${role}</h3><h4>Sends</h4><ul>${sends.map(([to, x]) => `<li>${x} <span class="chip ${to}">to ${to === 'ai' ? 'HelpAI' : 'the ' + WHO[to][0].toLowerCase()}</span></li>`).join('')}</ul><h4>Can see</h4><ul>${li(sees)}</ul><h4>Stays private, or is not allowed</h4><ul>${li(not)}</ul>`;
    lines();
  }
  net.onclick = (e) => { const b = e.target.closest('[data-who]'); if (b) person(b.dataset.who); };
  const size = new ResizeObserver(lines); size.observe(net);
  person('older');
}

/* Three stories. Each step: who acts, what happens, the screen, and what each person sees. */
{
  // [who acts, title, which screen, what happens, David sees, Rina sees, helpers see, image]
  const STORIES = [
    ['A cousin helps with groceries', [
      ['older', 'David sends a request', 'David’s request form', 'David needs milk, bread and fresh fruit. He can fill in this short form himself, or contact Rina and she will fill it in for him. Today he does it himself.', 'His request, marked “Needs review”. It means Rina will check it first.', 'A new request waiting for her.', 'Nothing yet. Nobody is asked before Rina has checked the request.', 'a1'],
      ['coord', 'Rina reviews the request', 'Rina’s review page', 'Rina opens the request and reads it beside David’s details: who he trusts, his favourite shops, and how he likes to be contacted. If something is missing, she calls him. Then she approves it.', 'Still “Needs review”, until she has finished.', 'The full request and David’s preferences, side by side.', 'Nothing yet.', 'a2'],
      ['ai', 'HelpAI looks for a helper', 'The matching page, which only Rina sees', 'HelpAI starts with the people David trusts: Samir, his cousin, and Maya, his daughter. Both can help with groceries and will be near the shop, so both are asked. The volunteers are not, because David chose trusted people only.', '“Finding a helper”.', 'Who can see the request, and why the others cannot.', 'Samir and Maya each find a new task on their board.', 'a3'],
      ['helper', 'Samir decides', 'The task page', 'Samir reads what is needed, where, and by when. Nothing is agreed yet. He can accept, or decline without giving a reason. If he declines, David is not told, and Maya can still accept.', 'Still “Finding a helper”.', 'The request is open, with no answer yet.', 'The task, with two buttons: accept, or decline privately.', 'a4'],
      ['older', 'Samir accepts, and David is told', 'David’s home page', 'Samir presses Accept. Only now is he the helper. David gets his answer without having to call anyone.', '“Helper assigned”, and “Samir will help you with this.”', 'That Samir has the task.', 'Samir has it in his accepted requests. It disappears from Maya’s board.', 'a5'],
      ['helper', 'Samir brings the shopping', 'Samir’s accepted requests', 'Samir buys the groceries on his own trip and brings them to David. Then he presses “Mark completed”, and the request is closed.', '“Completed”.', 'The request is closed, and the time is saved.', 'One finished task.', 'a6']]],
    ['No one is free for a ride', [
      ['older', 'David asks Rina to call him', 'The “Contact Rina” window', 'David needs a ride to the clinic, but he is not sure when he should leave. He does not want to fill in a form he cannot finish. So he leaves Rina a short note and asks her to call.', 'A choice: a phone call or a message.', 'Nothing, until he sends it.', 'Nothing.', 'b1'],
      ['coord', 'Rina finds his note', 'Rina’s inbox', 'David used “Contact coordinator”, so his note arrives in Rina’s inbox. It is not a request yet. It tells her that he needs help, and that he prefers a call.', 'Rina will contact him.', 'His note, and a button to start collecting the details.', 'Nothing.', 'b2'],
      ['coord', 'Rina calls and fills it in with him', 'Rina’s request page', 'On the phone they agree on the place, the date and a pickup time of 10:00. Rina writes it down, so David does not have to use the form. Then she starts the search.', 'His ride, now on his list.', 'The ride details beside his preferences.', 'Nothing yet.', 'b3'],
      ['ai', 'Nobody can take the ride', 'Rina’s list of requests', 'HelpAI checks the people David trusts, but nobody is free on Tuesday. It does not close the request, as my first design did. It gives it back to Rina. The same happens if nobody accepts by 12 hours before the ride.', 'That Rina is looking for another way.', 'The ride, marked “Alternatives needed”.', 'Nothing. Nobody is free at that time.', 'b4'],
      ['coord', 'Rina looks for a taxi', 'The page for other options', 'David’s preferences say that taxis are allowed, so Rina checks the price and the time with a local taxi service. She cannot book it herself. She sends the offer to David.', 'No change, until the offer is sent.', 'A place to write the company, the cost and the time.', 'Nothing.', 'b5'],
      ['older', 'David decides', 'David’s home page', 'David sees that the taxi costs ₪65 and comes at 09:30. If he approves, it is arranged. If he declines, nothing is booked and Rina can look again.', 'The price and time, with two buttons: approve or decline.', '“Awaiting older adult approval”, then his answer.', 'Nothing.', 'b6']]],
    ['David opens up to volunteers', [
      ['older', 'David changes who may help', 'David’s preferences', 'Until now, only Samir and Maya could help. David decides that he also accepts registered volunteers, and ticks one box. He can untick it whenever he likes.', 'The box is ticked. It counts for new requests, not for ones he already sent.', 'His new choice, in his details.', 'No change yet.', 'c1'],
      ['helper', 'Nour registers as a volunteer', 'Volunteer registration', 'Nour lives nearby and does not know David. Nour fills in a short form and agrees to take part. Registering is not an identity check. That would still be needed before real use.', 'Nothing. Volunteers are not listed to him by name.', 'Nour’s contact details, in case something needs to be discussed.', 'A short form, and what the details are used for.', 'c2'],
      ['ai', 'David’s next request goes to the pool', 'The matching page, which only Rina sees', 'David asks for groceries again, and Rina reviews the request as usual. HelpAI reads his new preference and adds the request to a shared task pool. People he trusts can see it, and now suitable volunteers can too.', '“Finding a helper”.', 'Trusted people and volunteers among the possible helpers.', 'Samir and Maya see it on their trusted network board. Volunteers see it on the community board.', 'c3'],
      ['helper', 'Nour finds the request', 'The community board', 'Nour sees the request on the community board and opens it. Nobody is assigned automatically. Nour can accept, or decline without giving a reason. The first person to accept becomes the helper.', 'Nour’s name, but only if Nour accepts.', 'Who has accepted.', 'The request, separate from requests by people they know.', 'c4']]]
  ];
  const ROLE = { older: 'Older adult', coord: 'Coordinator', helper: 'Helper', ai: 'HelpAI' };
  const el = (id) => document.getElementById(id);
  let story = 0, step = 0;
  el('tabs').innerHTML = STORIES.map(([t], i) => `<button type="button" data-story="${i}">${t}</button>`).join('');
  function draw() {
    const steps = STORIES[story][1], [who, what, where, how, david, rina, helper, img] = steps[step];
    document.querySelectorAll('[data-story]').forEach((b, i) => b.setAttribute('aria-pressed', i === story));
    el('count').innerHTML = `Step ${step + 1} of ${steps.length} <span class="chip ${who}">${ROLE[who]} acts</span>`;
    el('what').textContent = what; el('how').textContent = how;
    el('pic').innerHTML = `<p class="on-screen"><b>On the screen</b> ${where}</p><button type="button" class="shot" data-img="images/story-${img}.webp" data-t="${where}"><img src="images/story-${img}.webp" alt="App screen"><span>Enlarge this screen</span></button>`;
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
      [['The status of each request', 'A short label that says where things stand. “Needs review” means Rina is checking it. Then it changes to “Finding a helper”, “Helper assigned” and “Completed”.'], ['Who is coming', 'The helper’s name, once someone has accepted.'], ['The price of a taxi or delivery', 'Before anything is booked, so there is time to say no.']],
      [['Who declined', 'Reading who said no could feel like rejection, and helpers could feel pressured to say yes.'], ['Where helpers are, and their weekly plans', 'This belongs to the helper. It is used only to find a good match.']]],
    coord: ['Coordinator', 'Rina', 50, 17, [['ai', 'A request that is checked and complete'], ['older', 'A taxi or delivery to approve, or an explanation']],
      [['Every request, with the person’s preferences', 'She needs both to check that a request is clear and that it is handled the way the person wants.'], ['Contact details and her own notes', 'So she can call people, and remember what was agreed.']],
      [['Approving a cost', 'This is not hidden from her, but she is not allowed to do it. It is the older adult’s money, so it is their decision. If they decide by phone, she records the answer.']]],
    ai: ['HelpAI', 'in the background', 50, 83, [['helper', 'Only requests that suit them, on the right board']],
      [['The older adult’s preferences', 'It reads these first, so it never suggests someone the person did not allow.'], ['When helpers are free, and plans they chose to share', 'To find someone who is already going that way.']],
      [['The coordinator’s private notes', 'They can be personal, and are not needed to find a helper.'], ['Conversations with older adults', 'A person does the talking. This is what the participant asked for.']]],
    helper: ['Helper', 'Samir', 84, 50, [['older', 'Their name when they accept, and when the task is done']],
      [['What is needed, where, and by when', 'Enough to decide whether they can help.'], ['How long a ride takes in total', 'With waiting and the way back, so there are no surprises.']],
      [['Phone numbers, notes and personal records', 'A helper does not need them to do the task.'], ['Requests from people who did not choose them', 'A volunteer sees a request only if the older adult allows volunteers.']]]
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
    const [role, , , , sends, sees, not] = WHO[k], li = (a) => a.map(([x, y]) => `<li><b>${x}.</b> ${y}</li>`).join('');
    net.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.who === k));
    el('info').innerHTML = `<h3>${role}</h3><h4>Sends</h4><ul>${sends.map(([to, x]) => `<li>${x} <span class="chip ${to}">to ${to === 'ai' ? 'HelpAI' : 'the ' + WHO[to][0].toLowerCase()}</span></li>`).join('')}</ul><h4>Can see</h4><ul>${li(sees)}</ul><h4>${k === 'coord' ? 'Not allowed' : 'Kept from ' + (k === 'ai' ? 'HelpAI' : 'them') + ', and why'}</h4><ul>${li(not)}</ul>`;
    lines();
  }
  net.onclick = (e) => { const b = e.target.closest('[data-who]'); if (b) person(b.dataset.who); };
  const size = new ResizeObserver(lines); size.observe(net);
  person('older');
}

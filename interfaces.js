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
}

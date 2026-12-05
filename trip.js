const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panel = document.querySelector('#day-content');
const plans = Array.from(document.querySelectorAll('[data-day-plan]'));
const pending = document.querySelector('#pending');
const pendingTitle = document.querySelector('#pending-title');
const pendingCopy = document.querySelector('#pending-copy');

function selectDay(tab) {
  const day = tab.dataset.day;
  for (const current of tabs) {
    const selected = current === tab;
    current.setAttribute('aria-selected', String(selected));
    current.tabIndex = selected ? 0 : -1;
  }
  panel.setAttribute('aria-labelledby', tab.id);
  let hasPlan = false;
  for (const plan of plans) {
    const selected = plan.dataset.dayPlan === day;
    plan.hidden = !selected;
    if (selected) hasPlan = true;
  }
  pending.hidden = hasPlan;

  if (!pending.hidden) {
    const weekday = tab.querySelector('span').textContent;
    pendingTitle.textContent = `${weekday} ${day} دجنبر`;
    pendingCopy.textContent = 'هاد النهار باقي مفتوح لاختياراتكم.';
  }
}

document.querySelector('.dates').addEventListener('click', event => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectDay(tab);
});

document.querySelector('.dates').addEventListener('keydown', event => {
  const offsets = { ArrowLeft: 1, ArrowRight: -1 };
  const current = tabs.indexOf(event.target);
  let next;
  if (event.key in offsets) next = (current + offsets[event.key] + tabs.length) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  if (next === undefined) return;
  event.preventDefault();
  selectDay(tabs[next]);
  tabs[next].focus();
});

function showFirstDay() {
  selectDay(tabs[0]);
}

document.querySelector('.return-button').addEventListener('click', () => {
  showFirstDay();
  tabs[0].focus();
});
document.querySelector('.hero-button').addEventListener('click', showFirstDay);

const requestedDay = new URLSearchParams(window.location.search).get('day');
const requestedTab = tabs.find(tab => tab.dataset.day === requestedDay);
if (requestedTab) selectDay(requestedTab);

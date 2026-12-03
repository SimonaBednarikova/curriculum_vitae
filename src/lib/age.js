/** Whole years between an ISO birth date and today; changes on the birthday. */
export function ageOn(birth, now = new Date()) {
  const [y, m, d] = birth.split('-').map(Number);
  const had = now.getMonth() + 1 > m || (now.getMonth() + 1 === m && now.getDate() >= d);
  return now.getFullYear() - y - (had ? 0 : 1);
}

export function initAges() {
  document.querySelectorAll('[data-age]').forEach((el) => { el.textContent = ageOn(el.dataset.age); });
  document.querySelectorAll('[data-cat-year]').forEach((el) => { el.textContent = new Date().getFullYear() - el.dataset.catYear; });
}

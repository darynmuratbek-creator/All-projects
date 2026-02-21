function vote(btn, value) {
  const count = btn.parentElement.querySelector('.count');
  count.textContent = parseInt(count.textContent) + value;
}
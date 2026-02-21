const display = document.getElementById('display');
let current = '';
let firstNum = '';
let operator = '';

const buttons = document.querySelectorAll('.buttons button');

buttons.forEach(function(btn) {
  btn.onclick = function() {
    const value = btn.textContent;

    if (!isNaN(value) || value === '.') {
      current += value;
      display.textContent = current;

    } else if (value === 'DEL') {
      current = current.slice(0, -1);
      display.textContent = current || '0';

    } else if (value === 'RESET') {
      current = '';
      firstNum = '';
      operator = '';
      display.textContent = '0';

    } else if (value === '=') {
      if (firstNum && operator && current) {
        const a = parseFloat(firstNum);
        const b = parseFloat(current);
        let result = 0;

        if (operator === '+') result = a + b;
        else if (operator === '-') result = a - b;
        else if (operator === 'x') result = a * b;
        else if (operator === '/') result = a / b;

        display.textContent = result;
        current = result.toString();
        firstNum = '';
        operator = '';
      }

    } else {
      if (current) {
        firstNum = current;
        operator = value;
        current = '';
      }
    }
  }
});

const themeButtons = document.querySelectorAll('.theme-switch button');

themeButtons.forEach(function(btn) {
  btn.onclick = function() {
    const theme = btn.id;
    document.body.className = theme;
    document.querySelector('.calculator').className = 'calculator ' + theme;
    display.className = 'display ' + theme;

    buttons.forEach(function(b) {
      if (b.classList.contains('btn-number')) b.className = 'btn-number ' + theme;
      else if (b.classList.contains('btn-operator')) b.className = 'btn-operator ' + theme;
      else if (b.classList.contains('btn-del')) b.className = 'btn-del ' + theme;
      else if (b.classList.contains('btn-reset')) b.className = 'btn-reset ' + theme;
      else if (b.classList.contains('btn-equal')) b.className = 'btn-equal ' + theme;
    });
  }
});
const countText = document.getElementById("count");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");

let count = 0;

plusBtn.onclick = function () {
      count++;
      countText.textContent = count;
};

minusBtn.onclick = function () {
      count--;
      countText.textContent = count;
};
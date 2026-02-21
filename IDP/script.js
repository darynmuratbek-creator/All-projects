    function calculate() {
      let price = document.getElementById("price").value;
      let discount = document.getElementById("discount").value;

      price = Number(price);
      discount = Number(discount);

      let discountMoney = (price * discount) / 100;
      let finalPrice = price - discountMoney;

      document.getElementById("result").innerHTML =
        "Цена: " + price + " тг<br>" +
        "Скидка: " + discountMoney + " тг<br>" +
        "Итог: " + finalPrice + " тг";
    }
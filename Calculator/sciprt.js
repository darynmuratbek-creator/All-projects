  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll(".btn");

  let a = "";
  let b = "";
  let sign = "";

  buttons.forEach(btn => {
    btn.onclick = () => {
      const value = btn.textContent;

      if (value === "AC") {
        a = "";
        b = "";
        sign = "";
        display.textContent = "0";
        return;
      }

      if (!isNaN(value) || value === ".") {
        if (sign === "") {
          a += value;
          display.textContent = a;
        } else {
          b += value;
          display.textContent = b;
        }
        return;
      }

      if (value === "+" || value === "−" || value === "×" || value === "÷") {
        sign = value;
        return;
      }

      if (value === "=") {
        let result = 0;

        if (sign === "+") result = Number(a) + Number(b);
        if (sign === "−") result = Number(a) - Number(b);
        if (sign === "×") result = Number(a) * Number(b);
        if (sign === "÷") result = Number(a) / Number(b);

        display.textContent = result;
        a = result.toString();
        b = "";
        sign = "";
      }
    };
  });
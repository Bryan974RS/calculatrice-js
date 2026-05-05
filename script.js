const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

let historique = [];

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.textContent;

    if (value === "C") {
      historique.push(display.value);

      display.value = "";
    } else if (value === "=") {
      try {
        historique.push(display.value);

        display.value = eval(display.value);
      } catch {
        display.value = "Erreur";
      }
    } else if (value === "%") {
      historique.push(display.value);

      display.value = Number(display.value) / 100;
    } else if (value === "s") {
      historique.push(display.value);

      display.value = display.value.slice(0, -1);
    } else if (value === "b") {
      if (historique.length > 0) {
        display.value = historique.pop();
      }
    } else {
      historique.push(display.value);

      display.value += value;
    }
  });
});

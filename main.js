let tips = document.querySelectorAll(".tip");
let billInput = document.getElementById("billInsertion");
let peopleInput = document.getElementById("amountpeple");
let tipAmountDisplay = document.getElementById("tipAmountResult");
let totalAmountDisplay = document.getElementById("totalAmountResult");
let resetButton = document.getElementById("resetButton");

// Helper function to update results
function calculateTip(percent) {
  let bill = parseFloat(billInput.value);
  let ppl = parseFloat(peopleInput.value);

  if (isNaN(bill) || bill <= 0 || isNaN(ppl) || ppl <= 0) return;

  let tipAmount = (bill * percent) / ppl;
  let totalAmount = (bill + bill * percent) / ppl;

  tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
  totalAmountDisplay.textContent = `$${totalAmount.toFixed(2)}`;
}

tips.forEach(tip => {
  tip.addEventListener("click", () => {
    if (tip.classList.contains("custom")) {
      let customPercent = prompt("Enter custom tip percentage:");
      let percent = parseFloat(customPercent);
      if (!isNaN(percent) && percent >= 0) {
        calculateTip(percent / 100);
      } else {
        alert("Please enter a valid number.");
      }
    } else {
      let percentText = tip.textContent.replace("%", "");
      let percent = parseFloat(percentText) / 100;
      calculateTip(percent);
    }
  });
});

resetButton.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  tipAmountDisplay.textContent = "$0.00";
  totalAmountDisplay.textContent = "$0.00";
});

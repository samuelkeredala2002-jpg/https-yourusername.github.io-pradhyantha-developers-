function calculateEMI() {
let loan = document.getElementById("loan").value;
let rate = document.getElementById("rate").value / 1200;
let years = document.getElementById("years").value * 12;

let emi = (loan * rate * Math.pow(1 + rate, years)) /
          (Math.pow(1 + rate, years) - 1);

document.getElementById("emiResult").innerHTML =
"Monthly EMI: ₹" + emi.toFixed(2);
}

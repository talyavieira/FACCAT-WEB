function calcular() {
  const f = parseFloat(document.getElementById("fahrenheit").value);

  if (isNaN(f)) {
    document.getElementById("fahrenheit").classList.add("shake");
    setTimeout(() => document.getElementById("fahrenheit").classList.remove("shake"), 400);
    return;
  }

  const c = (f - 32) * 5 / 9;

  document.getElementById("r-f").textContent    = f + "°F";
  document.getElementById("r-calc").textContent = "(" + f + " − 32) × 5 ÷ 9 = " + c.toFixed(4);
  document.getElementById("r-c").textContent    = c.toFixed(2) + "°C";
  document.getElementById("result").classList.add("show");
}

document.getElementById("fahrenheit").addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
});

function calcular() {
  const n1 = parseFloat(document.getElementById("n1").value);
  const n2 = parseFloat(document.getElementById("n2").value);
  const n3 = parseFloat(document.getElementById("n3").value);

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) return;

  const p1 = n1 * 2;
  const p2 = n2 * 3;
  const p3 = n3 * 5;
  const soma = p1 + p2 + p3;
  const media = soma / 10;

  document.getElementById("r-p1").textContent    = n1 + " × 2 = " + p1.toFixed(2);
  document.getElementById("r-p2").textContent    = n2 + " × 3 = " + p2.toFixed(2);
  document.getElementById("r-p3").textContent    = n3 + " × 5 = " + p3.toFixed(2);
  document.getElementById("r-soma").textContent  = p1.toFixed(2) + " + " + p2.toFixed(2) + " + " + p3.toFixed(2) + " = " + soma.toFixed(2);
  document.getElementById("r-media").textContent = media.toFixed(2);
  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

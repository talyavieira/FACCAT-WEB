function calcular() {
  const n1 = parseFloat(document.getElementById("n1").value);
  const n2 = parseFloat(document.getElementById("n2").value);

  if (isNaN(n1) || isNaN(n2)) return;

  const media     = (n1 + n2) / 2;
  const aprovado  = media >= 6;

  document.getElementById("r-n1").textContent    = n1.toFixed(1);
  document.getElementById("r-n2").textContent    = n2.toFixed(1);
  document.getElementById("r-media").textContent = media.toFixed(2);

  const sitEl = document.getElementById("r-sit");
  if (aprovado) {
    sitEl.textContent = "APROVADO ✓";
    sitEl.className   = "";
  } else {
    sitEl.textContent = "REPROVADO ✗";
    sitEl.className   = "red";
  }

  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

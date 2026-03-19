function calcular() {
  const anos  = parseInt(document.getElementById("anos").value)  || 0;
  const meses = parseInt(document.getElementById("meses").value) || 0;
  const dias  = parseInt(document.getElementById("dias").value)  || 0;

  const anosDias  = anos * 365;
  const mesesDias = meses * 30;
  const total     = anosDias + mesesDias + dias;

  document.getElementById("r-a").textContent  = anos;
  document.getElementById("r-ad").textContent = anosDias + " dias";
  document.getElementById("r-m").textContent  = meses;
  document.getElementById("r-md").textContent = mesesDias + " dias";
  document.getElementById("r-d").textContent  = dias + " dias";
  document.getElementById("r-total").textContent = total + " dias";
  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

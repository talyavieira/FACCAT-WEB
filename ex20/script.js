function calcular() {
  const a = parseFloat(document.getElementById("a").value);
  const b = parseFloat(document.getElementById("b").value);

  if (isNaN(a) || isNaN(b)) return;

  const aEMenor = a < b;
  const menor   = aEMenor ? a : b;
  const maior   = aEMenor ? b : a;

  document.getElementById("r-a").textContent     = a;
  document.getElementById("r-b").textContent     = b;
  document.getElementById("r-cond").textContent  = aEMenor ? "verdadeiro" : "falso";
  document.getElementById("r-menor").textContent = menor;
  document.getElementById("r-maior").textContent = maior;
  document.getElementById("r-ordem").textContent = menor + ", " + maior;

  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

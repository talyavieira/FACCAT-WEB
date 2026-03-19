function calcular() {
  const a = parseFloat(document.getElementById("a").value);
  const b = parseFloat(document.getElementById("b").value);

  if (isNaN(a) || isNaN(b)) return;

  const aEMaior = a > b;
  const maior   = aEMaior ? a : b;

  document.getElementById("r-a").textContent     = a;
  document.getElementById("r-b").textContent     = b;
  document.getElementById("r-cond").textContent  = aEMaior ? "verdadeiro" : "falso";
  document.getElementById("r-maior").textContent = maior + (aEMaior ? " (é o A)" : " (é o B)");

  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

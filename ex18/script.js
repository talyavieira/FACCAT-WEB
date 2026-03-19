function calcular() {
  const anoAtual = parseInt(document.getElementById("anoAtual").value);
  const anoNasc  = parseInt(document.getElementById("anoNasc").value);

  if (isNaN(anoAtual) || isNaN(anoNasc)) return;

  const idade  = anoAtual - anoNasc;
  const podVot = idade >= 16;

  document.getElementById("r-idade").textContent = idade + " anos";
  document.getElementById("r-cond").textContent  = podVot ? "verdadeiro" : "falso";

  const resEl = document.getElementById("r-res");
  if (podVot) {
    resEl.textContent = "PODERÁ votar este ano ✓";
    resEl.className   = "";
  } else {
    resEl.textContent = "NÃO poderá votar este ano ✗";
    resEl.className   = "red";
  }

  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

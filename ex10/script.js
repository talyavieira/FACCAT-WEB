function calcular() {
  const custo = parseFloat(document.getElementById("custo").value);

  if (isNaN(custo) || custo <= 0) {
    document.getElementById("custo").classList.add("shake");
    setTimeout(() => document.getElementById("custo").classList.remove("shake"), 400);
    return;
  }

  const distribuidor = custo * 0.28;
  const impostos     = custo * 0.45;
  const custoFinal   = custo + distribuidor + impostos;

  document.getElementById("r-fab").textContent  = "R$ " + custo.toFixed(2);
  document.getElementById("r-dist").textContent = "+ R$ " + distribuidor.toFixed(2);
  document.getElementById("r-imp").textContent  = "+ R$ " + impostos.toFixed(2);
  document.getElementById("r-final").textContent = "R$ " + custoFinal.toFixed(2);
  document.getElementById("result").classList.add("show");
}

document.getElementById("custo").addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
});

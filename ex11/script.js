function calcular() {
  const fixo     = parseFloat(document.getElementById("fixo").value);
  const comissao = parseFloat(document.getElementById("comissao").value);
  const carros   = parseInt(document.getElementById("carros").value);
  const vendas   = parseFloat(document.getElementById("vendas").value);

  if (isNaN(fixo) || isNaN(comissao) || isNaN(carros) || isNaN(vendas)) return;

  const comissaoTotal = comissao * carros;
  const bonus         = vendas * 0.05;
  const salarioFinal  = fixo + comissaoTotal + bonus;

  document.getElementById("r-fixo").textContent  = "R$ " + fixo.toFixed(2);
  document.getElementById("r-com").textContent   = "+ R$ " + comissaoTotal.toFixed(2) + " (" + carros + " × R$" + comissao.toFixed(2) + ")";
  document.getElementById("r-bonus").textContent = "+ R$ " + bonus.toFixed(2);
  document.getElementById("r-final").textContent = "R$ " + salarioFinal.toFixed(2);
  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

function calcular() {
  const input = document.getElementById("qtd");
  const qtd   = parseInt(input.value);

  if (isNaN(qtd) || qtd <= 0) {
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
    return;
  }

  const preco = qtd < 12 ? 1.30 : 1.00;
  const total = qtd * preco;

  document.getElementById("r-qtd").textContent    = qtd + " maçã(s)";
  document.getElementById("r-faixa").textContent  = qtd < 12 ? "menos de 1 dúzia" : "1 dúzia ou mais";
  document.getElementById("r-preco").textContent  = "R$ " + preco.toFixed(2) + " por unidade";
  document.getElementById("r-total").textContent  = "R$ " + total.toFixed(2);
  document.getElementById("result").classList.add("show");
}

document.getElementById("qtd").addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
});

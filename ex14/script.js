function calcular() {
  const input = document.getElementById("valor");
  const valor = parseFloat(input.value);

  if (isNaN(valor)) {
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
    return;
  }

  const maior = valor > 10;

  document.getElementById("r-val").textContent  = valor;
  document.getElementById("r-cond").textContent = maior ? "verdadeiro" : "falso";

  const resEl = document.getElementById("r-res");
  if (maior) {
    resEl.textContent = "É MAIOR QUE 10!";
    resEl.className = "";
  } else {
    resEl.textContent = "NÃO É MAIOR QUE 10!";
    resEl.className = "red";
  }

  document.getElementById("result").classList.add("show");
}

document.getElementById("valor").addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
});

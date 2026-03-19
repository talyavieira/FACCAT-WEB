function calcular() {
  const input = document.getElementById("valor");
  const valor = parseFloat(input.value);

  if (isNaN(valor)) {
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
    return;
  }

  const positivo = valor >= 0;

  document.getElementById("r-val").textContent  = valor;
  document.getElementById("r-cond").textContent = positivo ? "verdadeiro" : "falso";

  const resEl = document.getElementById("r-res");
  if (positivo) {
    resEl.textContent = "Positivo";
    resEl.className   = "";
  } else {
    resEl.textContent = "Negativo";
    resEl.className   = "red";
  }

  document.getElementById("result").classList.add("show");
}

document.getElementById("valor").addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
});

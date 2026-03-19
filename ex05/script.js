function calcular() {
  const input = document.getElementById("valor");
  const valor = parseInt(input.value);

  if (isNaN(valor)) {
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
    return;
  }

  const antecessor = valor - 1;

  document.getElementById("r-valor").textContent = valor;
  document.getElementById("r-val2").textContent = valor;
  document.getElementById("r-ant").textContent = antecessor;
  document.getElementById("result").classList.add("show");
}

document.getElementById("valor").addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
});

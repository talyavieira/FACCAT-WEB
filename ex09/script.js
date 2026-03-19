function calcular() {
  const salario    = parseFloat(document.getElementById("salario").value);
  const percentual = parseFloat(document.getElementById("percentual").value);

  if (isNaN(salario) || isNaN(percentual)) return;

  const aumento     = salario * (percentual / 100);
  const novoSalario = salario + aumento;

  document.getElementById("r-sal").textContent  = "R$ " + salario.toFixed(2);
  document.getElementById("r-aum").textContent  = "+ R$ " + aumento.toFixed(2) + " (" + percentual + "%)";
  document.getElementById("r-novo").textContent = "R$ " + novoSalario.toFixed(2);
  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

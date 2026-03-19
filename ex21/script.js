function calcular() {
  const inicio = parseInt(document.getElementById("inicio").value);
  const fim    = parseInt(document.getElementById("fim").value);

  if (isNaN(inicio) || isNaN(fim) || inicio < 0 || inicio > 23 || fim < 0 || fim > 23) {
    ["inicio","fim"].forEach(id => {
      const el = document.getElementById(id);
      el.classList.add("shake");
      setTimeout(() => el.classList.remove("shake"), 400);
    });
    return;
  }

  const virouMeia = fim <= inicio;
  let duracao, calculo;

  if (!virouMeia) {
    duracao = fim - inicio;
    calculo = fim + " − " + inicio + " = " + duracao;
  } else {
    duracao = (24 - inicio) + fim;
    calculo = "(24 − " + inicio + ") + " + fim + " = " + (24 - inicio) + " + " + fim + " = " + duracao;
  }

  document.getElementById("r-ini").textContent    = inicio + "h";
  document.getElementById("r-fim").textContent    = fim + "h";
  document.getElementById("r-virou").textContent  = virouMeia ? "SIM" : "NÃO";
  document.getElementById("r-calc").textContent   = calculo;
  document.getElementById("r-dur").textContent    = duracao + " hora(s)";

  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

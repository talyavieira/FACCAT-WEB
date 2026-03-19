function calcular() {
  const base = parseFloat(document.getElementById("base").value);
  const altura = parseFloat(document.getElementById("altura").value);

  if (isNaN(base) || isNaN(altura)) {
    ["base","altura"].forEach(id => {
      const el = document.getElementById(id);
      if (isNaN(parseFloat(el.value))) {
        el.classList.add("shake");
        setTimeout(() => el.classList.remove("shake"), 400);
      }
    });
    return;
  }

  const area = base * altura;
  document.getElementById("r-base").textContent = base;
  document.getElementById("r-alt").textContent = altura;
  document.getElementById("r-b2").textContent = base;
  document.getElementById("r-a2").textContent = altura;
  document.getElementById("r-area").textContent = area.toFixed(2);
  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

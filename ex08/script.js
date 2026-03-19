function calcular() {
  const total   = parseInt(document.getElementById("total").value);
  const brancos = parseInt(document.getElementById("brancos").value);
  const nulos   = parseInt(document.getElementById("nulos").value);
  const validos = parseInt(document.getElementById("validos").value);

  if (isNaN(total) || total <= 0) {
    document.getElementById("total").classList.add("shake");
    setTimeout(() => document.getElementById("total").classList.remove("shake"), 400);
    return;
  }

  const pB = (brancos / total * 100).toFixed(2);
  const pN = (nulos   / total * 100).toFixed(2);
  const pV = (validos / total * 100).toFixed(2);

  document.getElementById("r-b").textContent = `${brancos} votos = ${pB}%`;
  document.getElementById("r-n").textContent = `${nulos} votos = ${pN}%`;
  document.getElementById("r-v").textContent = `${validos} votos = ${pV}%`;
  document.getElementById("result").classList.add("show");
}

document.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => {
  if (e.key === "Enter") calcular();
}));

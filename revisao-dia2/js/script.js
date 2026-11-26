const botaoMenu = document.querySelector(".btn-menu");
const navegacao = document.querySelector("#navegacao");
const botaoTema = document.querySelector(".btn-tema");

if (botaoMenu && navegacao) {
  botaoMenu.addEventListener("click", () => {
    const aberto = navegacao.classList.toggle("aberto");
    botaoMenu.textContent = aberto ? "✕" : "☰";
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
}

if (botaoTema) {
  const temaSalvo = localStorage.getItem("tema");

  if (temaSalvo === "escuro") {
    document.body.classList.add("escuro");
  }

  const atualizarTema = () => {
    const escuro = document.body.classList.contains("escuro");
    botaoTema.textContent = escuro ? "Modo claro" : "Modo escuro";
    botaoTema.setAttribute("aria-pressed", String(escuro));
  };

  atualizarTema();

  botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("escuro");
    const escuro = document.body.classList.contains("escuro");
    localStorage.setItem("tema", escuro ? "escuro" : "claro");
    atualizarTema();
  });
}

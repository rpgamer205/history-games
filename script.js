const games = {
  sombra: {
    title: "A Sombra da República",
    description: "RPG histórico em estilo 16-bit. Explore os cenários, interaja com personagens e acompanhe uma narrativa ambientada nos conflitos da Primeira República.",
    play: "games/a-sombra-da-republica/index.html",
    download: "games/a-sombra-da-republica/index.html",
    available: true
  },
  correntes: {
    title: "Correntes Invisíveis 3D",
    description: "Experiência histórica interativa sobre a escravidão e o pós-abolição, com cenários 3D, personagens, diálogos e escolhas narrativas.",
    play: "games/correntes-invisiveis/index.html",
    download: "games/correntes-invisiveis/index.html",
    available: true
  }
};

const dialog = document.getElementById("gameDialog");
const title = document.getElementById("dialogTitle");
const description = document.getElementById("dialogDescription");
const playButton = document.getElementById("playButton");
const downloadButton = document.getElementById("downloadButton");
const playArea = document.getElementById("playArea");

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    const game = games[button.dataset.open];
    if (!game) return;
    title.textContent = game.title;
    description.textContent = game.description;
    playArea.innerHTML = `<iframe title="${game.title}" src="${game.play}" allow="fullscreen; gamepad; autoplay" allowfullscreen style="width:100%;height: min(70vh, 680px);min-height:480px;border:0;background:#000"></iframe>`;
    playButton.href = game.play;
    playButton.style.opacity = "1";
    playButton.style.pointerEvents = "auto";
    playButton.textContent = "Jogar em tela cheia ↗";
    playButton.target = "_blank";
    downloadButton.href = game.download;
    downloadButton.download = game.title.toLowerCase().replaceAll(" ", "-") + ".html";
    downloadButton.style.opacity = "1";
    downloadButton.style.pointerEvents = "auto";
    dialog.showModal();
  });
});
document.getElementById("dialogClose").addEventListener("click", () => {
  dialog.close();
  playArea.innerHTML = "";
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) { dialog.close(); playArea.innerHTML = ""; }
});
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".game-card").forEach(card => {
      card.hidden = filter !== "todos" && card.dataset.status !== filter;
    });
  });
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
}));


import { UI } from './ui.js';
import { Games } from './games.js';
import { Details } from './details.js';
const ui = new UI();
const games = new Games();
const details = new Details();  

const categoryMenu = document.getElementById("categoryMenu");
const gamesContainer = document.getElementById("gamesContainer");

async function loadGames(category = "mmorpg") {
  try {
    const data = await games.getGames(category);
    ui.displayGames(data);
    ui.showSection("games");
  } catch (error) {
    console.error("Error loading games:", error);
  }
}

async function loadDetails(id) {
  try {
    const game = await details.getDetails(id);
    ui.displayDetails(game);
    ui.showSection("details");
  } catch (error) {
    console.error("Error loading details:", error);
  }
}

function init() {
  loadGames();

  categoryMenu.addEventListener("click", e => {
    const cat = e.target.dataset.cat;
    if (!cat) return;
    categoryMenu.querySelectorAll("a").forEach(a => a.classList.remove("active"));
    e.target.classList.add("active");
    loadGames(cat);
  });

  gamesContainer.addEventListener("click", e => {
    const card = e.target.closest(".game-card");
    if (!card) return;
    loadDetails(card.dataset.id);
  });

  document.addEventListener("click", e => {
    if (e.target.id === "closeDetails") ui.showSection("games");
  });
}


window.addEventListener("load", () => {
  const spinner = document.getElementById("loadingSpinner");
  setTimeout(() => spinner.classList.add("hide"), 3000);
});


document.addEventListener("DOMContentLoaded", init);

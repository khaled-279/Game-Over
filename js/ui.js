export class UI {
  displayGames(games) {
    const container = document.getElementById("gamesContainer");
    container.innerHTML = games.map(game => `
      <div class="col">
        <div class="card bg-dark text-white border-0 shadow-sm game-card" data-id="${game.id}">
          <img src="${game.thumbnail}" class="card-img-top" alt="${game.title}">
          <div class="card-body">
            <h5 class="card-title d-flex justify-content-between align-items-center">
              ${game.title}
              <span class="badge bg-success">Free</span>
            </h5>
            <p class="card-text small text-secondary">${game.short_description.slice(0, 60)}...</p>
            <div class="d-flex gap-2">
              <span class="badge bg-secondary">${game.genre}</span>
              <span class="badge bg-info">${game.platform}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  displayDetails(game) {
    const container = document.getElementById("detailsContainer");
    container.innerHTML = `
      <div class="card bg-dark text-white border-0 shadow-sm position-relative">
        <button class="btn-close btn-close-white position-absolute end-0 m-3" id="closeDetails"></button>
        <div class="row g-0">
          <div class="col-md-5">
            <img src="${game.thumbnail}" class="img-fluid rounded-start" alt="${game.title}">
          </div>
          <div class="col-md-7">
            <div class="card-body">
              <h3 class="card-title">${game.title}</h3>
              <p><strong>Category:</strong> <span class="badge bg-primary">${game.genre}</span></p>
              <p><strong>Platform:</strong> <span class="badge bg-info">${game.platform}</span></p>
              <p><strong>Status:</strong> <span class="badge bg-success">Live</span></p>
              <p class="card-text small text-secondary">${game.description}</p>
              <a href="${game.game_url}" target="_blank" class="btn btn-warning fw-bold mt-3">Show Game</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }


  showSection(section) {
    const games = document.getElementById("gamesSection");
    const details = document.getElementById("detailsSection");
    if (!games || !details) return;


    if (!games.classList.contains("d-block") && !games.classList.contains("d-none")) {
      games.classList.add("d-block");
    }
    if (!details.classList.contains("d-block") && !details.classList.contains("d-none")) {
      details.classList.add("d-none");
    }

    if (section === "games") {

      games.classList.replace("d-none", "d-block");
      details.classList.replace("d-block", "d-none");
    } else if (section === "details") {
      games.classList.replace("d-block", "d-none");
      details.classList.replace("d-none", "d-block");
    }
  }
}

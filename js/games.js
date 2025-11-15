export class Games {
  constructor() {
    this.apiUrl = "https://free-to-play-games-database.p.rapidapi.com/api/games";
    this.headers = {
      "X-RapidAPI-Key": "cc3ca84d12mshb0e947cdbcb1ca7p199546jsn5671a6b60e65",
      "X-RapidAPI-Host": "free-to-play-games-database.p.rapidapi.com"
    };
  }

  async getGames(category) {
    const res = await fetch(`${this.apiUrl}?category=${category}`, {
      method: "GET",
      headers: this.headers
    });
    return await res.json();
  }
}
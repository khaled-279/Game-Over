export class Details {
  constructor() {
    this.apiUrl = "https://free-to-play-games-database.p.rapidapi.com/api/game";
    this.headers = {
      'X-RapidAPI-Key': 'cc3ca84d12mshb0e947cdbcb1ca7p199546jsn5671a6b60e65',
      'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com'
    };
  }

  async getDetails(id) {
    const res = await fetch(`${this.apiUrl}?id=${id}`, {
      method: "GET",
      headers: this.headers
    });
    return res.json();
  }
}
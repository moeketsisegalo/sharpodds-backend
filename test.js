fetch('http://localhost:3000/matches')
  .then(response => response.json())
  .then(data => {

    console.log(data);

    const container =
      document.getElementById('matches-container');

    container.innerHTML = '';

    data.matches.slice(0, 8).forEach(match => {

      const homeTeam =
        match.homeTeam.name;

      const awayTeam =
        match.awayTeam.name;

      const status =
        match.status;

      const utcDate =
        new Date(match.utcDate);

      const formattedTime =
        utcDate.toLocaleString();

      container.innerHTML += `

        <div class="match-card">

          <div class="match-teams">
            ${homeTeam}
            vs
            ${awayTeam}
          </div>

          <div class="match-status">
            ${status}
          </div>

          <div class="match-time">
            ${formattedTime}
          </div>

        </div>

      `;

    });

  })
  .catch(error => {
    console.log(error);
  });
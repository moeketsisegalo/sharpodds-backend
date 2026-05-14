const express = require('express');
const cors = require('cors');
// const fetch = require('node-fetch');

const app = express();

app.use(cors());

app.get('/matches', async (req, res) => {

  try {

    const response = await fetch(
      'https://api.football-data.org/v4/matches',
      {
        headers: {
          'X-Auth-Token': '0624e7c1cb3141299bdb3160ad048f6e'
        }
      }
    );

    const data = await response.json();

    res.json(data);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
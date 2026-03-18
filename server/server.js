const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());

const UNSPLASH_KEY = 'XKdmVVycGkSdfxsqoqycHZnr_oNhhDkIYzxTUXVaPyE';

app.get('/api/images', async (req, res) => {
    const query = req.query.q;

    if (!query) {
        return res.status(400).json({ error: "Missing query" });
    }

    try {
        const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${query}&client_id=${UNSPLASH_KEY}`
        );

        console.log("STATUS:", response.status);

        const data = await response.json();
        console.log("DATA RECEIVED");

        res.json(data.results);
    } catch (error) {
        console.error("FULL ERROR:", error);
        res.status(500).json({ error: 'API failed' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// If your HTML/JS files are in the same folder as server.js:
app.use(express.static(__dirname)); 

let characters = [
    { id: 1, name: "Jett", role: "Duelist", difficulty: "Hard" },
    { id: 2, name: "Sage", role: "Sentinel", difficulty: "Easy" }
];

app.get('/characters', (req, res) => res.json(characters));

app.get('/stats', (req, res) => {
    res.json({ 
        total: characters.length, 
        roles: [...new Set(characters.map(c => c.role))] 
    });
});

app.post('/characters', (req, res) => {
    const newChar = { 
        id: characters.length ? characters[characters.length - 1].id + 1 : 1, 
        ...req.body 
    };
    characters.push(newChar);
    res.status(201).json(newChar);
});

app.delete('/characters/:id', (req, res) => {
    characters = characters.filter(c => c.id !== parseInt(req.params.id));
    res.json({ message: "Character deleted" });
});

// Serve frontend - fixed pathing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server live on http://localhost:${PORT}`));
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// If your HTML/JS files are in the same folder as server.js:
app.use(express.static(__dirname)); 

let Valorant = [
    { id: 1, name: "Jett", role: "Duelist", difficulty: "Hard" },
    { id: 2, name: "Sage", role: "Sentinel", difficulty: "Easy" }
];

app.get('/Valorant', (req, res) => res.json(Valorant));

app.get('/stats', (req, res) => {
    res.json({ 
        total: Valorant.length, 
        roles: [...new Set(Valorant.map(c => c.role))] 
    });
});

app.post('/Valorant', (req, res) => {
    const newChar = { 
        id: Valorant.length ? Valorant[Valorant.length - 1].id + 1 : 1, 
        ...req.body 
    };
    Valorant.push(newChar);
    res.status(201).json(newChar);
});

app.delete('/Valorant/:id', (req, res) => {
    Valorant = Valorant.filter(c => c.id !== parseInt(req.params.id));
    res.json({ message: "Valorant deleted" });
});

// Serve frontend - fixed pathing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server live on http://localhost:${PORT}`));
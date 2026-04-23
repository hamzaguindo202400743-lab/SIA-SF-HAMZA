const API_URL = window.location.origin;

// 1. Fixed loadApp to use 'await' so tasks finish in order
async function loadApp() {
    await updateStats();
    await renderList();
}

async function updateStats() {
    try {
        const res = await fetch(`${API_URL}/stats`);
        const data = await res.json();
        document.getElementById('statsBox').innerText = `Roster: ${data.total} Agents | Roles: ${data.roles.join(', ')}`;
    } catch (err) {
        console.error("Error loading stats:", err);
    }
}

async function renderList() {
    try {
        const res = await fetch(`${API_URL}/characters`);
        const data = await res.json();
        const list = document.getElementById('characterList');
        
        // 2. Clear the list properly before re-rendering
        list.innerHTML = '';

        data.forEach(char => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div>
                    <strong>${char.name}</strong><br>
                    <small>${char.role} (${char.difficulty})</small>
                </div>
                <button class="del-btn" onclick="deleteChar(${char.id})">Delete</button>
            `;
            list.appendChild(card);
        });
    } catch (err) {
        console.error("Error loading list:", err);
    }
}

document.getElementById('addForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const charData = {
        name: document.getElementById('name').value,
        role: document.getElementById('role').value,
        difficulty: document.getElementById('difficulty').value
    };

    // 3. Send data to server
    const res = await fetch(`${API_URL}/characters`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(charData)
    });

    if (res.ok) {
        showNotif(`Successfully added ${charData.name}!`, '#28a745');
        e.target.reset(); // Clear the form
        await loadApp();  // 4. WAIT for the app to reload data
    }
});

async function deleteChar(id) {
    const res = await fetch(`${API_URL}/characters/${id}`, { method: 'DELETE' });
    if (res.ok) {
        showNotif("Agent removed from roster.", "#ff4d4d");
        await loadApp(); // 5. WAIT for the app to reload data
    }
}

function showNotif(msg, color) {
    const notif = document.getElementById('notif');
    notif.innerText = msg;
    notif.style.background = color;
    notif.style.display = 'block';
    setTimeout(() => { notif.style.display = 'none'; }, 3000);
}

// Initial Load
loadApp();
let data = {};

// Fetch JSON
fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(json => { 
        data = json; 
        console.log('JSON loaded', data);
        renderAll(); // hiển thị khi load xong
    })
    .catch(err => console.error('Failed to load JSON', err));

// Hiển thị tất cả
function renderAll() {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    // Beaches
    data.beaches?.forEach(b => {
        resultsDiv.appendChild(createCard(b.name, b.imageUrl, b.description));
    });

    // Temples
    data.temples?.forEach(t => {
        resultsDiv.appendChild(createCard(t.name, t.imageUrl, t.description));
    });

    // Countries + Cities
    data.countries?.forEach(c => {
        c.cities?.forEach(city => {
            resultsDiv.appendChild(createCard(city.name, city.imageUrl, city.description));
        });
    });
}

// Tìm kiếm
function search() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    if (!query) {
        renderAll(); // nếu rỗng thì hiển thị lại all
        return;
    }

    // Beaches
    data.beaches?.filter(b => b.name.toLowerCase().includes(query))
        .forEach(b => resultsDiv.appendChild(createCard(b.name, b.imageUrl, b.description)));

    // Temples
    data.temples?.filter(t => t.name.toLowerCase().includes(query))
        .forEach(t => resultsDiv.appendChild(createCard(t.name, t.imageUrl, t.description)));

    // Countries / Cities
    data.countries?.forEach(c => {
        c.cities?.forEach(city => {
            if(city.name.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)) {
                resultsDiv.appendChild(createCard(city.name, city.imageUrl, city.description));
            }
        });
    });
}

// Tạo card
function createCard(name, img, desc) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<img src="${img}" alt="${name}"><h3>${name}</h3><p>${desc}</p>`;
    return card;
}

// Clear
function clearResults() {
    document.getElementById('searchInput').value = '';
    renderAll();
}

let favouritelist = [];

function loadFavourites(name, image, id) {
    const favList = favouritelist.find(p => p.id === id);
    if (favList) {
        favList.quantity++;
    }
    else {
        favouritelist.push({ name, image, id, quantity: 1 });
    }

    renderFavourites();
}

function removeFavourites(id) {
    favouritelist = favouritelist.filter(p => p.id !== id);
    renderFavourites();
}

function renderFavourites() {
    const favItems = document.getElementById('fav-items');
    if (!favItems) return;

    const favouritelist = JSON.parse(localStorage.getItem('pokemonss') || '[]');


    favItems.innerHTML = favouritelist.map(p => `
        <li>
            <button type="button" data-id="${p.id}" class="remove-favoutite-bttn btn btn-outline-danger">
            -
            </button>
            <img src="${p.image}" alt="${p.name}">
            <div class="name-fav">${p.name}</div>
            
        </li>
    `).join('');
}

function handleFavouriteListClick(event) {
    if (event.target.classList.contains('remove-favoutite-bttn')) {
        const id = event.target.dataset.id;
        const db = new PokemonDB();
        db.removeFromLocalStorage(id);
        renderFavourites();
    }
}


document.getElementById('fav-items')?.addEventListener('click', handleFavouriteListClick);
renderFavourites();
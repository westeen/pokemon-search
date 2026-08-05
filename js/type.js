const typeSelect = document.getElementById('type-select');
const pokemonList = document.getElementById('pokemon');

async function loadTypes() {
    const response = await fetch('https://pokeapi.co/api/v2/type/');
    const data = await response.json();

    typeSelect.innerHTML = '<option value="">Select type</option>' +
        data.results.map(t => `<option value="${t.name}">${t.name}</option>`).join('');
}

async function loadPokemonByType(typeName) {
    if (!typeName) {
        pokemonList.innerHTML = '';
        return;
    }


    try {
        const response = await fetch(`https://pokeapi.co/api/v2/type/${typeName}`);
        const data = await response.json();
        const entries = data.pokemon.slice(0, 20);

        const pokemons = await Promise.all(
            entries.map(e => fetch(e.pokemon.url).then(r => r.json()))
        );

        pokemonList.innerHTML = pokemons.map((p, i) => `
            <li>
                <button type="button" data-id="${p.id}" class ="favourite-bttn btn btn-outline-info">
                +
                </button>
                <img src="${p.sprites.other['official-artwork'].front_default 
                    || p.sprites.front_default}" alt="${p.name}">
                <div class="name">${i + 1}. ${p.name}</div>
                
            </li>
        `).join('');

    } catch {
        pokemonList.innerHTML = '<li>Error loading type.</li>';
    }
}



typeSelect.addEventListener('change', () => loadPokemonByType(typeSelect.value));
loadTypes();
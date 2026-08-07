const pokemonContainer = document.getElementById('pokemon');
let pokemon = [];
const pokemonDB = new PokemonDB();

const fetchPokemon = async () => {

    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20&offset=0');
        const data = await response.json();
        const list = data.results || [];


        const detailPromises = list.map(item => fetch(item.url).then(r => r.json()).catch(() => null));
        const details = await Promise.all(detailPromises);

        pokemon = details.filter(Boolean).map(d => ({
            id: d.id,
            name: d.name,
            sprite: (d.sprites && d.sprites.other && d.sprites.other['official-artwork'] 
                && d.sprites.other['official-artwork'].front_default) 
                || (d.sprites && d.sprites.front_default) || ''
        }));
    } catch (error) {
        pokemonContainer.innerHTML = '<li>Failed to load :(</li>';
        return;
    }

    let template = '';
    pokemon.forEach((p, index) => {
        template += `
            <li data-id="${p.id}">

                <button type="button" data-id="${p.id}" class ="favourite-bttn btn btn-outline-info">
                    +
                </button>
                ${p.sprite ? `<img src="${p.sprite}" alt="${p.name}">` : ''}
                <div class="name">${index + 1}. ${p.name}</div>
                
            </li>
        `;
    });

    pokemonContainer.innerHTML = template;

    
  
}

function handleFavouriteClick(event) {
    
        if (event.target.classList.contains('favourite-bttn')) {
            if (event.target.classList.contains('is-favourite')) {
                event.target.classList.remove('is-favourite');
                event.target.textContent = '+';
                pokemonDB.removeFromLocalStorage(event.target.dataset.id);
                
                renderFavourites();
            }
            else {
                event.target.classList.add('is-favourite');
                event.target.textContent = '-';

                const cardBody = event.target.parentElement;
                const pokemonInfo = {
                    id: event.target.dataset.id,
                    name: cardBody.querySelector('.name').textContent,
                    image: cardBody.querySelector('img').src
                }
                pokemonDB.saveToLocalStorage(pokemonInfo);
                renderFavourites();
            }
        }

        if (event.target.classList.contains('remove-favoutite-bttn')) {
            const id = event.target.dataset.id;
            pokemonDB.removeFromLocalStorage(id);
            const mainBtn = document.querySelector(`.favourite-bttn[data-id="${id}"]`);

            if (mainBtn) {
                mainBtn.classList.remove('is-favourite');
                mainBtn.textContent = '+';
            }

    renderFavourites();
}
}  

document.addEventListener('click', handleFavouriteClick);
fetchPokemon();
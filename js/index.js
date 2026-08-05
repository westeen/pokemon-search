async function fetchdata() {
    try {
        const pokemonname = document.getElementById("pokemonname").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonname}`);

        if (!response.ok) {
            throw new Error("Not found pokemon");
        }

        const data = await response.json();

        const pokemonsprite = data.sprites?.other?.['official-artwork']?.front_default
            || data.sprites.front_default;
        const imgpokemon = document.getElementById("pokemonsprite");

        imgpokemon.src = pokemonsprite;
        imgpokemon.style.display = "block";

        const statsPanel = document.getElementById("pokemon-stats");
        if (statsPanel) {
            const statsHtml = data.stats.map(stat => `
                <li><strong>${stat.stat.name}</strong> ${stat.base_stat}</li>
            `).join('');

            statsPanel.innerHTML = `

                <h2>${data.name}</h2>
                <ul>${statsHtml}</ul>

            `;
        }
    } catch (error) {
        console.error(error);
    }
}

async function fetchdata() {
    try {
        const pokemonname = document.getElementById("pokemonname").value.toLowerCase();


        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonname}`)

        if(!response.ok) {
            throw new Error("Not found pokemon");
        }

        const data = await response.json();

        const pokemonsprite = data.sprites?.other?.['official-artwork']?.front_default 
            || data.sprites.front_default;
        // const pokemonsprite = data.sprites.front_default;
        const imgpokemon = document.getElementById("pokemonsprite");

        imgpokemon.src = pokemonsprite;
        imgpokemon.style.display = "block";
        
    } catch (error) {
        console.error(error);
    }
}


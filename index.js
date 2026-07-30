async function fetchdata() {
    try {
        const pokemonname = document.getElementById("pokemonname").value.toLowerCase();

        const response= await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonname}`);

        if(!response.ok) {
            throw new Error("Not found pokemon");
        }

        const data = await response.json();
        console.log(data);
        
    } catch (error) {
        console.error(error);
    }
}
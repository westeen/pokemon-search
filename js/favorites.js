class PokemonDB {

    saveToLocalStorage(pokemon) {
        const pokemonss = this.getfromLocalStorage();
        pokemonss.push(pokemon);
        localStorage.setItem('pokemonss', JSON.stringify(pokemonss));
    }

    getfromLocalStorage() {
        let pokemonss;

        if (localStorage.getItem('pokemonss') === null) {
            pokemonss = [];
        } else {
            pokemonss = JSON.parse(localStorage.getItem('pokemonss'));
        }
        return pokemonss;
    }
}
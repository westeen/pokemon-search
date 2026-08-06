class PokemonDB {

    saveToLocalStorage(pokemons) {
        const items = this.getFromLocalStorage();
        const unique = items.some(item => item.id === pokemons.id);

        if (!unique) {
            items.push(pokemons);
            localStorage.setItem('pokemonss', JSON.stringify(items));
        }

       
    }

    removeFromLocalStorage(id) {
        const items = this.getFromLocalStorage();
        const updated = items.filter(p => p.id != id);
        localStorage.setItem('pokemonss', JSON.stringify(updated));


        
    }

    getFromLocalStorage() {
        const stored = localStorage.getItem('pokemonss');
        return stored ? JSON.parse(stored) : [];
    }

          
}
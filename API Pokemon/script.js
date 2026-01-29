async function buscarPokemon() {
  const id = document.getElementById("pokemon-id").value;
  const pokedex = document.getElementById("pokedex");
  pokedex.innerHTML = "Buscando...";

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!response.ok) {
      pokedex.innerHTML = "Pokémon no encontrado.";
      return;
    }

    const data = await response.json();

    const nombre = data.name;
    const imagen = data.sprites.front_default;
    const shiny = data.sprites.front_shiny;
    const tipos = data.types.map(t => t.type.name);
    const altura = data.height / 10;
    const peso = data.weight / 10;
    const cry = data.cries.latest || "";
    const habilidad = data.abilities[0]?.ability.name || "Desconocida";
    const stats = data.stats.map(s => ({
      nombre: s.stat.name,
      valor: s.base_stat
    }));

    pokedex.innerHTML = `
      <div class="card">
        <h2>${nombre.toUpperCase()}</h2>
        <img src="${imagen}" alt="${nombre}" />
        <div>
          ${tipos.map(tipo => `<span class="type" style="background-color: ${colorTipo(tipo)}">${tipo}</span>`).join('')}
        </div>
        <p><strong>Altura:</strong> ${altura} m</p>
        <p><strong>Peso:</strong> ${peso} kg</p>
        <p><strong>Habilidad principal:</strong> ${habilidad}</p>
        ${cry ? `
          <button onclick="document.getElementById('pokemon-cry').play()">🔊 Escuchar Cry</button>
          <audio id="pokemon-cry" src="${cry}"></audio>
        ` : '<p>No tiene cry disponible.</p>'}
        <h3>Estadísticas</h3>
        <ul class="stats-list">
          ${stats.map(s => `<li><strong>${s.nombre}:</strong> ${s.valor}</li>`).join('')}
        </ul>
        <div class="shiny">
          <h4>Versión Shiny</h4>
          <img src="${shiny}" alt="Shiny ${nombre}" />
        </div>
      </div>
    `;
  } catch (error) {
    console.error(error);
    pokedex.innerHTML = "Ocurrió un error al buscar el Pokémon.";
  }
}

function colorTipo(tipo) {
  const colores = {
    normal: '#A8A77A', fire: '#EE8130', water: '#6390F0', electric: '#F7D02C',
    grass: '#7AC74C', ice: '#96D9D6', fighting: '#C22E28', poison: '#A33EA1',
    ground: '#E2BF65', flying: '#A98FF3', psychic: '#F95587', bug: '#A6B91A',
    rock: '#B6A136', ghost: '#735797', dragon: '#6F35FC', dark: '#705746',
    steel: '#B7B7CE', fairy: '#D685AD'
  };
  return colores[tipo] || '#777';
}

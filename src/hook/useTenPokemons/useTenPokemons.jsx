import { useEffect, useState } from "react";
import axios from "axios";

export function usePokemons() {
  const [pokemons, setPokemons] = useState([]);
  const [currentOffset, setCurrentOffset] = useState(0);

  const carregarMais = () => {
    setCurrentOffset(valor => valor + 10);
  };

  useEffect(() => {
    async function getPokemon() {
      const { results } = (
        await axios.get(
          `https://pokeapi.co/api/v2/pokemon/?limit=10&offset=${currentOffset}`
        )
      ).data;

      const pokemonName = results.map((result) => {
        return axios.get(`https://pokeapi.co/api/v2/pokemon/${result.name}`);
      });

      const pokemons = await Promise.all(pokemonName);

      setPokemons((lista) =>
        currentOffset === 0
          ? pokemons.map(pokemon => pokemon.data)
          : [...lista, ...pokemons.map(pokemon => pokemon.data)]
      );
    }

    getPokemon();
  }, [currentOffset]);

  return { pokemons, carregarMais };
}

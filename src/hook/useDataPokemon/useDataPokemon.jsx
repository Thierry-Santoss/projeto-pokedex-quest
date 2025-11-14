import axios from "axios";
import { useState, useEffect } from "react";

export function useDataPokemon(id) {
  const [pokemon, setPokemon] = useState({});
  const [moves, setMovesPokemon] = useState([]);
  const [abilities, setAbilities] = useState([]);

  useEffect(() => {
    async function getDataPokemon() {
      const { data } = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`
      );

      const nameMoves = data.moves.map((move) => move.move);

      const abilitiesPokemon = data.abilities.map((ability) => ability.ability);

      setPokemon(data);
      setMovesPokemon(nameMoves);
      setAbilities(abilitiesPokemon);
    }

    getDataPokemon();
  }, [id]);

  return { pokemon, moves, abilities };
}

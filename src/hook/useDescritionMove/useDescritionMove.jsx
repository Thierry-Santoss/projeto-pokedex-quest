import axios from "axios";
import { useState, useEffect } from "react";

export function useDescritionMovePokemon() {
  const [descritionMove, setDescritionMove] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    async function getDescricao() {
      if (url) {
        const { effect_entries } = (await axios.get(url)).data;
        const descricao = effect_entries[0].short_effect
        setDescritionMove(descricao)
      }
    }

    getDescricao();
  }, [url]);

  return [descritionMove, setUrl];
}

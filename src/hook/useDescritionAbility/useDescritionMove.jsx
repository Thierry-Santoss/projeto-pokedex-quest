import axios from "axios";
import { useState, useEffect } from "react";

export function useDescritionAbilityPokemon() {
  const [descritionAbility, setDescritionAbility] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    async function getDescricao() {
      if (url) {
        const { effect_entries } = (await axios.get(url)).data;

        const enDescrition = effect_entries.filter((effect) => {
          return effect.language.name === "en";
        });

        setDescritionAbility(enDescrition[0].short_effect);
      }
    }

    getDescricao();
  }, [url]);

  return [descritionAbility, setUrl];
}

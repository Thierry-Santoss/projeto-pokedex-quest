import { InfoContainer } from "./Info";
import Header from "../../components/Header/Header";
import { useParams } from "react-router-dom";
import { CardInformation } from "../../components/Cards/Cards";
import Type from "../../components/Type/Type";
import { CardLink } from "../../components/Cards/Cards";
import { useDescritionMovePokemon } from "../../hook/useDescritionMove/useDescritionMove";
import { useDescritionAbilityPokemon } from "../../hook/useDescritionAbility/useDescritionMove";
import { useDarkMode } from "../../context/darkModeContext";
import { useDataPokemon } from "../../hook/useDataPokemon/useDataPokemon";

export default function Info() {
  const { id } = useParams();
  const { pokemon, moves, abilities } = useDataPokemon(id);
  const [descritionMove, setUrlMove] = useDescritionMovePokemon();
  const [descritionAbility, setUrlAbility] = useDescritionAbilityPokemon();
  const { darkMode } = useDarkMode();

  return (
    <InfoContainer>
      <Header />
      <CardLink className={`link-back ${darkMode ? "dark-mode" : ""}`} to={"/"}>
        <p>Back</p>
      </CardLink>

      <CardInformation className={`info ${darkMode ? "dark-mode" : ""}`}>
        {pokemon?.sprites && (
          <>
            <div className="nome-foto">
              <h1>{pokemon.name}</h1>
              <img
                src={pokemon.sprites.other.dream_world.front_default}
                alt=""
              />
              <div className="types">
                {pokemon.types.map((type, index) => (
                  <Type className={darkMode ? "dark-mode" : ""}  type={type.type.name} key={index}>
                    <p>{type.type.name}</p>
                  </Type>
                ))}
              </div>
            </div>
            <div className="move-abilites">
              <div className="moves">
                <select
                  size={3}
                  name="move"
                  id="move-id"
                  onChange={(e) => {
                    setUrlMove(e.target.value);
                  }}
                >
                  <option value="" disabled>
                    Moves
                  </option>
                  {moves.map((move, index) => (
                    <option key={index} value={move.url}>
                      {move.name}
                    </option>
                  ))}
                </select>

                <div className="move-descrition">
                  {descritionMove && <h2>{descritionMove}</h2>}
                </div>
              </div>
              <div className="habilites">
                <select
                  name="ability"
                  id="ability-id"
                  size={3}
                  onChange={(e) => {
                    setUrlAbility(e.target.value);
                  }}
                >
                  <option value="" disabled>
                    Abilities
                  </option>
                  {abilities.map((ability, index) => (
                    <option value={ability.url} key={index}>
                      {ability.name}
                    </option>
                  ))}
                </select>

                <div className="ability-descrition">
                  {descritionAbility && <h2>{descritionAbility}</h2>}
                </div>
              </div>
            </div>
          </>
        )}
      </CardInformation>
    </InfoContainer>
  );
}

import { Card, CardLink } from "../../components/Cards/Cards";
import { HomeContainer } from "./Home";
import { useState } from "react";
import { useDarkMode } from "../../context/darkModeContext";
import Button from "../../components/Button/Button";
import Header from "../../components/Header/Header";

function Home(props) {
  const { pokemons, carregarMais } = props
  const {darkMode} = useDarkMode();
  const [search, setSeach] = useState("");
  const [typePokemon, setTypePokemon] = useState("");

  const typesPokemon = [
    ...new Set(
      pokemons.flatMap((pokemon) => pokemon.types.map((type) => type.type.name))
    ),
  ];

  const pokemonsFiltrados = pokemons.filter((pokemon) => {
    const matchSearch = pokemon.name
      .toLowerCase()
      .includes(search.toLocaleLowerCase());

    const matchFilterType = typePokemon
      ? pokemon.types
          .map((type) => type.type.name === typePokemon)
          .includes(true)
      : true;

    return matchSearch && matchFilterType;
  });

  return (
    <HomeContainer>
      <Header />
      <main className="main">
        <div className="filters">
          <div className="input">
            <input
              type="text"
              placeholder="Filter by name"
              value={search}
              onChange={(e) => setSeach(e.target.value)}
            />
          </div>

          <select
            defaultValue=""
            onChange={(e) => setTypePokemon(e.target.value)}
          >
            <option value="">Filter by Type</option>
            <optgroup>
              {typesPokemon.map((type, index) => (
                <option value={type} key={index}>
                  {type.toUpperCase()}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="cards">
          {pokemonsFiltrados.map((pokemon, index) => (
            <CardLink key={index} to={`/info/${pokemon.id}`}>
              <Card className={darkMode ? "dark-mode" : ""}>
                <img src={pokemon.sprites.front_default} alt="" />
                <p className={darkMode ? "dark-mode" : ""}>{pokemon.name}</p>
              </Card>
            </CardLink>
          ))}
        </div>
      </main>
      <footer className="footer">
        <Button className={darkMode ? "dark-mode" : ""} onClick={carregarMais}>Carregar Mais</Button>
      </footer>
    </HomeContainer>
  );
}

export default Home;

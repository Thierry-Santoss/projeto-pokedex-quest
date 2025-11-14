import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Info from "./pages/Info";
import { usePokemons } from "../src/hook/useTenPokemons/useTenPokemons";
import { DarkModeProvider } from "./context/darkModeContext";
import "./App.css";
import ThermeWrapper from "./components/ThermeWrapper/ThermeWrapper";

function App() {
  const { pokemons, carregarMais } = usePokemons();

  return (
    <>
      <DarkModeProvider>
        <ThermeWrapper>
          <BrowserRouter basename="/projeto-pokedex-quest">
            <Routes>
              <Route
                path="/"
                element={
                  <Home pokemons={pokemons} carregarMais={carregarMais} />
                }
              ></Route>
              <Route path="/info/:id" element={<Info />}></Route>
            </Routes>
          </BrowserRouter>
        </ThermeWrapper>
      </DarkModeProvider>
    </>
  );
}

export default App;

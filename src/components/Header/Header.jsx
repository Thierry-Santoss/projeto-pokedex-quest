import { HeaderContainer } from "./styled";
import Logo from "../../assets/logo.svg";
import { useDarkMode } from "../../context/darkModeContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon as faMoonSolid } from "@fortawesome/free-solid-svg-icons";
import { faMoon as faMoonRegular } from "@fortawesome/free-regular-svg-icons";

export default function Header() {
  const { darkMode, setDarkMode } = useDarkMode();

  

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <HeaderContainer>
      <img src={Logo} alt="" />
      <div className="change-mode">
        <button className={darkMode ? "darkMode" : ""} onClick={toggleDarkMode}>
          {darkMode ? (
            <>
              <FontAwesomeIcon icon={faMoonSolid} className="iconDark" />
              <p>Ligth Mode</p>
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faMoonRegular} className="iconLigth" />
              <p>Dark Mode</p>
            </>
          )}
        </button>
      </div>
    </HeaderContainer>
  );
}

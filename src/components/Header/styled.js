import styled from "styled-components";

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 50px;

  & img {
    min-width: 40%;
    margin-left: 50px;
  }

  & .change-mode {
    & button {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 1rem;
      background-color: rgba(0, 0, 0, 0.8);
      border-radius: 10%;
      color: #fff;
      cursor: pointer;
      border: none;
      transition: 0.3s ease-in-out;

      &:hover {
        box-shadow: 0 0 30px 20px #fff;
        transform: scale(1.07);
      }
    }

    & button.darkMode {
      background-color: rgba(255, 255, 255, 0.8);
      color: #000;

      &:hover {
        box-shadow: 0 0 30px 20px rgba(255, 180, 0, 0.25);
      }

    }
  }
`;

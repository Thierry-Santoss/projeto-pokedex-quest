import styled from "styled-components";

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  & .link-back {
    background-color: rgba(0, 0, 0, 0.8);
    padding: 1rem 2rem;
    max-width: 100px;
    border-radius: 10%;
    color: #fff;
    display: flex;
    justify-content: center;
    transition: 0.3s ease-in-out;

    &:hover {
      transform: scale(1.07);
      box-shadow: 0 0 30px 20px #fff;
    }

    &.dark-mode {
      background-color: rgba(255, 255, 255, 0.8);
      color: #000;

      &:hover {
        box-shadow: 0 0 30px 20px rgba(255, 180, 0, 0.25);
      }
    }
  }

  & .info {
    &.dark-mode {
      & .nome-foto {
        & h1 {
          color: #000;
        }
      }

      & .move-abilites {
        & .moves,
        & .habilites {
          & select {
            background-color: #000;
            color: #fff;
          }
        }
      }
    }

    & .nome-foto {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      width: 50%;

      & h1 {
        text-transform: uppercase;
        font-size: 40px;
        color: #ffd700;
      }

      & img {
        height: auto;
        max-width: 100%;
      }

      & .types {
        display: flex;
        justify-content: center;
        gap: 20px;
        flex-wrap: wrap;
        min-width: 200px;
      }
    }

    & .move-abilites {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      width: 50%;

      & .moves {
        display: flex;
        flex-direction: column;
        gap: 20px;

        & select {
          max-width: 240px;
          text-transform: uppercase;
          font-weight: bold;
          padding: 0.5rem;
          font-size: 15px;
          cursor: pointer;
          min-height: 54px;
        }

        & .move-descrition {
          min-height: 80px;

          & h2 {
            color: #ff6347;
            font-size: 30px;
          }
        }
      }

      & .habilites {
        display: flex;
        flex-direction: column;
        gap: 20px;

        & select {
          max-width: 240px;
          text-transform: uppercase;
          font-weight: bold;
          padding: 0.5rem;
          font-size: 15px;
          cursor: pointer;
          min-height: 72px;
        }

        & .ability-descrition {
          min-height: 80px;
          & h2 {
            color: #4682b4;
            font-size: 30px;
          }
        }
      }
    }
  }
`;

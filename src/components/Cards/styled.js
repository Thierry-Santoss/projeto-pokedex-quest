import { Link } from "react-router-dom";
import styled from "styled-components";

export const CardLinkContainer = styled(Link)`
  text-decoration: none;
`;

export const CardContainer = styled.div`
  background-color: rgba(0, 0, 0, 0.8);
  padding: 1rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 10%;
  transition: 0.3s ease-in-out;
  max-width: 160px;

  &:hover {
    box-shadow: 0 0 30px 20px white;
    transform: scale(1.07);
  }

  &.dark-mode {
    background-color: rgba(255, 255, 255, 0.8);
    &:hover {
      box-shadow: 0 0 30px 20px rgba(255, 180, 0, 0.25);
    }
  }

  & p {
    text-transform: uppercase;
    color: #fff;
    font-weight: bold;

    &.dark-mode {
      color: #000;
    }
  }
`;

export const CardInformationContainer = styled.div`
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  padding: 2rem 1rem;
  max-width: 1000px;

  &.dark-mode {
    background-color: rgba(255, 255, 255, 0.8);
  }

  @media(max-width: 650px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
`;

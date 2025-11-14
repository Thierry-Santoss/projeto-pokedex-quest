import styled from "styled-components";

export const MyButton = styled.button`
  padding: 1rem;
  background-color: #000;
  color: #fff;
  font-size: 20px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s ease-in-out;

  &:hover {
    box-shadow: 0 0 30px 20px white;
    transform: scale(1.07);
  }

  &.dark-mode {
    background-color: rgba(255, 255, 255, 0.8);
    color: #000;
    &:hover {
      box-shadow: 0 0 30px 20px rgba(255, 180, 0, 0.25);
    }
  }
`;

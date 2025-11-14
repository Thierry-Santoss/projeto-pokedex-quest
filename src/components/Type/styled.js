import styled from "styled-components";

export const TypeContainer = styled.div`
    padding: 1rem;
    border-radius: 10%;

    & p {
      text-transform: uppercase;
      color: #fff;
      font-weight: bold;
    }

    &.dark-mode {
      & p {
        color: #000;
      }
    }
`;

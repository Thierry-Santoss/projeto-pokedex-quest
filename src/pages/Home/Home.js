import styled from "styled-components";

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  .main {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;

    & .filters {
      display: flex;
      gap: 50px;

      & .input {
        input {
          width: 110%;
          height: 50px;
          border-radius: 30px;
          border: none;
          font-size: 20px;
          color: #000;
          font-weight: bold;
          padding-left: 10px;

          &::placeholder {
            font-size: 20px;
            color: #000;
            font-weight: bold;
            padding-left: 10px;
          }
        }
      }

      & select {
        width: 35%;
        border-radius: 30px;
        border: none;
        font-size: 20px;
        padding-left: 5px;
      }
    }

    & .cards {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 20px;
    }
  }

  .footer {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;

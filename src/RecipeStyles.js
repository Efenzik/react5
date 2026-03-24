import styled, { createGlobalStyle, css } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #fdfae7;
    padding: 20px;
  }
`;

export const RecipeList = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
`;

export const RecipeCard = styled.div`
  background: white;
  border-radius: 15px;
  width: 300px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  padding-bottom: 20px;

  /* Складний рецепт (Difficulty 3) виділяється візуально */
  ${(props) =>
    props.isHard &&
    css`
      border: 2px solid #ff4d4d;
      transform: scale(1.02);
    `}
`;

export const RecipeImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

export const RecipeTitle = styled.h3`
  text-align: center;
  font-size: 18px;
  margin: 15px 0;
`;

export const InfoWrapper = styled.div`
  display: flex;
  justify-content: space-around;
  background-color: #f9f9f9;
  padding: 10px;
  margin: 10px;
  border-radius: 20px;
  font-size: 12px;
`;

export const DifficultyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 15px;

  span {
    font-weight: bold;
    margin-bottom: 10px;
  }
`;

export const BadgeList = styled.div`
  display: flex;
  gap: 5px;
`;

export const Badge = styled.div`
  padding: 5px 15px;
  border-radius: 15px;
  font-size: 12px;
  background-color: ${(props) => (props.active ? props.color : "#fffbe6")};
  color: ${(props) => (props.active ? "white" : "#333")};
  border: 1px solid #eee;
`;

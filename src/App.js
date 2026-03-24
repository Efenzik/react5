import React, { Component } from "react";
import {
  GlobalStyle,
  RecipeList,
  RecipeCard,
  RecipeImage,
  RecipeTitle,
  InfoWrapper,
} from "./RecipeStyles";
import Difficulty from "./Difficulty";

class App extends Component {
  state = {
    recipes: [
      {
        id: 1,
        name: "french fries",
        difficulty: 1,
        time: 5,
        servings: 1,
        calories: 50,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAZl4waz5ZMn7VgVGHrGZ5Rw3AKXg7JXowow&s",
      },
      {
        id: 3,
        name: "Smoked salmon burger",
        difficulty: 2,
        time: 20,
        servings: 6,
        calories: 210,
        img: "https://hips.hearstapps.com/hmg-prod/images/hlh030125lifeweightsandplates-001-67c867f5758c9.jpg?crop=0.306xw:0.393xh;0.124xw,0.607xh&resize=1200:*",
      },
      {
        id: 2,
        name: "Chicken Biryani",
        difficulty: 3,
        time: 40,
        servings: 4,
        calories: 700,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwaF6-1Auf1DuOXo9FhalxTrx1j-BnkoOu4A&s",
      },
    ],
  };

  render() {
    return (
      <>
        <GlobalStyle />
        <RecipeList>
          {this.state.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} isHard={recipe.difficulty === 3}>
              <RecipeImage src={recipe.img} alt={recipe.name} />
              <RecipeTitle>{recipe.name}</RecipeTitle>

              <InfoWrapper>
                <span>⏱ {recipe.time} min</span>
                <span>👥 {recipe.servings} servings</span>
                <span>🔥 {recipe.calories} calories</span>
              </InfoWrapper>

              <Difficulty difficulty={recipe.difficulty} />
            </RecipeCard>
          ))}
        </RecipeList>
      </>
    );
  }
}

export default App;

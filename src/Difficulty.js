import React, { Component } from "react";
import { DifficultyWrapper, BadgeList, Badge } from "./RecipeStyles";

class Difficulty extends Component {
  render() {
    const { difficulty } = this.props;

    return (
      <DifficultyWrapper>
        <span>Difficulty</span>
        <BadgeList>
          <Badge active={difficulty === 1} color="#ff7675">
            Easy
          </Badge>
          <Badge active={difficulty === 2} color="#ff7675">
            Medium
          </Badge>
          <Badge active={difficulty === 3} color="#ff7675">
            Hard
          </Badge>
        </BadgeList>
      </DifficultyWrapper>
    );
  }
}

export default Difficulty;

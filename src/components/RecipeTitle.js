import React, { Component } from 'react';
import './RecipeTitle.css';

class RecipeTitle extends Component {
  render() {
    return (
      <div className="recipe-title">
        <h1>Peking Duck</h1>
        <p className="subtitle">A traditional Chinese dish with crispy skin and tender meat</p>
      </div>
    );
  }
}

export default RecipeTitle;


import React, { Component } from 'react';
import './App.css';
import RecipeTitle from './components/RecipeTitle';
import Ingredients from './components/Ingredients';
import Instructions from './components/Instructions';
import RecipeImage from './components/RecipeImage';

class App extends Component {
  render() {
    return (
      <div className="App">
        <div className="recipe-container">
          <RecipeTitle />
          <RecipeImage />
          <Ingredients />
          <Instructions />
        </div>
      </div>
    );
  }
}

export default App;


import React, { Component } from 'react';
import './Ingredients.css';

class Ingredients extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ingredients: [
        { name: 'Whole duck, dressed', quantity: '1 (4 pound)' },
        { name: 'Ground cinnamon', quantity: '½ teaspoon' },
        { name: 'Ground ginger', quantity: '½ teaspoon' },
        { name: 'Ground nutmeg', quantity: '¼ teaspoon' },
        { name: 'Ground white pepper', quantity: '¼ teaspoon' },
        { name: 'Ground cloves', quantity: '⅛ teaspoon' },
        { name: 'Soy sauce', quantity: '3 tablespoons, divided' },
        { name: 'Honey', quantity: '1 tablespoon' },
        { name: 'Green onions', quantity: '5, divided' },
        { name: 'Plum jam', quantity: '½ cup' },
        { name: 'Finely chopped chutney', quantity: '¼ cup' },
        { name: 'Sugar', quantity: '1 ½ teaspoons' },
        { name: 'Distilled white vinegar', quantity: '1 ½ teaspoons' },
        { name: 'Orange', quantity: '1, sliced in rounds' },
        { name: 'Chopped fresh parsley', quantity: '1 tablespoon, for garnish' }
      ]
    };
  }

  render() {
    return (
      <div className="ingredients">
        <h2>Ingredients</h2>
        <ul className="ingredients-list">
          {this.state.ingredients.map((ingredient, index) => (
            <li key={index} className="ingredient-item">
              <span className="ingredient-name">{ingredient.name}</span>
              <span className="ingredient-quantity">{ingredient.quantity}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Ingredients;


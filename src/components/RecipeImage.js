import React, { Component } from 'react';
import './RecipeImage.css';

class RecipeImage extends Component {
  render() {
    // Using a placeholder image URL - in production, use an actual image
    const imageUrl = 'https://www.allrecipes.com/thmb/YTAkxAhXUQHlkU_nFuGgrfMeWF4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-hero-3344139da66141b687e1d7b85b995bf5.jpg';
    
    return (
      <div className="recipe-image">
        <img 
          src={imageUrl} 
          alt="Peking Duck - crispy roasted duck with golden brown skin"
          onError={(e) => {
            // Fallback if image fails to load
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'block';
          }}
        />
        <div className="image-placeholder" style={{ display: 'none' }}>
          <p>Image: Peking Duck</p>
        </div>
      </div>
    );
  }
}

export default RecipeImage;


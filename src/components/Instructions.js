import React, { Component } from 'react';
import './Instructions.css';

class Instructions extends Component {
  constructor(props) {
    super(props);
    this.state = {
      instructions: [
        {
          step: 1,
          description: 'Gather all ingredients.',
          imageUrl: 'https://www.allrecipes.com/thmb/v1HCZw8CuQpGRC8ymfwLOro5GHg=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-01-bd86c52fe4f94fadb60710c5dc8c5693.jpg'
        },
        {
          step: 2,
          description: 'Rinse duck inside and out; pat dry. Cut off tail and discard.',
          imageUrl: 'https://www.allrecipes.com/thmb/uovhhnqFMNQWB7d6OT0HWvYoJrE=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-02-7ee0f0d392214811aecd277769cf4355.jpg'
        },
        {
          step: 3,
          description: 'Mix cinnamon, ginger, nutmeg, white pepper, and cloves together in a small bowl. Sprinkle 1 teaspoon of spice mix into cavity of duck.',
          imageUrl: 'https://www.allrecipes.com/thmb/NmWHwAkPkvyR-hhIvXhof3VPyf4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-03-8b41f8b232a548f198019d2e7c828413.jpg'
        },
        {
          step: 4,
          description: 'Stir 1 tablespoon soy sauce into remaining spice mix and rub evenly over entire outside of duck.',
          imageUrl: 'https://www.allrecipes.com/thmb/f5QsH9iwtd93EHnzxgd5VP3GPrk=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-04-93216b54481f43f487030c7ad138d22d.jpg'
        },
        {
          step: 5,
          description: 'Cut 1 green onion in half and tuck it inside cavity.',
          imageUrl: 'https://www.allrecipes.com/thmb/OJO7Xn0lWqvc69ya_fxUcFVG5tE=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-05-473f460d66d2436fbe202aa85839fdfd.jpg'
        },
        {
          step: 6,
          description: 'Cover and refrigerate duck for at least 2 hours or up to overnight.',
          imageUrl: 'https://www.allrecipes.com/thmb/I78omiUaH2XZyHsaRk1e4rKGoo0=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-06-7ecf93a276ec46a5a87adf1b84b89672.jpg'
        },
        {
          step: 7,
          description: 'Place duck breast-side up on a rack set in a wok or pot. Steam for 1 hour, adding more water as it evaporates.',
          imageUrl: 'https://www.allrecipes.com/thmb/UT558DqDAqq0RgLX9G0uzJbuPh0=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-07-c5d3105ad8ea413ab9c93c4d65f01bd8.jpg'
        },
        {
          step: 8,
          description: 'Lift duck with two large spoons to drain juices and green onion.',
          imageUrl: 'https://www.allrecipes.com/thmb/Xf1n5zgDXkmrjsq1AAVmS753dag=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-08-886b2449214d412892765402591aa4ec.jpg'
        },
        {
          step: 9,
          description: 'Preheat the oven to 375 degrees F (190 degrees C). Place duck breast-side up in a roasting pan and prick skin all over with a fork.',
          imageUrl: 'https://www.allrecipes.com/thmb/ZtkSJJvNnsvgiTOcxAXHyzS7idc=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-09-9190265ab14240afb61d3cf39d6ebc4d.jpg'
        },
        {
          step: 10,
          description: 'Roast duck in the preheated oven for 30 minutes.',
          imageUrl: 'https://www.allrecipes.com/thmb/zmnpsYRtxeVhzYm7-uxXSBezvKQ=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-010-1d23fab10f404e18aa630b78123625f9.jpg'
        },
        {
          step: 11,
          description: 'Mix together remaining 2 tablespoons soy sauce and honey in a small bowl. Brush honey mixture onto duck.',
          imageUrl: 'https://www.allrecipes.com/thmb/Nr5JFAzuGDF4b7JZ681gKl7W9ko=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-011-2dd7444dcc1f4e03b7455039163daaec.jpg'
        },
        {
          step: 12,
          description: 'Increase the oven temperature to 500 degrees F (260 degrees C). Roast until skin is richly browned, about 5 minutes. Do not allow skin to char.',
          imageUrl: 'https://www.allrecipes.com/thmb/WEFT9pIHNLQCKWGUBixzczm6iyw=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-12-0530ce37953344ca8bba07d1dde38e14.jpg'
        },
        {
          step: 13,
          description: 'Mix plum jam, chutney, sugar, and vinegar in a small serving bowl. Chop remaining green onions and place them into a separate bowl.',
          imageUrl: 'https://www.allrecipes.com/thmb/dJXt1MqDRWx-RU6qN9bLOBO8R9M=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-13-ac25c7aca0fb4604ae54c15fbbe9435d.jpg'
        },
        {
          step: 14,
          description: 'Place whole duck onto a serving platter and garnish with orange slices and fresh parsley. Serve with plum sauce and chopped green onions.',
          imageUrl: 'https://www.allrecipes.com/thmb/_EXZGKUWhKgJRmlfCFpxOWREGUM=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-31972-peking-duck-DDMFS-4x3-step-14-02470433e5864a1d8c5d8b5381229306.jpg'
        }
      ]
    };
  }

  render() {
    return (
      <div className="instructions">
        <h2>Cooking Instructions</h2>
        <ol className="instructions-list">
          {this.state.instructions.map((instruction) => (
            <li key={instruction.step} className="instruction-item">
              <div className="step-content">
                <div className="step-header">
                  <span className="step-number">{instruction.step}</span>
                  <span className="step-description">{instruction.description}</span>
                </div>
                <div className="step-image-container">
                  <img 
                    src={instruction.imageUrl} 
                    alt={`Step ${instruction.step}: ${instruction.description}`}
                    className="step-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }
}

export default Instructions;


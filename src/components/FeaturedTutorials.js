import React from 'react';
import './styling/FeaturedTutorials.css';

const FeaturedTutorials = () => {
  // Sample data for tutorials using arrays as required
  const tutorials = [
    {
      id: 1,
      title: "how to build a react application",
      description: "today i am going to show you how to build a react application from scratch.",
      image: "https://picsum.photos/300/200?random=4",
      author: "Pawan Chayandul",
      rating: 4.9,
      username: "@pawanchayandul"
    },
    {
      id: 2,
      title: "how to set up a postman collection",
      description: "In this tutorial, we will learn how to set up a Postman collection for API testing.",
      image: "https://picsum.photos/300/200?random=5",
      author: "Pawan Chayandul",
      rating: 5,
      username: "@pawanchayandul"
    },
    {
      id: 3,
      title: "how to use async/await in JavaScript",
      description: "In this tutorial, we will explore how to use async/await for better asynchronous code.",
      image: "https://picsum.photos/300/200?random=6",
      author: "Pawan Chayandul",
      rating: 4.9,
      username: "@pawanchayandul"
    }
  ];

  return (
    <div className="featured-section">
        <div className="section-header">
          <h2>Featured Tutorials</h2>
        </div>
      <div className="container">
        
        
        <div className="cards-grid">
          {tutorials.map((tutorial) => (
            <div key={tutorial.id} className="card">
              <img src={tutorial.image} alt={tutorial.title} className="card-image" />
              <div className="card-content">
                <h3 className="card-title">{tutorial.title}</h3>
                <p className="card-description">{tutorial.description}</p>
                <div className="card-footer">
                  <div className="rating-author">
                    <div className="rating">
                      <i className="fas fa-star"></i>
                      <span>{tutorial.rating}</span>
                    </div>
                    <div className="author">{tutorial.author}</div>
                    <div className="username">{tutorial.username}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
      <div className="button-container">
          <button className="see-all-btn">See all tutorials</button>
        </div>
    </div>
  );
};

export default FeaturedTutorials;

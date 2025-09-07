import React from 'react';
import './styling/FeaturedArticles.css';

const FeaturedArticles = () => {
  // Sample data for articles using arrays as required
  const articles = [
    {
      id: 1,
      title: "lets learn React",
      description: "10 reasons why you should learn React",
      image: "https://picsum.photos/300/200?random=1",
      author: "Pawan Chayandul",
      rating: 5,
      date: "28 Jul 2025"
    },
    {
      id: 2,
      title: "Understanding of Rest Apis",
      description: "this article explains the fundamentals of Rest APis and how to use them effectively in your applications.",
      image: "https://picsum.photos/300/200?random=2",
      author: "Pawan Chayandul",
      rating: 4.9,
      date: "28 Jul 2025"
    },
    {
      id: 3,
      title: "future IT and software service Industry",
      description: "explain the future trends in IT and how AI is replacing traditional software development practices.",
      image: "https://picsum.photos/300/200?random=3",
      author: "Pawan Chayandul",
      rating: 5,
      date: "28 Jul 2025"
    }
  ];

  return (
    <div className="featured-section">
        <div className="section-header">
          <h2>Featured Articles</h2>
        </div>
        <div className="container">
            <div className="cards-grid">
            {articles.map((article) => (
                <div key={article.id} className="card">
                <img src={article.image} alt={article.title} className="card-image" />
                <div className="card-content">
                    <h3 className="card-title">{article.title}</h3>
                    <p className="card-description">{article.description}</p>
                    <div className="card-footer">
                    <div className="rating-author">
                        <div className="rating">
                          <i className="fas fa-star"></i>
                          <span>{article.rating}</span>
                        </div>
                        <div className="author">{article.author}</div>
                    </div>
                    <div className="date">{article.date}</div>
                    </div>
                </div>
                </div>
            ))}
            </div>
        
      </div>
      <div className="button-container">
          <button className="see-all-btn">See all articles</button>
        </div>
    </div>
  );
};

export default FeaturedArticles;

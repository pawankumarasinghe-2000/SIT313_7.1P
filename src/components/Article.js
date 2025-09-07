import React from 'react'
import './styling/Article.css'

function Article() {
  return (
    <div className="article-form">
      <h2>Create New Article</h2>
      <form>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter a descriptive title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="abstract">Abstract:</label>
          <textarea
            id="abstract"
            name="abstract"
            placeholder="Enter a 1-paragraph abstract"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="articleText">Article Text:</label>
          <textarea
            id="articleText"
            name="articleText"
            placeholder="Enter a 1-paragraph abstract"
            rows="6"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags:</label>
          <input
            type="text"
            id="tags"
            name="tags"
            placeholder="Please add up to 2 tags to describe what your article is about"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Post 
        </button>
      </form>
    </div>
  )
}

export default Article;
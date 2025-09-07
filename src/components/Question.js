import React from 'react';
import './styling/Question.css';

const Question = () => {
  return (
    <form className="question-form">
      <h2>Ask a Question</h2>
      
      <div className="form-group">
        <label htmlFor="questionTitle">Question Title</label>
        <input
          type="text"
          id="questionTitle"
          name="title"
          placeholder="Start your question with how, what, why, etc."
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="questionDescription">Describe your problem</label>
        <textarea
          id="questionDescription"
          name="description"
          placeholder="Provide a detailed description of your problem or question..."
          rows="8"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="questionTags">Tags</label>
        <div className="tags-container">
          <input
            type="text"
            id="questionTags"
            placeholder="Add up to 3 tags to describe what your question is about"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          Post
        </button>
      </div>
    </form>
  );
};

export default Question;
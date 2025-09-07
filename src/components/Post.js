import React, { useState } from 'react';
import './styling/Post.css';
import Question from './Question';
import Article from './Article';

const Post = () => {
  const [postType, setPostType] = useState('question');

  const PoastChange = (e) => {
    setPostType(e.target.value);
  };

  return (
    <div className="post-page">
      <div className="post-container">
        <h1 className="post-title">New Post</h1>
        <div className="post-type-selector">
          <label className="radio-label">
            <input
              type="radio"
              name="postType"
              value="question"
              checked={postType === 'question'}
              onChange={PoastChange}
            />
            <span className="radio-custom"></span>
            Question
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="postType"
              value="article"
              checked={postType === 'article'}
              onChange={PoastChange}
            />
            <span className="radio-custom"></span>
            Article
          </label>
        </div>

        
        {postType === 'question' ? <Question /> : <Article />}
      </div>
    </div>
  );
};

export default Post; 
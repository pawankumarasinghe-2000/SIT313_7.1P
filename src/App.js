

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './components/styling/App.css';
import Header from './components/Header';
import Home from './components/Home';
import Post from './components/Post';
import Login from './components/Login';
import SignUp from './components/SignUp';


function App() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  // Optionally, you can use useNavigate for redirects
  // const navigate = useNavigate();

  const handleLoginSuccess = (email) => {
    setIsLoggedIn(true);
    setShowSignUp(false);
    setUserEmail(email);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
  };

  const handleSwitchToSignUp = () => {
    setShowSignUp(true);
  };

  const handleSwitchToLogin = () => {
    setShowSignUp(false);
  };

  return (
    <Router>
      <div className="App">
  <Header userEmail={userEmail} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post" element={<Post />} />
          <Route path="/login" element={
            showSignUp ? (
              <SignUp onSwitchToLogin={handleSwitchToLogin} />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} onLogout={handleLogout} isLoggedIn={isLoggedIn} onSwitchToSignUp={handleSwitchToSignUp} />
            )
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

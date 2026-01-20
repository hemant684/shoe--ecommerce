import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Demo credentials for testing
console.log('%c🔐 DEMO LOGIN CREDENTIALS', 'color: #00ff00; font-size: 16px; font-weight: bold;');
console.log('%cAccount 1:', 'color: #ffff00; font-weight: bold;');
console.log('Email: demo@example.com');
console.log('Password: demo123');
console.log('%cAccount 2:', 'color: #ffff00; font-weight: bold;');
console.log('Email: john@example.com');
console.log('Password: john123');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

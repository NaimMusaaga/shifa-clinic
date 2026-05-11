import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../App'; // تأكد أن App.jsx موجود بجانب هذا الملف
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

import './index.css'; // 👈 imprescindible

import './styles/docx-preview.css';



createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <div className="min-h-dvh flex items-center justify-center bg-gray-50">
        <App />
      </div>
    </BrowserRouter>
  </React.StrictMode>
);

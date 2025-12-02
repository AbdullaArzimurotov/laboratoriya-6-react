import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NewsList from './components/NewsList';
import NewsEditor from './components/NewsEditor';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Новостной портал</h1>
      
      {/* Routes - sahifalar almashadigan joy */}
      <Routes>
        
        {/* Bosh sahifa (Ro'yxat): http://localhost:5173/ */}
        <Route path="/" element={<NewsList />} />
        
        {/* Batafsil sahifa: http://localhost:5173/news/1 */}
        {/* :id - bu o'zgaruvchan qism (ID) */}
        <Route path="/news/:id" element={<NewsEditor />} />
        
      </Routes>
    </div>
  );
}

export default App;
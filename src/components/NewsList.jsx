import React, { useState, useEffect } from 'react';
import axios from 'axios';
// Router'dan useNavigate hukini chaqiramiz
import { useNavigate } from 'react-router-dom';

function NewsList() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // navigate funksiyasini yaratamiz
  const navigate = useNavigate();

  useEffect(() => {
    // API dan ma'lumot olamiz
    axios.get('http://localhost:3001/news')
      .then(response => {
        setNews(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Ma'lumotlarni yuklashda xatolik yuz berdi");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Yuklanmoqda...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="news-list-container">
      {news.map(item => (
        <div 
          key={item.id} 
          className="news-card"
          // Bosilganda /news/ID manziliga o'tamiz
          onClick={() => navigate(`/news/${item.id}`)}
        >
          <img src={item.imageUrl} alt={item.title} />
          <h3>{item.title}</h3>
          <p>{item.shortText}</p>
        </div>
      ))}
    </div>
  );
}

export default NewsList;
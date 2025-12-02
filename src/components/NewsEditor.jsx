import React, { useState, useEffect } from 'react';
import axios from 'axios';
// useParams (ID olish uchun) va useNavigate (qaytish uchun) huklarini chaqiramiz
import { useParams, useNavigate } from 'react-router-dom';

function NewsEditor() {
  const { id } = useParams(); // URL dagi :id ni olamiz
  const navigate = useNavigate(); // Orqaga qaytish uchun

  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // API dan ID bo'yicha ma'lumot olamiz
    axios.get(`http://localhost:3001/news/${id}`)
      .then(response => {
        setNewsItem(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Yangilik topilmadi yoki server xatosi");
        setLoading(false);
      });
  }, [id]); // ID o'zgarganda qayta ishlaydi

  if (loading) return <p>Yuklanmoqda...</p>;
  if (error) return (
      <div>
          <p>{error}</p>
          <button onClick={() => navigate('/')}>Bosh sahifaga qaytish</button>
      </div>
  );
  if (!newsItem) return null;

  return (
    <div className="news-detail-container">
      {/* Orqaga qaytish tugmasi (-1 tarixda bir qadam orqaga degani) */}
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Orqaga
      </button>

      <h2>{newsItem.title}</h2>
      <img src={newsItem.imageUrl} alt={newsItem.title} />
      
      <div className="full-text">
        <p>{newsItem.fullText}</p>
      </div>
    </div>
  );
}

export default NewsEditor;
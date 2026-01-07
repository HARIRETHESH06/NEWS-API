import React, { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

const News = ({ category }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=44120a7b2eb94c88b648ab233add2304`
    )
      .then(res => res.json())
      .then(data => setArticles(data.articles));
  }, [category]);

  return (
    <div>
      {/* CENTER TITLE */}
      <h2 className="news-title">
        {category.charAt(0).toUpperCase() + category.slice(1)} News
      </h2>

      {/* NEWS CARDS */}
      <div className="news-grid">
        {articles.map((article, index) => (
          <NewsCard
            key={index}
            title={article.title}
            description={article.description}
            image={article.urlToImage}
            url={article.url}
          />
        ))}
      </div>
    </div>
  );
};

export default News;

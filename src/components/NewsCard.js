import React from "react";

const NewsCard = ({ title, description, image, url }) => {
  return (
    <div className="news-card">
      <img
        src={image || "https://via.placeholder.com/300"}
        alt="news"
        className="news-image"
      />

      <div className="news-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="read-more"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsCard;

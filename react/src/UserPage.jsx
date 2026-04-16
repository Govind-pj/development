import React from "react";
import "./index.css"; // External CSS file

function Cards() {

  const cards = [
    {
      title: "Shopping",
      subtitles: ["Grocery", "Hypermarket"],
      image: "/images/market.png",
      buttonText: "View Store",
    },
    {
      title: "Travels",
      subtitles: ["Autoriksha", "Jeep"],
      image: "/images/travel.png",
      buttonText: "Check availability",
    },
    {
      title: "Online Payment",
      subtitles: ["Water Payment", "Current Bill"],
      image: "/images/onlinepayment.png",
      buttonText: "View Bills",
    },
    {
      title: "Waste Management",
      subtitles: ["Waste Collection", "Garbage Pickup"],
      image: "/images/wasted.png",
      buttonText: "View More",
    }
  ];

   
  function renderSubtitles(subtitles) {
    return subtitles.map(function (subtitle, i) {
      return <li key={i}>{subtitle}</li>;
    });
  }

  
  function renderCards() {
    return cards.map(function (card, index) {
      return (
    
        <div className="Usercard" key={index}>
          <img src={card.image} alt={card.title} className="card-image" />
          <h1 className="hometitle">{card.title}</h1>
          <ul className="subtitles">{renderSubtitles(card.subtitles)}</ul>
          <button className="more-button">{card.buttonText}</button>
        </div>
      
      );
    });
  }

   return (
    <div className="cards-section">

      {/* ✅ Heading added */}
      <h2 className="section-title">Other Services</h2>
      <h3 className="para">if you want,you can click the button below to get more information.</h3>

      <div className="cards-container">
        {renderCards()}
      </div>

    </div>
  );
}

export default Cards;
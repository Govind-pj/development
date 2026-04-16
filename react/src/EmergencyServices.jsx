import React from "react";
import "./index.css";

function EmergencyServices() {
  const services = [
    { name: "Ambulance", number: "95455779", icon: "🚑", color: "red" },
    { name: "Kuttiady Police Station", number: "9497987189", icon: "👮", color: "blue" },
    { name: "Govt Hospital Kuttiady", number: "0496 2597173", icon: "🏥", color: "green" },
    { name: "Drinking Water", number: "0484843285", icon: "💧", color: "gray" },
    { name: "KSEB Thottilpalam", number: "1912", icon: "⚡", color: "orange" },
    { name: "24x7 Helpline", number: "09485745459", icon: "🌐", color: "dark" },
    {name: "Fire Force Nadapuram", number: "0965482314", icon: "🚒", color: "red" }
  ];

  return (
    <div className="emergency-container">

      {/* Top Badge */}
      <span className="badge">24 / 7 AVAILABLE</span>

      {/* Title */}
      <h2>Emergency Services</h2>
      <p className="subtitle">
        Tap any card to call instantly. All numbers are live and verified.
      </p>

      {/* Grid */}
      <div className="grid">
        {services.map((item, index) => (
          <div className="card" key={index}>
            <div className="icon">{item.icon}</div>
            <div>
              <p className="service-name">{item.name}</p>
              <p className={`number ${item.color}`}>{item.number}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default EmergencyServices;
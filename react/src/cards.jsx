import React from "react";
import "./index.css";

function TeamLayout() {
  const members = [
    { name: "Ajay Chandran", role: "PRESIDENT ", img: "/images/ajay.jpeg" },
    { name: "Muhammad Anas", role: "SECRETARY", img: "/images/anaz.jpeg" },
    { name: "Vinodan", role: "VICE PRESIDENT", img: "/images/vinodan.jpeg" },
    { name: "Amal Prem", role: "TREASURER", img: "/images/amal.jpeg" },
    { name: "Deneena", role: "JOINT SECRETARY", img: "/images/deneena.jpeg" },
    { name: "Preman", role: "GENERALBODY MEMBER", img: "/images/preman.jpeg" },
  ];

  return (
    <div className="team-container">

      {/* LEFT GRID */}
      <div className="team-grid">
        {members.map((m, i) => (
          <div className="team-card" key={i}>
            <img src={m.img} alt={m.name} />
            <div className="card-info">
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT TEXT */}
      <div className="team-text">
        <h1>
          MEET THE <br /> PANCHAYATH TEAM
        </h1>
        <p>Kayakkodi Grama Panchayat is
a local self-government body in the Kozhikode district of Kerala, India, specifically located near Kuttyady (PIN: 673508).</p>
      </div>

    </div>
  );
}

export default TeamLayout;
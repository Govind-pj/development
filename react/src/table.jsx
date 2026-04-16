import React from "react";
import "./index.css";

function WardMembers() {
  const members = [
    {
      ward: 1,
      name: "Vasantham",
      initial: "V",
      place: "Mokeri",
      contact: "467047632",
    },
    {
      ward: 2,
      name: "Grigari",
      initial: "G",
      place: "Changaramkulam",
      contact: "88540674",
    },
    {
      ward: 3,
      name: "Nanu TT",
      initial: "N",
      place: "Kovukkunnu",
      contact: "543785734",
    },
    {
      ward: 4,
      name: "Vinodan",
      initial: "V",
      place: "Paleri",
      contact: "4543657757",
    },
  ];

  return (
    <div className="ward-container">

      {/* Badge */}
      <span className="badge">LOCAL GOVERNANCE</span>

      {/* Title */}
      <h2>Details of Ward Members</h2>
      <p className="subtitle">
        All elected ward representatives of Kayakkodi Grama Panchayath.
      </p>

      {/* Table Header */}
      <div className="table-header">
        <span>WARD NO</span>
        <span>NAME</span>
        <span>WARD NAME</span>
        <span>CONTACT</span>
      </div>

      {/* Rows */}
      {members.map((item, index) => (
        <div className="row" key={index}>

          <span className="ward-box">{item.ward}</span>

          <div className="name-box">
            <span className="avatar">{item.initial}</span>
            <span>{item.name}</span>
          </div>

          <span className="place">{item.place}</span>

          <span className="contact">{item.contact}</span>

        </div>
      ))}

    </div>
  );
}

export default WardMembers;
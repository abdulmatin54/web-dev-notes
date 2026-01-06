import React from "react";
import lovepic from "../assets/LovePic.jpg";
import "./UserCard.css";
const UserCard = (props) => {
  return (
    <div className="user-container" style={props.style}>
      <p id="user-title">{props.name}</p>
      <img id="user-img" src={props.image} alt={props.name} />
      <p id="user-description">{props.desc}</p>
    </div>
  );
};

export default UserCard;

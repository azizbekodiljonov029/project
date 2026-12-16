import React from "react";
import "./UserCard.css";

function UserCard({ name, role, avatar, bio, isOnline }) {
  return (
    <div className="user-card">
      <div className="avatar-wrapper">
        <img src={avatar} alt={name} className="avatar" />
        <span className={`status-dot ${isOnline ? "online" : "offline"}`} />
      </div>

      <h3 className="user-name">{name}</h3>
      <p className="user-role">{role}</p>
      <p className="user-bio">{bio}</p>

      <button className="contact-btn">Bog'lanish</button>
    </div>
  );
}

export default UserCard;
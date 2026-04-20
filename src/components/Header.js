import React from "react";
import profileImg from "../assets/profile.jpg";

function Header({ name, role, image }) {
  return (
    <div className="bg-dark text-white text-center p-4">
      <img 
        src={image} 
        alt="profile" 
        className="rounded-circle mb-2"
        width="100"
      />
      <h1>{name}</h1>
      <h4>{role}</h4>
    </div>
  );
}

export default Header;  
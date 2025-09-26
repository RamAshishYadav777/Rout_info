import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const goToUser = () => {
    navigate(`/user/ram`, {
      state: { country: "India", hobby: "coding" },
      replace: false, 
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🏠 Home Page</h1>
      <button onClick={goToUser}>Go to Ram's Profile</button>
    </div>
  );
};

export default Home;

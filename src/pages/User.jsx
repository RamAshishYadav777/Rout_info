import React from "react";
import { useParams, useLocation } from "react-router-dom";

const User = () => {
  const { username } = useParams(); 
  const location = useLocation(); 

  const searchParams = new URLSearchParams(location.search);
  const age = searchParams.get("age") || "Not given";

  return (
    <div style={{ padding: "20px" }}>
      <h1>👤 User Profile</h1>
      <h2>Username: {username}</h2>

      <h3>State (passed from Home page):</h3>
      <p>Country: {location.state?.country}</p>
      <p>Hobby: {location.state?.hobby}</p>

      <h3>Query String Parameters:</h3>
      <p>Age: {age}</p>

      <h3>Full Location Object:</h3>
      <pre>{JSON.stringify(location, null, 2)}</pre>
    </div>
  );
};

export default User;

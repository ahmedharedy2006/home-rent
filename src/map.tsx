import React from "react";
import { useLocation } from "react-router-dom";

interface LocationState {
  lat: number;
  lng: number;
  userName?: string;
}

const FreeLocationMap: React.FC = () => {
  const location = useLocation();
  const state = location.state as LocationState;

  if (!state) return <p>No location data provided</p>;

  const { lat, lng, userName } = state;

  return (
    <div style={{ width: "100%", height: "400px" }}>
      <h5>{userName ? `${userName}'s Location` : "Location"}</h5>
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        src={`https://www.google.com/maps?q=${lat},${lng}&hl=en&z=15&output=embed`}
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default FreeLocationMap;

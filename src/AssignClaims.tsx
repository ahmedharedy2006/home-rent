import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import config from "./config";

const availableClaims = [
  "AddHouse",
  "ViewHouses",
  "EditHouse",
  "DeleteHouse",
  // add all other permissions
];

const AssignClaims: React.FC = () => {
  const { id: userId } = useParams<{ id: string }>();
  const [selectedClaims, setSelectedClaims] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const fetchUserClaims = async () => {
      try {
        const res = await axios.get<string[]>(
          `${config.baseApiUrl}/api/Auth/Claims/${userId}`
        );

        // filter claims so we only store known claims
        const filteredClaims = res.data.filter((claim) =>
          availableClaims.includes(claim)
        );

        setSelectedClaims(filteredClaims);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserClaims();
  }, [userId]);

  const handleToggle = (claim: string) => {
    setSelectedClaims((prev) =>
      prev.includes(claim) ? prev.filter((c) => c !== claim) : [...prev, claim]
    );
  };

  const handleSubmit = async () => {
    if (!userId) return;

    try {
      await axios.post(
        `${config.baseApiUrl}/api/Auth/AssignClaims/${userId}`,
        selectedClaims,
        { headers: { "Content-Type": "application/json" } }
      );
      alert("Claims assigned successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to assign claims");
    }
  };

  if (loading) return <p>Loading claims...</p>;

  return (
    <div>
      <h3>Assign Permissions</h3>
      {availableClaims.map((claim) => (
        <div key={claim}>
          <label>
            <input
              type="checkbox"
              checked={selectedClaims.includes(claim)}
              onChange={() => handleToggle(claim)}
            />
            {claim}
          </label>
        </div>
      ))}
      <button className="btn btn-primary mt-3" onClick={handleSubmit}>
        Save Permissions
      </button>
    </div>
  );
};

export default AssignClaims;

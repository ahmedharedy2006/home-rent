import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  id: string;
  userName: string;
  email: string;
  lat: number;
  lng: number;
}

const UsersTable: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Dummy users with locations
    const dummyUsers: User[] = [
      { id: "1", userName: "Alice", email: "alice@example.com", lat: 25.2048, lng: 55.2708 }, // Dubai
      { id: "2", userName: "Bob", email: "bob@example.com", lat: 25.1265, lng: 56.3265 }, // Fujairah
      { id: "3", userName: "Charlie", email: "charlie@example.com", lat: 24.4539, lng: 54.3773 }, // Abu Dhabi
    ];
    setUsers(dummyUsers);
  }, []);

  const handleAssignClaims = (userId: string) => {
    navigate(`/user/${userId}/claims`);
  };

  return (
    <div>
      <h3>Users</h3>
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.userName}</td>
              <td>{user.email}</td>
              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => handleAssignClaims(user.id)}
                >
                  Assign Claims
                </button>
                {/* Button to navigate to map */}
               <button
  className="btn btn-sm btn-success"
  onClick={() =>
    navigate("/map", {
      state: { lat: user.lat, lng: user.lng, userName: user.userName },
    })
  }
>
  Show Location
</button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;

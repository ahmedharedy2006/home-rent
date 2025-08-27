import React, { useEffect, useState } from "react";
import axios from "axios";
import config from "./config";
import { useNavigate } from "react-router-dom";

interface User {
  id: string;
  userName: string;
  email: string;
}

const UsersTable: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${config.baseApiUrl}/api/Auth`);
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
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
                  className="btn btn-sm btn-primary"
                  onClick={() => handleAssignClaims(user.id)}
                >
                  Assign Claims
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

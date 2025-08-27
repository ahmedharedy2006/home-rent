import React, { useEffect, useRef, useState } from "react";
import "./assets/UserProfileDropdown.css"; // we’ll move your CSS there

interface User {
  id: string;
  userName: string;
  imagePath?: string;
  role?: string;
}

const UserProfileDropdown: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Replace with your API call that gets current user
    fetch("/User/GetCurrent")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch user");
        return res.json();
      })
      .then((data) => setUser(data))
      .catch((err) => console.error("Error loading user:", err));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await fetch("/Auth/Logout", { method: "POST" });
    window.location.href = "/"; // redirect to homepage after logout
  };

  return (
    <div
      className={`user-profile-dropdown ${open ? "active" : ""}`}
      ref={dropdownRef}
    >
      <div
        className="profile-toggle"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
      >
        <div className={`avatar-container ${user?.imagePath ? "has-image" : ""}`}>
          {user?.imagePath && user.imagePath !== "/images/users/default-user.png" ? (
            <img
              src={user.imagePath}
              className="profile-avatar"
              alt="صورة المستخدم"
            />
          ) : (
            <i className="ri-user-3-line profile-icon"></i>
          )}
          <div className="online-indicator"></div>
        </div>
        <div className="profile-info">
          <span className="username">{user?.userName || "Guest"}</span>
        </div>
        <i className="dropdown-arrow ri-arrow-down-s-line"></i>
      </div>

      <div className="profile-dropdown-menu">
        <button onClick={handleLogout} className="dropdown-item logout-btn">
          <span>تسجيل الخروج</span>
          <i className="ri-logout-box-r-line dropdown-icon"></i>
        </button>
      </div>
    </div>
  );
};

export default UserProfileDropdown;

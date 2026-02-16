import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Home", icon: "bi-house-door-fill", path: "/" },
    { name: "Search", icon: "bi-search", path: "/search" },
    { name: "Explore", icon: "bi-compass", path: "/explore" },
    { name: "Reels", icon: "bi-camera-reels", path: "/reels" },
    { name: "Messages", icon: "bi-chat-dots", path: "/messages" },
    { name: "Notifications", icon: "bi-heart", path: "/notifications" },
    { name: "Create", icon: "bi-plus-circle", path: "/create" },
    { name: "Profile", icon: "bi-person-circle", path: "/profile" },
  ];

  return (
    <div className="insta-sidebar d-flex flex-column justify-content-between">

      {/* Top Section */}
      <div>
        <div className="insta-logo">Instagram</div>

        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`insta-menu-item ${
              location.pathname === item.path ? "active" : ""
            }`}
            onClick={() => navigate(item.path)}
          >
            <i className={`bi ${item.icon} me-3 fs-5`}></i>
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div>
        <div className="insta-menu-item">
          <i className="bi bi-threads me-3 fs-5"></i>
          <span>Threads</span>
        </div>

        <div className="insta-menu-item">
          <i className="bi bi-list me-3 fs-5"></i>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

import React from "react";

function Notifications() {
  const notifications = [
    "john_doe liked your photo",
    "sarah_lee started following you",
    "travel_with_bro commented on your post"
  ];

  return (
    <div className="p-4">
      <h5 className="mb-4">Notifications</h5>

      {notifications.map((note, index) => (
        <div key={index} className="mb-3">
          {note}
        </div>
      ))}
    </div>
  );
}

export default Notifications;

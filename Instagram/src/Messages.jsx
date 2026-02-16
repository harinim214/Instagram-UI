import React from "react";

function Messages() {
  const chats = ["john_doe", "sarah_lee", "travel_with_bro"];

  return (
    <div className="p-4">
      <h5 className="mb-4">Messages</h5>

      {chats.map((chat, index) => (
        <div
          key={index}
          className="d-flex align-items-center mb-3 p-2 rounded"
          style={{ cursor: "pointer" }}
        >
          <img
            src={`https://i.pravatar.cc/40?img=${index + 1}`}
            className="rounded-circle me-3"
            alt="dp"
          />
          <span>{chat}</span>
        </div>
      ))}
    </div>
  );
}

export default Messages;

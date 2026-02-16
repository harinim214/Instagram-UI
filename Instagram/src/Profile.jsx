import React from "react";

function Profile() {
  return (
    <div className="p-4 text-center">
      <img
        src="https://i.pravatar.cc/150"
        className="rounded-circle mb-3"
        width="120"
        height="120"
        alt="profile"
      />

      <h4>hrinixx__</h4>

      <div className="d-flex justify-content-center gap-4 my-3">
        <div><b>12</b><br />Posts</div>
        <div><b>340</b><br />Followers</div>
        <div><b>180</b><br />Following</div>
      </div>

      <button className="btn btn-outline-secondary">Edit Profile</button>
    </div>
  );
}

export default Profile;

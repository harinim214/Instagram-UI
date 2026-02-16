import React, { useState } from "react";

function Create() {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);

  return (
    <div className="p-4">
      <h5 className="mb-4">Create Post</h5>

      <input
        type="file"
        className="form-control mb-3"
        onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}
      />

      {image && (
        <img src={image} className="w-100 rounded mb-3" alt="preview" />
      )}

      <textarea
        className="form-control mb-3"
        placeholder="Write a caption..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      ></textarea>

      <button className="btn btn-primary">Post</button>
    </div>
  );
}

export default Create;

import React from "react";

function Explore() {
  const images = Array.from({ length: 9 }, (_, i) =>
    `https://picsum.photos/300/300?random=${i + 1}`
  );

  return (
    <div className="p-4">
      <h5 className="mb-4">Explore</h5>

      <div className="row">
        {images.map((img, index) => (
          <div className="col-4 mb-3" key={index}>
            <img src={img} className="w-100 rounded" alt="explore" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Explore;

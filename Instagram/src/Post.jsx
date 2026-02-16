import React, { useEffect, useState } from "react";

function Post() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="d-flex flex-column align-items-center">
      {posts.length > 0 ? (
        posts.map((item) => <PostCard key={item.id} item={item} />)
      ) : (
        <div>Loading Posts...</div>
      )}
    </div>
  );
}

function PostCard({ item }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const handleComment = () => {
    if (comment.trim()) {
      setComments([...comments, comment]);
      setComment("");
    }
  };

  return (
    <>
      <div className="card my-4 border-0" style={{ maxWidth: "470px", width: "100%" }}>
        
        {/* Header */}
        <div className="card-header bg-white d-flex align-items-center">
          <img
            className="rounded-circle me-2"
            src={item.user?.profile_pic || "https://via.placeholder.com/40"}
            width="35"
            height="35"
            alt="dp"
          />
          <b>{item.user?.username || "Unknown User"}</b>
        </div>

        {/* Image */}
        <img
          className="card-img-top"
          src={item.image}
          alt="post"
          onDoubleClick={() => setLiked(true)}
          onClick={() => setShowModal(true)}
          style={{ cursor: "pointer" }}
        />

        {/* Body */}
        <div className="card-body">

          {/* Icons */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="fs-5">
              <i
                className={`bi ${liked ? "bi-heart-fill text-danger" : "bi-heart"} me-3`}
                onClick={() => setLiked(!liked)}
                style={{ cursor: "pointer" }}
              ></i>

              <i className="bi bi-chat me-3"></i>
              <i className="bi bi-send"></i>
            </div>

            <i
              className={`bi ${saved ? "bi-bookmark-fill" : "bi-bookmark"}`}
              onClick={() => setSaved(!saved)}
              style={{ cursor: "pointer" }}
            ></i>
          </div>

          {/* Likes */}
          <b>{item.likes + (liked ? 1 : 0)} likes</b>

          {/* Caption */}
          <p className="mt-1">
            <b>{item.user?.username || "Unknown User"}</b> {item.caption}
          </p>

          {/* Comments */}
          <div>
            {comments.map((c, i) => (
              <p key={i}>
                <b>You:</b> {c}
              </p>
            ))}
          </div>

          {/* Comment Input */}
          <div className="d-flex border-top pt-2">
            <input
              type="text"
              className="form-control border-0"
              placeholder="Add a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button
              className="btn btn-link text-primary"
              onClick={handleComment}
            >
              Post
            </button>
          </div>

        </div>
      </div>

      {/* Modal View */}
      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content bg-transparent border-0">
              <div className="modal-body p-0 text-center position-relative">
                <img src={item.image} className="w-100 rounded" alt="modal" />
                <button
                  className="btn btn-light position-absolute top-0 end-0 m-3"
                  onClick={() => setShowModal(false)}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Post;

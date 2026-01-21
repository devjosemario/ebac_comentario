import React, { useState } from "react";

const Comments: React.FC = () => {
  const [comments, setComments] = useState<string[]>([]);
  const [text, setText] = useState("");

  const addComment = () => {
    if (!text.trim()) return;

    setComments((prev) => [...prev, text]);
    setText("");
  };

  return (
    <div>
      <input
        data-testid="comment-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite um comentário"
      />

      <button
        data-testid="comment-button"
        onClick={addComment}
      >
        Adicionar
      </button>

      <ul data-testid="comment-list">
        {comments.map((comment, index) => (
          <li
            key={index}
            data-testid="comment-item"
          >
            {comment}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Comments;

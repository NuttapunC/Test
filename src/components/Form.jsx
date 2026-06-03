import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCreateNow } from "../hooks/useNow";

export default function Form() {
  const [title, setTitle] = useState("");

  const create = useCreateNow();

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    create.mutate({ title });
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <button disabled={title.trim() === ""}>Save chandes</button>
      <Link to="/"></Link>
    </form>
  );
}

import { useState } from "react";
// import { useCreateNow } from "../hooks/useNow";
import { useNavigate } from "react-router";

export default function CreatePage() {
  const [title, setTitle] = useState("");
  const createNow = useCreateNow();
  const navigate = useNavigate();

  const isCreated = title.trim() !== "";

  return (
    <div className="flex flex-col items-center justify-center bg-white shadow-md py-5 rounded-lg px-5">
      <input
        type="text"
        className="border-gray-600 rounded-lg w-full px-3 py-2.5 shadow-md outline-none"
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="flex w-full mt-5 gap-3">
        <button
          className="bg-green-200 w-full py-1.5 rounded-lg "
          disabled={!isCreated}
          onClick={() =>
            createNow.mutate({ title }, { onSuccess: () => navigate("/") })
          }
        >
          Save
        </button>
        <button
          className="bg-gray-200 w-full py-1.5 rounded-lg"
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

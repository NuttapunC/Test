import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://nest-js-basic-api.onrender.com/users/4f8e59b8-30a1-479d-b075-25033eb348b9/notes",
    )
      .then((response) => response.json())
      .then((actualData) => {
        setData(actualData);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  if (loading) return <p>กำลังโหลดข้อมูล...</p>;

  return (
    <div>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

// import { Link } from "react-router";
// import { useDeleteNow, useNow, useUpdateNow } from "../hooks/useNow";

// export default function HomePage() {
//   const { data, isLoading, isError } = useNow();
//   const updateTodo = useUpdateNow();
//   const deleteTodo = useDeleteNow();

//   if (isLoading) return <p>Loading...</p>;
//   if (isError) return <p>Something went wrong</p>;

//   return (
//     <div className="flex flex-col justify-center items-center gap-3">
//       {data.map((d) => (
//         <div
//           className="flex justify-between bg-white p-5 w-3/4 rounded-lg gap-2 shadow
// md"
//           key={d.id}
//         >
//           <div className="flex gap-2">
//             <input
//               type="checkbox"
//               checked={d.completed}
//               onChange={() =>
//                 updateTodo.mutate({ id: d.id, completed: !d.completed })
//               }
//             />
//             <p className={d.completed ? "text-red-500 line-through" : ""}>
//               {d.title}
//             </p>
//           </div>
//           <div className="flex gap-5">
//             <Link to={`/edit/${d.id}`}></Link>
//             <button
//               className="mt-0.5"
//               onClick={() => deleteTodo.mutate(d.id)}
//             ></button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
import List from "../components/List";
export default function HomePage() {
  return (
    <div>
      <List />
    </div>
  );
}

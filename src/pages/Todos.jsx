// // import { useEffect, useState } from "react";
// import useFetch from "../hooks/useFetch";

// function Todos() {
//   // const [todos, setTodos] = useState([]);
//   // useEffect(() => {
//   //   fetch("https://jsonplaceholder.typicode.com/todos")
//   //     .then((res) => res.json())
//   //     .then((result) => setTodos(result));
//   // }, []);

//   const [todos, isPending] = useFetch(
//     "https://jsonplaceholder.typicode.com/todos",
//   );
//   return (
//     <>
//       {isPending ? (
//         <h1>Loading...</h1>
//       ) : (
//         todos.map((todo) => (
//           <div key={todo.id}>
//             <p>{todo.title}</p>
//           </div>
//         ))
//       )}
//     </>
//   );
// }

// export default Todos;

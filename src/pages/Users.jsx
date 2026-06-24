// // import { useEffect, useState } from "react";
// import useFetch from "../hooks/useFetch";

// function Users() {
//   // const [users, setUsers] = useState([]);
//   // useEffect(() => {
//   //   fetch("https://jsonplaceholder.typicode.com/users")
//   //     .then((res) => res.json())
//   //     .then((data) => setUsers(data));
//   // }, []);

//   const [users, isPending] = useFetch(
//     "https://jsonplaceholder.typicode.com/users",
//   );
//   return (
//     <>
//       {isPending ? (
//         <h1>Loading ...</h1>
//       ) : (
//         users.map((user) => (
//           <div key={user.id}>
//             <p>{user.name}</p>
//             <p>{user.email}</p>
//           </div>
//         ))
//       )}
//     </>
//   );
// }

// export default Users;

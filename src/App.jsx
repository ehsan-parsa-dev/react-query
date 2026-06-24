// import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
// import Home from "./pages/Home";
// import ProductsPage from "./pages/ProductsPage";
// import ProductPage from "./pages/ProductPage";
// import Posts from "./pages/Posts";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// import { Route, Routes } from "react-router-dom";
// import ProductsPage from "./pages/ProductsPage";
// import ProductDetails from "./pages/ProductDetails";

// const queryClient = new QueryClient();
// function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <BrowserRouter>
//         <nav className="bg-stone-700 text-white text-2xl min-w-7xl w-full pl-20 mb-10 mx-auto h-20 leading-20">
//           <ul className="flex items-center gap-x-8">
//             <li>
//               <Link to="/" className="">
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link to="/products" className="">
//                 Products
//               </Link>
//             </li>
//           </ul>
//         </nav>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/products" element={<ProductsPage />} />
//           <Route path="/posts" element={<Posts />} />
//           <Route path="/products/:id" element={<ProductPage />} />
//         </Routes>
//       </BrowserRouter>
//       <ReactQueryDevtools initialIsOpen={false} />
//     </QueryClientProvider>
//   );
// }

// export default App;

//////////////////

// import { BrowserRouter, Route, Routes } from "react-router-dom";
// // import useFetch from "./hooks/useFetch";
// import Home from "./pages/Home";
// import Posts from "./pages/Posts";
// import Todos from "./pages/Todos";
// import Users from "./pages/Users";
// // function App() {
// //   const users = useFetch("https://jsonplaceholder.typicode.com/users");
// //   return (
// //     <>
// //       {users &&
// //         users.map((user) => (
// //           <div key={user.id}>
// //             <h2>{user.name}</h2>
// //             <p>{user.address.city}</p>
// //           </div>
// //         ))}
// //     </>
// //   );
// // }

// // export default App;

// /////////////////////

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/posts" element={<Posts />} />
//           <Route path="/todos" element={<Todos />} />
//           <Route path="/users" element={<Users />} />
//         </Routes>
//       </BrowserRouter>
//     </>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import EditProduct from "./pages/EditProduct";

function App() {
  return (
    <Routes>
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/products/:id/edit" element={<EditProduct />} />
    </Routes>
  );
}

export default App;

// // import { useEffect, useState } from "react";
// import useFetch from "../hooks/useFetch";

// function Posts() {
//   // const [posts, setPosts] = useState(null);
//   // useEffect(() => {
//   //   fetch("https://jsonplaceholder.typicode.com/posts")
//   //     .then((res) => res.json())
//   //     .then((demo) => setPosts(demo));
//   // }, []);
//   const [posts, isPending] = useFetch(
//     "https://jsonplaceholder.typicode.com/posts",
//   );
//   return (
//     <>
//       {isPending ? (
//         <h1>Loading ...</h1>
//       ) : (
//         posts.map((post) => (
//           <div key={post.id}>
//             <h3>{post.id}</h3>
//             <p>{post.title}</p>
//           </div>
//         ))
//       )}
//     </>
//   );
// }

// export default Posts;

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// این تابع فقط وظیفه گرفتن داده را دارد
const fetchPosts = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );
  return response.data;
};

function Posts() {
  // استفاده از هوک useQuery
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"], // اسم کش ما
    queryFn: fetchPosts, // دستوری که دیتا را می‌گیرد
    staleTime: 5000, // داده تا ۵ ثانیه تازه است
    gcTime: 10000,
  });

  if (isLoading) return <div>در حال بارگذاری پست‌ها...</div>;
  if (error) return <div>خطا: {error.message}</div>;

  return (
    <div>
      <h1>لیست پست‌ها</h1>
      <ul>
        {data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
export default Posts;

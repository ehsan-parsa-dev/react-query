// import axios from "axios";
// import { useQuery } from "@tanstack/react-query";
// // import { useEffect, useState } from "react";
// async function addProduct() {
//   const res = await axios.get("http://localhost:3000/products");
//   return res.data;
// }
// const ProductsPage = () => {
// const [data, setData] = useState(null);
// const [isLoading, setIsLoading] = useState(true);
// useEffect(() => {
// async function addFetch() {
// const res = await fetch("http://localhost:3000/products");
// const data = await res.json();
// setData(data);
////////////////////////
// await new Promise((resolve) => setTimeout(resolve, 2000));
// const res = await axios.get("http://localhost:3000/products");
// setData(res.data);
// setIsLoading(false);
// }

// import { useQuery } from "@tanstack/react-query";
// import { fetchProducts } from "../api/products";
// import ProductItem from "../components/ProductItem";
// import { getErrorMessage } from "../utils/getErrorMessage";
// import { useState } from "react";
// import ProductDetails from "./ProductDetails";

//   const { data, isLoading } = useQuery({
//     queryKey: ["product"],
//     queryFn: addProduct,
//   });

//   if (isLoading) {
//     return <h1>Loading ...</h1>;
//   }
//   // fetch("http://localhost:3000/products")
//   //   .then((res) => res.json())
//   //   .then((result) => setData(result));
//   // addFetch();
//   // }, []);

//   return (
//     <>
//       <div className="max-w-4xl mx-auto p-5 font-sans">
//         <h1 className="text-center text-3xl font-bold mb-8">🛒 لیست محصولات</h1>
//         <div className="flex flex-col gap-3">
//           {data.map((product) => (
//             <div
//               key={product.id}
//               className="border border-gray-300 p-4 rounded-lg bg-gray-50 shadow-sm hover:shadow-md transition-shadow"
//             >
//               <h3 className="text-xl font-semibold text-gray-800 mb-2">
//                 {product.name}
//               </h3>
//               <p className="text-gray-600 text-base">
//                 قیمت: {product.price.toLocaleString()} تومان
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default ProductsPage;

// function ProductsPage() {
//   // const [selectId, setSelectId] = useState(null);
//   const {
//     data: products,
//     isLoading,
//     isError,
//     error,
//   } = useQuery({
//     queryKey: ["product"],
//     queryFn: fetchProducts,
//   });
//   if (isLoading)
//     return (
//       <div className="text-center text-blue-600 mt-10">در حال بارگذاری...</div>
//     );
//   if (isError) {
//     return (
//       <div className="text-center text-red-500 mt-10">
//         {getErrorMessage(error)}
//       </div>
//     );
//   }
//   return (
//     <div className="max-w-xl mx-auto mt-10 p-5">
//       <h1 className="text-2xl font-bold mb-5 text-gray-800 text-center">
//         لیست محصولات
//       </h1>

//       <ul className="space-y-4">
//         {products.map((product) => (
//           <ProductItem
//             key={product.id}
//             product={product}
//             // onSelect={() => setSelectId(product.id)}
//           />
//         ))}
//       </ul>
//       {/* {selectId && <ProductDetails id={selectId} />} */}
//     </div>
//   );
// }

// export default ProductsPage;

//////////////////////// pages/ProductsPage.jsx
// pages/ProductsPage.jsx

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/products";
import ProductItem from "../components/ProductItem";
import toast from "react-hot-toast";
function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products", page],
    queryFn: () => fetchProducts(page),
  });

  if (isLoading)
    return (
      <div className="text-center mt-10 text-blue-600">در حال بارگذاری...</div>
    );

  if (isError) {
    toast.error("❌ خطا در دریافت لیست محصولات");
    return (
      <div className="text-center mt-10 text-red-500">{error.message}</div>
    );
  }

  const products = data.data;
  const total = data.total;
  const totalPages = Math.ceil(total / 2);

  return (
    <div className="max-w-xl mx-auto mt-10 p-5">
      <h1 className="text-2xl font-bold mb-5 text-center text-gray-800">
        لیست محصولات
      </h1>

      <ul className="space-y-4">
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </ul>

      <div className="flex items-center justify-between mt-6">
        <button
          disabled={page === 1}
          onClick={() => setSearchParams({ page: page - 1 })}
          className={`px-4 py-2 rounded ${
            page === 1
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          قبلی
        </button>

        <span className="text-gray-700">
          صفحه {page} از {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setSearchParams({ page: page + 1 })}
          className={`px-4 py-2 rounded ${
            page === totalPages
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          بعدی
        </button>
      </div>
    </div>
  );
}

export default ProductsPage;

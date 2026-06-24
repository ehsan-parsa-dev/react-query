import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../api/products";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });

  if (isLoading) return <p className="text-center mt-5">در حال بارگذاری...</p>;
  if (isError) return <p className="text-center mt-5 text-red-500">خطا!</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-5 border rounded-lg shadow bg-gray-50">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        بازگشت
      </button>

      <h2 className="text-xl font-bold">{data.name}</h2>
      <p className="mt-2 text-gray-700">قیمت: {data.price} $</p>
    </div>
  );
}

export default ProductDetails;

// function ProductItem({ product, onSelect }) {
//   return (
//     <li
//       onClick={onSelect}
//       className="p-4 border rounded-lg shadow bg-white flex justify-between items-center"
//     >
//       <div>
//         <h2 className="font-semibold text-lg">{product.name}</h2>
//         <p className="text-gray-600">{product.price} $</p>
//       </div>

//       <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
//         #{product.id}
//       </span>
//     </li>
//   );
// }

// export default ProductItem;
// components/ProductItem.jsx

// components/ProductItem.jsx

// components/ProductItem.jsx
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../api/products";
import toast from "react-hot-toast";

function ProductItem({ product }) {
  const queryClient = useQueryClient();

  const { mutate: removeProduct, isPending } = useMutation({
    mutationFn: () => deleteProduct(product.id),

    // 🔥 Optimistic Update
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["products"] });

      const previousData = queryClient.getQueryData(["products"]);

      queryClient.setQueryData(["products"], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: old.data.filter((p) => p.id !== product.id),
        };
      });

      return { previousData };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(["products"], context.previousData);
      toast.error("❌ حذف محصول با خطا مواجه شد");
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("🗑️ محصول با موفقیت حذف شد");
    },
  });

  return (
    <li className="p-4 border rounded-lg shadow bg-white flex justify-between items-center gap-4">
      <Link
        to={`/products/${product.id}`}
        className="flex-1 flex justify-between items-center"
      >
        <div>
          <h2 className="font-semibold text-lg">{product.name}</h2>
          <p className="text-gray-600">{product.price} $</p>
        </div>

        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          #{product.id}
        </span>
      </Link>

      <Link
        to={`/products/${product.id}/edit`}
        className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
      >
        ویرایش
      </Link>

      <button
        onClick={() => removeProduct()}
        disabled={isPending}
        className={`px-3 py-1 rounded text-sm transition ${
          isPending
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-red-600 text-white hover:bg-red-700"
        }`}
      >
        {isPending ? "در حال حذف..." : "حذف"}
      </button>
    </li>
  );
}

export default ProductItem;

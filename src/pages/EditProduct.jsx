import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProductById, updateProduct } from "../api/products";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });

  const { mutate: saveProduct, isPending } = useMutation({
    mutationFn: (updatedData) => updateProduct(id, updatedData),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("✔️ تغییرات با موفقیت ذخیره شد");
      navigate("/products");
    },

    onError: () => {
      toast.error("❌ خطا در ذخیره تغییرات");
    },
  });

  const [form, setForm] = useState({ name: "", price: "" });

  useEffect(() => {
    if (data) {
      setForm({ name: data.name, price: data.price });
    }
  }, [data]);

  if (isLoading) return <p className="text-center mt-5">در حال بارگذاری...</p>;
  if (isError)
    return (
      <p className="text-center mt-5 text-red-500">خطا در دریافت اطلاعات</p>
    );

  const handleSubmit = (e) => {
    e.preventDefault();
    saveProduct(form);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-5 border rounded-lg shadow bg-gray-50">
      <h2 className="text-xl font-bold mb-4">ویرایش محصول</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full p-2 border rounded"
          placeholder="نام محصول"
        />

        <input
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full p-2 border rounded"
          placeholder="قیمت"
        />

        <button
          disabled={isPending}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {isPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </button>
      </form>
    </div>
  );
}

export default EditProduct;

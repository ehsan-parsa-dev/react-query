import axios from "axios";

export async function fetchProducts(page) {
  const res = await axios.get(
    `http://localhost:3000/products?_page=${page}&_limit=2`,
  );

  return {
    data: res.data,
    total: Number(res.headers["x-total-count"]),
  };
}

export async function fetchProductById(id) {
  const res = await axios.get(`http://localhost:3000/products/${id}`);
  return res.data;
}

export async function deleteProduct(id) {
  return axios.delete(`http://localhost:3000/products/${id}`);
}

export async function updateProduct(id, updatedData) {
  const res = await axios.put(
    `http://localhost:3000/products/${id}`,
    updatedData,
  );
  return res.data;
}

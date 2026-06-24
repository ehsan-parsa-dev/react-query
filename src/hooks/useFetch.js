import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [isPending, setIsPending] = useState(true);
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw Error("دیتایی پیدا نشد");
        }
        const result = await res.json();
        setData(result);
        setIsPending(false);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, [url]);
  return [data, isPending];
}

export default useFetch;

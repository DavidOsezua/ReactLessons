import { useEffect, useState } from "react";

const WithoutTanstack = () => {
  const [id, setId] = useState(1);
  const [isLoading, setIsLoading] = useState();
  const [data, setData] = useState();
  const [error, setError] = useState();

  useEffect(() => {
    handleFetch();
  }, [id]);

  const handleFetch = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const resposne = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`
      );

      if (!resposne)
        throw new Error(`Error fetching data ${resposne.statusText}`);

      const result = await resposne.json();
      setData(result);
    } catch (e: any) {
      setError(e.message);
      console.log(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) <div>Loading...</div>;

  if (error) <div>An error occured {error}</div>;

  return (
    <div>
      <div>{JSON.stringify(data)}</div>
      <button
        onClick={() => {
          setId((prev) => prev + 1);
        }}
      >
        next
      </button>
    </div>
  );
};

export default WithoutTanstack;

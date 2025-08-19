import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const WithTanstack = () => {
  const [currentId, setCurrentId] = useState(1);
  const fetchTodos = async (id: number) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`
    );

    if (!response.ok) throw new Error("There was an error");
    return response.json();
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["todo", currentId],
    queryFn: () => fetchTodos(currentId),
    // refetchInterval: 5000,
    staleTime: 5000,
  });

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentId((prev) => (prev < 200 ? prev + 1 : 1));
  //   }, 5000);

  //   return () => clearInterval(interval);
  // }, []);

  if (isLoading) <div>Loading...</div>;
  if (error) <div>{error.message}</div>;
  return (
    <div>
      <h1 className="font-bold text-3xl">Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default WithTanstack;

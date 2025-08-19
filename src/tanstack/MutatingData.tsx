import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";

const postTodo = async (newTodo) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) throw new Error("Network issues try again");

  return response.json();
};

const getTodo = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
  if (!response.ok) throw new Error("Network issues");

  return response.json();
};

const MutatingData = () => {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");

  const { data: todoData, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodo,
  });

  const { mutate, status, error } = useMutation({
    mutationFn: postTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "") return;

    mutate({ title, completed: false });
    setTitle("");
  };

  console.log(todoData);

  if (isLoading) return <div>loading....</div>;

  return (
    <div className="flex flex-col items-center gap-4 justify-center py-10">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border-1 border-gray-400  px-2 py-1"
          placeholder="add todoData.."
        />
        <button className="bg-black text-white px-2 py-1 cursor-pointer">
          Add todo
        </button>
      </form>

      <div className="space-y-4">
        {todoData.slice(0, 11).map((todo) => (
          <p key={todo.id}>{todo.title}</p>
        ))}
      </div>
    </div>
  );
};

export default MutatingData;

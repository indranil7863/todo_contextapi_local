import { useState } from "react";
import useTodo from "../context/TodoContext";

const Input = () => {
  const [todo, setTodo] = useState("");
  const { createTodo } = useTodo();
  function clikcHandler() {
    if (todo.trim().length) {
      createTodo({ todo, toggle: false });
      setTodo("");
    }
  }
  return (
    <>
      <input
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        type="text"
        className="outline-none py-2 text-xl px-3"
        placeholder="Write Todo..."
      />
      <button
        onClick={clikcHandler}
        className="rounded-tr-[8px] rounded-br-[8px] text-xl bg-green-500 px-3"
      >
        Add
      </button>
    </>
  );
};

export default Input;

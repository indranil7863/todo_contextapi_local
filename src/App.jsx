import { useState } from "react";
import Input from "./components/Input";
import TodoList from "./components/TodoList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="max-w-screen min-h-screen bg-gray-500">
      <section className="w-[80%] mx-auto flex flex-col gap-5">
        <h1 className="w-full text-center mt-4 text-3xl rounded-[10px] overflow-hidden py-2 bg-green-400">
          Manage Your Todos
        </h1>
        <div className=" bg-red-400 grid sm:grid-cols-[80%_auto] grid-cols-[70%_auto] rounded-[10px]">
          {/* add input here */}
          <Input />
        </div>
        <div className="flex flex-col gap-2">
          {/* add todo lists */}
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
          <TodoList todo="hi there u doingjoiw oiower?" />
        </div>
      </section>
    </div>
  );
}

export default App;

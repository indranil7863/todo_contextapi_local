import { useEffect, useState } from "react";
import Input from "./components/Input";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./context/TodoContext";

function App() {
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : [];
  });
  const createTodo = (todo) => {
    setTodos((prev) => [{ ...todo, id: Date.now() }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    const newTodo = todos.map((ToDo) => {
      return ToDo.id === id ? { ...ToDo, todo } : ToDo;
    });
    setTodos(newTodo);
  };

  const toggleTodo = (id, toggle) => {
    setTodos((prev) =>
      prev.map((TODO) => {
        return TODO.id === id ? { ...TODO, toggle } : TODO;
      }),
    );
  };

  const deleteTodo = (id) => {
    const resultTodo = todos.filter((TODO) => {
      return TODO.id !== id;
    });
    setTodos(resultTodo);
  };

  // useEffect(() => {
  //   const Todos = localStorage.getItem("todos");
  //   if (Todos === null) return;
  //   console.log(Todos);
  //   setTodos(JSON.parse(Todos));
  // }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  // console.log(todos);
  return (
    <TodoProvider
      value={{ todos, createTodo, updateTodo, deleteTodo, toggleTodo }}
    >
      <div className="max-w-screen min-h-screen bg-gray-500">
        <section className="sm:w-[60%] w-[80%] mx-auto flex flex-col gap-5">
          <h1 className="w-full text-center mt-4 text-3xl rounded-[10px] overflow-hidden py-2 text-white ">
            Manage Your Todos
          </h1>
          <div className=" grid bg-gray-300 sm:grid-cols-[85%_auto] grid-cols-[70%_auto] rounded-[10px]">
            {/* add input here */}
            <Input />
          </div>
          <div className="flex flex-col gap-2">
            {/* add todo lists */}

            {todos.map((TODO) => {
              return (
                <TodoList
                  todo={TODO.todo}
                  key={TODO.id}
                  id={TODO.id}
                  dataToggle={TODO.toggle}
                />
              );
            })}
          </div>
        </section>
      </div>
    </TodoProvider>
  );
}

export default App;

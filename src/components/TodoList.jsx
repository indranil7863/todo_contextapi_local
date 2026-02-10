import { useState } from "react";
import useTodo from "../context/TodoContext";

const TodoList = ({ todo, dataToggle, id }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [updateValue, setUpdateValue] = useState(todo);
  const { toggleTodo, deleteTodo, updateTodo } = useTodo();

  function checkHandler(e) {
    toggleTodo(id, !dataToggle);
  }

  function deleteHandler() {
    deleteTodo(id);
  }

  function updateHandler() {
    if (!dataToggle) {
      if (!isEdit) {
        setIsEdit((prev) => !prev);
      } else {
        updateTodo(id, updateValue);
        setIsEdit((prev) => !prev);
      }
    }
  }

  return (
    <>
      <div
        key={id}
        className="w-full bg-pink-200 grid rounded-[5px] grid-cols-[auto_1fr_auto] grid-flow-col items-center "
      >
        <input
          type="checkbox"
          checked={dataToggle}
          onChange={checkHandler}
          className=" w-5 mx-2"
          name=""
          id=""
        />
        {dataToggle ? (
          <div className="w-full line-through">{updateValue}</div>
        ) : (
          <textarea
            name=""
            id=""
            value={updateValue}
            readOnly={!isEdit}
            onChange={(e) => {
              setUpdateValue(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            className="w-full resize-none pt-3 outline-none overflow-hidden "
          ></textarea>
        )}

        <div className="inline-flex justify-around sm:w-27 w-20">
          <button onClick={updateHandler} className="bg-white px-1 rounded-sm">
            {isEdit && !dataToggle ? "📝" : "💾"}
          </button>
          <button
            onClick={deleteHandler}
            className="text-red-600 text-xl font-bold bg-white px-2 text-center rounded-sm"
          >
            ❌
          </button>
        </div>
      </div>
    </>
  );
};

export default TodoList;

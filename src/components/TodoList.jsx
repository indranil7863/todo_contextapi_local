import React, { useState } from "react";

const TodoList = ({ todo }) => {
  console.log(todo);
  const [isEdit, setIsEdit] = useState(false);
  const [updateValue, setUpdateValue] = useState(todo);
  const [checked, setChecked] = useState(false);
  return (
    <>
      <div className="w-full bg-green-400 grid rounded-[5px] grid-cols-[auto_1fr_auto] grid-flow-col items-center ">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked((prev) => !prev)}
          className=" w-5 mx-2"
          name=""
          id=""
        />
        {checked ? (
          <div className="w-full line-through">{updateValue}</div>
        ) : (
          <textarea
            name=""
            id=""
            value={updateValue}
            readOnly={true}
            onChange={(e) => {
              setUpdateValue(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            className="w-full resize-none pt-3 outline-none overflow-hidden "
          ></textarea>
        )}

        <div className="inline-flex justify-around sm:w-27 w-20">
          <button className="bg-white px-1 rounded-[4px]">
            {isEdit ? "📝" : "💾"}
          </button>
          <button className="text-red-600 text-xl font-bold bg-white px-2 text-center rounded-[4px]">
            ❌
          </button>
        </div>
      </div>
    </>
  );
};

export default TodoList;

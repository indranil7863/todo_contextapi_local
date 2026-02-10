const Input = () => {
  return (
    <>
      <input
        type="text"
        className="outline-none py-2 text-xl px-3"
        placeholder="Write Todo..."
      />
      <button className="rounded-tr-[8px] rounded-br-[8px] text-xl bg-green-500 px-3">
        Add
      </button>
    </>
  );
};

export default Input;

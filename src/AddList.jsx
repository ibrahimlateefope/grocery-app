export const AddList = ({ addList, handleAdd, newItem }) => {
  return (
    <form onSubmit={addList} className="flex w-auto gap-1.5 m-2">
      <input
        type="text"
        name="item"
        onChange={handleAdd}
        value={newItem}
        className="grow border-2 border-blue-600 p-4 text-2xl rounded-md"
        placeholder="Add Item"
        required
        autofocus
      />
      <button
        type="submit"
        className="p-4 px-6 border-4 text-2xl text-blue-600 rounded-md"
      >
        +
      </button>
    </form>
  );
};

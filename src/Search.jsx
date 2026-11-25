export const Search = ({ search, handleSearch }) => {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex w-auto m-2">
      <input
        type="text"
        name="item"
        onChange={handleSearch}
        value={search}
        className="grow border-2 border-blue-600 p-4 text-2xl rounded-md"
        placeholder="Search"
      />
    </form>
  );
};

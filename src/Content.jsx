import { ItemsList } from "./ItemsList";
import { AddList } from "./AddList";
import { Search } from "./Search";
export const Content = ({
  list,
  handleChecked,
  deleteList,
  addList,
  handleAdd,
  newItem,
  search,
  handleSearch,
}) => {
  return (
    <div className="grow">
      <AddList addList={addList} handleAdd={handleAdd} newItem={newItem} />
      <Search search={search} handleSearch={handleSearch} />
      {list.length ? (
        <ItemsList
          list={list}
          handleChecked={handleChecked}
          deleteList={deleteList}
        />
      ) : (
        <p className="mt-4 text-2xl font-bold text-center">
          {search ? "No matching items found." : "Your list is empty"}
        </p>
      )}
    </div>
  );
};

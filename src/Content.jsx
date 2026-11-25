import { ItemsList } from "./ItemsList";
import { AddList } from "./AddList";
export const Content = ({
  list,
  handleChecked,
  deleteList,
  addList,
  handleAdd,
  newItem,
}) => {
  return (
    <main className="grow">
      <AddList addList={addList} handleAdd={handleAdd} newItem={newItem} />
      {list.length ? (
        <ItemsList
          list={list}
          handleChecked={handleChecked}
          deleteList={deleteList}
        />
      ) : (
        <p className="mt-4 text-2xl font-bold text-center">
          Your list is empty.
        </p>
      )}
    </main>
  );
};

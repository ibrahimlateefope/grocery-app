import { ItemsList } from "./ItemsList";
export const Content = ({ list, handleChecked, deleteList}) => {
  return (
    <main className="grow">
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

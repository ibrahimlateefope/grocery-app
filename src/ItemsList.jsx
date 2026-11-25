import { FaTrashAlt } from "react-icons/fa";
export const ItemsList = ({ list, handleChecked, deleteList }) => {
  return (
    <ul>
      {list.map(({ id, checked, item }) => {
        return (
          <li
            key={id}
            className="flex justify-between gap-1.5 items-center p-2 m-2.5 bg-gray-300"
          >
            <input
              id={id}
              type="checkbox"
              checked={checked}
              onChange={() => handleChecked(id)}
              className="size-20 shrink-0"
            />
            <label
              htmlFor={id}
              className={`font-semibold text-md ${checked ? "line-through text-gray-500" : ""}`}
            >
              {item}
            </label>
            <FaTrashAlt
              onClick={() => deleteList(id)}
              className="size-20 shrink-0 text-blue-600"
              arial-label={`Delete {item}`}
            >
              Delete
            </FaTrashAlt>
          </li>
        );
      })}
    </ul>
  );
};

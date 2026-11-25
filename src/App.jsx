import React, { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Content } from "./Content";
function App() {
  const [items, setItems] = useState(() =>
    JSON.parse(localStorage.getItem("shoppingList") || []),
  );
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");
  const setAndSaveItems = (itemToSave) => {
    setItems(itemToSave);
    localStorage.setItem("shoppingList", JSON.stringify(itemToSave));
  };
  const handleAdd = (e) => {
    setNewItem(e.target.value);
  };
  const handleSearch = (e) => {
    setSearch(e.target.value);
  };
  const addList = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const id = crypto.randomUUID();
    const newItemObj = { id, checked: false, item: newItem };
    const listItem = [...items, newItemObj];
    setAndSaveItems(listItem);
    setNewItem("");
  };
  const handleChecked = (id) => {
    const listItem = items.map((l) =>
      l.id === id ? { ...l, checked: !l.checked } : l,
    );
    setItems(listItem);
    localStorage.setItem("shoppingList", JSON.stringify(listItem));
  };
  const deleteList = (id) => {
    const listItem = items.filter((l) => l.id !== id);
    setItems(listItem);
    localStorage.setItem("shoppingList", JSON.stringify(listItem));
  };
  return (
    <div className="w-full md:w-1/2 max-w-xl mx-auto flex flex-col min-h-dvh">
      <Header headerText="Grocery List" />
      <Content
        list={items.filter(({ item }) =>
          item.trim().toLowerCase().includes(search.trim().toLowerCase()),
        )}
        handleChecked={handleChecked}
        deleteList={deleteList}
        addList={addList}
        handleAdd={handleAdd}
        newItem={newItem}
        search={search}
        handleSearch={handleSearch}
      />
      <Footer items={items} />
    </div>
  );
}

export default App;

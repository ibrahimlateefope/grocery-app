import React, { useState, useEffect } from "react";
import { apiRequest } from "./apiRequest.js";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Content } from "./Content";
function App() {
  const APP_URL = "http://localhost:3500/items";
  const [items, setItems] = useState(() => []);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  useEffect(() => {
    setIsLoading(true);
    setErrorMessage(null);
    const fetchItems = async () => {
      try {
        const response = await fetch(APP_URL);
        if (!response.ok) throw new Error(`Error : status ${response.status}`);
        const data = await response.json();
        setItems(data);
      } catch (err) {
        setErrorMessage(err.message);
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };
    const timeKey = setTimeout(() => {
      fetchItems();
    }, 1000);
    // clearTimeout(timeKey);
  }, []);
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
  const addList = async (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const id = crypto.randomUUID();
    const newItemObj = { id, checked: false, item: newItem };
    const postOptions = {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newItemObj),
    };
    const result = await apiRequest(APP_URL, postOptions);
    if (result) {
      setErrorMessage(result);
      return;
    }
    const listItem = [...items, newItemObj];
    setAndSaveItems(listItem);
    setNewItem("");
  };
  const handleChecked = async (id) => {
    const listItem = items.map((l) =>
      l.id === id ? { ...l, checked: !l.checked } : l,
    );
    const patchItem = items.find((i) => i.id === id);
    if (!patchItem) return;
    const url = `${APP_URL}/${id}`;
    const patchOptions = {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ checked: !patchItem.checked }),
    };
    const result = await apiRequest(url, patchOptions);
    if (result) {
      setErrorMessage(result);
      return;
    }
    setItems(listItem);
    localStorage.setItem("shoppingList", JSON.stringify(listItem));
  };
  const deleteList = async(id) => {
    const listItem = items.filter((l) => l.id !== id);
    const deleteItem = items.find((i) => i.id === id);
    if (!deleteItem) return;
    const url = `${APP_URL}/${id}`;
    const deleteOption = {
      method: "DELETE"
    };
    const result = await apiRequest(url, deleteOption);
    if (result) {
      setErrorMessage(result);
      return;
    }
    setItems(listItem);
    localStorage.setItem("shoppingList", JSON.stringify(listItem));
  };
  return (
    <div className="w-full md:w-1/2 max-w-xl mx-auto flex flex-col min-h-dvh">
      <Header headerText="Grocery List" />
      {isLoading && (
        <p className="mt-4 text-2xl font-bold text-center">Loading...</p>
      )}
      {errorMessage && (
        <p className="mt-4 text-2xl font-bold text-center text-red-500">
          {errorMessage}
        </p>
      )}
      <main className="grow">
        {!isLoading && !errorMessage && (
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
        )}
      </main>
      <Footer items={items} />
    </div>
  );
}

export default App;

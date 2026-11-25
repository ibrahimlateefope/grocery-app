import React, { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Content } from "./Content";
function App() {
  const [items, setItems] = useState([
    {
      id: 1,
      checked: true,
      item: "One half pound bag of Cocoa Covered Almonds Unsalted",
    },
    {
      id: 2,
      checked: false,
      item: "Item 2",
    },
    {
      id: 3,
      checked: false,
      item: "Item 3",
    },
  ]);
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
        list={items}
        handleChecked={handleChecked}
        deleteList={deleteList}
      />
      <Footer />
    </div>
  );
}

export default App;

import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("");
  const [price, setPrice] = useState("");
  const [todos, setTodos] = useState([]);
  const [total, setTotal] = useState(0);

  const addTodo = () => {
    if (!input || !price) {
      alert("Please enter both item and price");
      return;
    }

    const newTodo = { id: Date.now(), item: input, price: Number(price) };
    setTodos([...todos, newTodo]);
    setTotal(total + Number(price));

    setInput("");
    setPrice("");
  };

  const deleteTodo = (id, itemPrice) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    setTotal(total - itemPrice);
  };

  return (
    <div className="container">
      <h1>💰 Expense Manager</h1>

      <div className="inputs">
        <input
          type="text"
          placeholder="Enter item"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        
        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <button onClick={addTodo}>Add Expense</button>

      <h2>Total: ₹ {total}</h2>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>
              {todo.item} - ₹{todo.price}
            </span>
            <button className="delete" onClick={() => deleteTodo(todo.id, todo.price)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;

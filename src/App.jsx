import React, { useReducer, useState } from "react";
import "./App.css";

// Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload.trim();
      if (!item) return state;

      const existing = state.find((i) => i.name === item);

      if (existing) {
        return state.map((i) =>
          i.name === item ? { ...i, qty: i.qty + 1 } : i
        );
      }

      return [...state, { name: item, qty: 1 }];
    }

    case "INCREMENT":
      return state.map((i) =>
        i.name === action.payload ? { ...i, qty: i.qty + 1 } : i
      );

    case "DECREMENT":
      return state
        .map((i) =>
          i.name === action.payload ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0);

    case "EMPTY_CART":
      return [];

    default:
      return state;
  }
};

function App() {
  const [cart, dispatch] = useReducer(reducer, []);
  const [item, setItem] = useState("");

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="container">
      <h1>Web Tech Lab - Exp 10</h1>

      {/* Cart Info */}
      <div className="cart-info">
        <span>
          Total Items in Cart: <b>{totalItems}</b>
        </span>
        <button onClick={() => dispatch({ type: "EMPTY_CART" })}>
          Empty Cart
        </button>
      </div>

      {/* Input */}
      <div className="input-box">
        <input
          type="text"
          placeholder="Enter item name..."
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <button
          onClick={() => {
            dispatch({ type: "ADD_ITEM", payload: item });
            setItem("");
          }}
        >
          Add Item
        </button>
      </div>

      {/* List */}
      <div className="list">
        {cart.map((i, index) => (
          <div key={index} className="list-item">
            <span>
              {i.name} ({i.qty})
            </span>

            <div className="controls">
              <button
                onClick={() =>
                  dispatch({ type: "DECREMENT", payload: i.name })
                }
              >
                -
              </button>

              <button
                onClick={() =>
                  dispatch({ type: "INCREMENT", payload: i.name })
                }
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
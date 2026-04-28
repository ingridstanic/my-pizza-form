"use client";
import { ChangeEvent, useState } from "react";
import { Order } from "../models/Order";
import { Topping } from "../models/Topping";

export const PizzaForm = () => {
  const toppings: Topping[] = [
    new Topping("Prosciutto", false),
    new Topping("Salami", false),
    new Topping("Mozzarella", false),
    new Topping("Tomato", false),
    new Topping("Basil", false),
    new Topping("Mushrooms", false),
    new Topping("Olives", false),
    new Topping("Onion", false),
  ];

  const [order, setOrder] = useState<Order>(new Order("", "", toppings, false));

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    if (e.target.type === "text" || e.target.type === "select-one") {
      setOrder({ ...order, [e.target.id]: e.target.value });
    }
    if (e.target.type === "checkbox") {
      setOrder({ ...order, [e.target.id]: e.target.checked });
    }
  };

  const handleToppings = (e: ChangeEvent<HTMLInputElement>) => {
    setOrder({
      ...order,
      toppings: order.toppings.map((t) =>
        t.name === e.target.id ? { ...t, selected: e.target.checked } : t,
      ),
    });
  };

  return (
    <>
      <form
        className="flex flex-col gap-5 border-3 border-red-500 rounded-md p-5 shadow-lg"
        onSubmit={(e) => {
          e.preventDefault();
          console.log(order);
        }}
      >
        <label htmlFor="customerName">
          Customer:
          <input
            className="border-2 border-red-500 rounded"
            type="text"
            id="customerName"
            onChange={handleChange}
          />
        </label>

        <select
          className="border-2 border-red-500 rounded"
          name="size"
          id="size"
          onChange={handleChange}
        >
          <option value="">Choose size:</option>
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>

        <fieldset className="border rounded border-red-500 p-2">
          <legend>Toppings:</legend>
          {order.toppings.map((t) => (
            <label key={t.name} htmlFor="toppings">
              {" "}
              <input
                type="checkbox"
                id={t.name}
                checked={t.selected}
                onChange={handleToppings}
              />
              {t.name}
            </label>
          ))}
        </fieldset>

        <label htmlFor="extraCheese">
          Extra cheese:{" "}
          <input
            type="checkbox"
            id="extraCheese"
            checked={order.extraCheese}
            onChange={handleChange}
          />
        </label>

        <button className="border-2 border-yellow-400 shadow-lg rounded">
          Place order
        </button>
      </form>
    </>
  );
};

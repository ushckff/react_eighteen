import React, { useState } from "react";
import { useId } from "react";
import "./Selector.css";

const Selector = () => {
  const selectId = useId();
  const [color, setColor] = useState("");
  function handleChange(e) {
    setColor(e.target.value);
  }

  return (
    <div className="container">
      <div className="selector">
        <label htmlFor={selectId}>Выберите цвет:</label>
        <select id={selectId} onChange={handleChange}>
          <option value="" key="">
            Не выбрано
          </option>
          <option value="blue" key="">
            Синий
          </option>
          <option value="red" key="">
            Красный
          </option>
          <option value="green" key="">
            Зеленый
          </option>
        </select>
      </div>
      <span>Ваш выбранный цвет - {color}</span>
    </div>
  );
};

export default Selector;

import React, { useState } from 'react';

const TodoForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите новую задачу..."
        className="todo-input"
      />
      <button 
        type="submit" 
        className="add-btn"
        disabled={!inputValue.trim()}
      >
        Добавить
      </button>
    </form>
  );
};

export default TodoForm;
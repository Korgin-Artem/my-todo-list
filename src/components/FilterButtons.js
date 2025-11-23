import React from 'react';

const FilterButtons = ({ filter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Выполненные' }
  ];

  return (
    <div className="filter-buttons">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`filter-btn ${filter === key ? 'active' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
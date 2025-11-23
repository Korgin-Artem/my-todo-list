import React from 'react';

const Counter = ({ count }) => {
  return (
    <div className="counter">
      Осталось задач: <span className="count">{count}</span>
    </div>
  );
};

export default Counter;
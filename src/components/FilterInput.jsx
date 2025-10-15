import React from "react";

const FilterInput = ({ filter, onFilterChnage }) => {
  return (
    <div className="filter">
      <input
        type="text"
        value={filter}
        placeholder="Filter coins by name or symbol"
        onChange={(e) => onFilterChnage(e.target.value)}
      />
    </div>
  );
};

export default FilterInput;

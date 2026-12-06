import React from 'react';

export default function SearchFilterBar({ search, onSearchChange, placeholder = 'Search...', children }) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
      />
      {children}
    </div>
  );
}
import React from "react";

const Search = ({ searchText, setSearchText }) => {
  return (
    <div className="search">
      <div>
        <img src="search.svg" alt="search" />
        <input
          type="text"
          placeholder="What do you want to watch today?"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;

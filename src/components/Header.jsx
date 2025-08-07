import React from "react";

function Header({ currentDate, onPrevious, onNext }) {
  return (
    <div className="header">
      <button onClick={onPrevious}>
        ◀ Previous Month
      </button>
      <h2>{currentDate.format("MMMM YYYY")}</h2>
      <button onClick={onNext}>
        Next Month ▶
      </button>
    </div>
  );
}

export default Header;

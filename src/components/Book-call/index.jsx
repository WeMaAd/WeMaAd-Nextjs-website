import React from "react";
import { bookingNote, bookingUrl } from "../../data/booking";

const BookCall = ({ theme = "lit", note = true, align = "start" }) => {
  return (
    <div className={`book-call book-call-${align}`}>
      <a
        className={`btn-curve ${theme === "dark" ? "btn-blc" : "btn-lit"}`}
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-no-cursor=""
      >
        <span>Book a 30-min call</span>
      </a>
      {note ? <p className="book-call-note">{bookingNote}</p> : null}
    </div>
  );
};

export default BookCall;

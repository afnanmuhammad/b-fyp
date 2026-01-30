import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt } from "react-icons/fa";

const DateRangePicker = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  return (
    <div className="flex items-center gap-4 border border-blue-300 rounded-lg px-4 py-2 bg-white shadow-md">
      {/* From Date Picker */}
      <div className="relative flex items-center gap-2">
        <FaRegCalendarAlt className="text-blue-500" />
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          placeholderText="From"
          className="outline-none bg-transparent text-blue-500 cursor-pointer"
        />
      </div>

      {/* To Date Picker */}
      <div className="relative flex items-center gap-2">
        <FaRegCalendarAlt className="text-blue-500" />
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          placeholderText="To"
          className="outline-none bg-transparent text-blue-500 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default DateRangePicker;

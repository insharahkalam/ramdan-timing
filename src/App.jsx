import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa"; 
import "./index.css";

const App = () => {
  const [timings, setTimings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [todayTiming, setTodayTiming] = useState(null);

  const API_URL =
    "https://raw.githubusercontent.com/insharahkalam/ramdan_api/main/ramadan.json";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setTimings(data.ramadan);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  const getTimingForDate = (dateStr) => {
    if (!dateStr) {
      setTodayTiming(null);
      return;
    }
    const timing = timings.find((t) => t.date === dateStr);
    setTodayTiming(timing || null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-50 via-orange-100 to-red-50 p-5 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-red-700 mb-10 text-center drop-shadow-lg">
     Ramadan Sehri & Iftar Timing - Karachi
      </h1>

      {loading ? (
        <p className="text-red-600 font-semibold text-lg animate-pulse">
          Loading...
        </p>
      ) : (
        <>
          <div className="mb-8 w-full max-w-sm">
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Select Date:
            </label>
            <input
              type="date"
              className="w-full border-2 border-red-400 focus:border-red-600 focus:ring-2 focus:ring-red-200 rounded-lg px-4 py-2 text-gray-700 text-lg transition duration-300"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                getTimingForDate(e.target.value);
              }}
             
            />
          </div>

          {todayTiming ? (
            <div className="bg-white rounded-2xl shadow-2xl w-80 p-6 flex flex-col items-center transform hover:scale-105 transition-transform duration-300">
              <h2 className="text-2xl font-bold text-red-700 mb-4">
                Day {todayTiming.day} </h2>

              <div className="flex items-center gap-3 mb-3 bg-yellow-50 p-3 rounded-lg w-full justify-center">
                <FaMoon className="text-yellow-500 text-xl" />
                <span className="text-gray-800 font-semibold text-lg">Sehri:</span>
                <span className="text-gray-700 text-lg">{todayTiming.sehri}</span>
              </div>

              <div className="flex items-center gap-3 bg-orange-50 p-3 rounded-lg w-full justify-center">
                <FaSun className="text-orange-500 text-xl" />
                <span className="text-gray-800 font-semibold text-lg">Iftar:</span>
                <span className="text-gray-700 text-lg">{todayTiming.iftar}</span>
              </div>
            </div>
          ) : selectedDate ? (
            <p className="text-red-600 font-semibold mt-4 text-lg">
              No timings found for this date
            </p>
          ) : null}
        </>
      )}
    </div>
  );
};

export default App;

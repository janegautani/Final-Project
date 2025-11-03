import { useState } from "react";
import "./App.css";
import Conference from "./components/RoomSelection";
import AboutUs from "./components/landingpage";

function App() {
  const [showVenue, setShowVenue] = useState(false);

  const handleGetStarted = () => {
    setShowVenue(true);
  };

  return (
    <>
      {/* If landing page is active, render only the landing page as a full-screen page
          so user cannot scroll down. When Get Started is clicked we render the
          Conference page (venue) as its own view. */}
      {!showVenue ? (
        <header className="first_page">
          <div className="main_event">
            <div className="first_page_name_btn">
              <h1 className="budget_heading">Conference Expense Planner</h1>
              <p className="budget_sentence">Plan your next major event with us!</p>
              <div className="getstarted_btn">
                <button onClick={handleGetStarted} className="get-started-btn">
                  Get Started
                </button>
              </div>
            </div>
            <div className="aboutus_main">
              <AboutUs />
            </div>
          </div>
        </header>
      ) : (
        <div className="event-list-container visible">
          <Conference />
        </div>
      )}
    </>
  );
}

export default App;
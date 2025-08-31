import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import CalendarView from "./components/Calendar/CalendarView";
import MealPlanner from "./components/MealPlanning/MealPlanner";
import ChoreBoard from "./components/ChoreTracker/ChoreBoard";
import routes from "tempo-routes";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<CalendarView />} />
          <Route path="/meals" element={<MealPlanner />} />
          <Route path="/chores" element={<ChoreBoard />} />
          <Route
            path="/projects"
            element={
              <div className="p-8 bg-white min-h-screen">
                <h1 className="text-2xl font-bold">
                  Project Manager - Coming Soon
                </h1>
              </div>
            }
          />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
      </>
    </Suspense>
  );
}

export default App;

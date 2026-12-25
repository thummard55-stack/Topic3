import { useState, lazy, Suspense } from "react";

import useLocalStorage from "./hooks/localstorage";
import ErrorBoundary from "./components/errorboundary";
import SettingsModal from "./components/settingmodel";
import "./App.css";

// Lazy load chart
const Chart = lazy(() =>
  import("./components/chart")
);

function App() {

  // Save theme
  const [theme, setTheme] = useLocalStorage(
    "dashboard-theme",
    "light"
  );

  // Save widget order
  const [order, setOrder] = useLocalStorage(
    "widget-order",
    ["Visitors", "Broken Widget", "Tasks", "Chart"]
  );

  const [isOpen, setIsOpen] = useState(false);

  // Widget 1
  const Visitors = () => (
    <div>
      <h3>Total Visitors</h3>
      <h1>12,450</h1>
      <p>+15% this week</p>
    </div>
  );

  // Widget 2 - Intentionally broken
  const BrokenWidget = () => {
    throw new Error("Widget crashed!");
  };

  // Widget 3
  const Tasks = () => (
    <div>
      <h3>Completed Tasks</h3>
      <h1>85%</h1>
      <p>Great progress!</p>
    </div>
  );

  // Widget 4 - Lazy chart
  const ChartWidget = () => (
    <Suspense fallback={<p>Loading chart...</p>}>
      <Chart />
    </Suspense>
  );

  // Widget mapping
  const widgets = {
    "Visitors": Visitors,
    "Broken Widget": BrokenWidget,
    "Tasks": Tasks,
    "Chart": ChartWidget
  };

  return (
    <div className={`dashboard ${theme}`}>

      <header className="header">

        <h1>My Dashboard</h1>

        <div className="header-actions">

          <button
            onClick={() =>
              setTheme(
                theme === "light" ? "dark" : "light"
              )
            }
          >
            {theme === "light" ? " Dark" : " Light"}
          </button>

          <button onClick={() => setIsOpen(true)}>
            Settings
          </button>

        </div>

      </header>

      <h2>Dashboard Overview</h2>

      <div className="widget-grid">

        {order.map((widget) => {
          const Widget = widgets[widget];

          if (!Widget) return null;

          return (
            <div className="widget-card" key={widget}>

              <ErrorBoundary>
                <Widget />
              </ErrorBoundary>

            </div>
          );
        })}

      </div>

      <SettingsModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        order={order}
        setOrder={setOrder}
      />

    </div>
  );
}

export default App;
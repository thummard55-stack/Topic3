
import useTheme from "./theme";
function Maintheme() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className=" bg-body text-body">
      <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            My Website
          </a>

          <button
            className="btn btn-outline-primary"
            onClick={toggleTheme}
          >
            {theme === "light" ? " Dark Mode" : " Light Mode"}
          </button>
        </div>
      </nav>

      <div className="container py-5 text-center">
        <h1 className="fw-bold mb-3">
          Light & Dark Theme
        </h1>

        <p className="lead">
          Current Theme: <strong>{theme}</strong>
        </p>

        <div className="card shadow mx-auto mt-4" style={{ maxWidth: "450px" }}>
          <div className="card-body p-4">
            <h3 className="card-title">Hello React!</h3>

            <p className="card-text">
              This theme switcher is created using
              React custom hooks and Bootstrap 5.
            </p>

            <button
              className="btn btn-primary"
              onClick={toggleTheme}
            >
              Switch Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Maintheme;

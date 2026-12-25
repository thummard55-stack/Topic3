// Widget 1
export function WidgetOne() {
  return (
    <div>
      <h3>Widget One</h3>
      <p>Widget One is working successfully.</p>
    </div>
  );
}

// Widget 2 - Rendering Error
export function WidgetTwo() {
  throw new Error("Widget Two rendering failed!");
}

// Widget 3 - Click Handler Error
export function WidgetThree() {
  const handleClick = () => {
    throw new Error("Button click error!");
  };

  return (
    <div>
      <h3>Widget Three</h3>

      <button onClick={handleClick}>
        Throw Error on Click
      </button>
    </div>
  );
}
function Chart() {
  const data = [40, 70, 50, 90, 60, 85, 100];

  return (
    <div>
      <h3>Weekly Performance</h3>

      <div className="chart">
        {data.map((value, index) => (
          <div className="bar-item" key={index}>
            <div
              className="bar"
              style={{ height: `${value}%` }}
            />
            <small>{`Day ${index + 1}`}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chart;
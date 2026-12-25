function SettingsModal({ isOpen, onClose, order, setOrder }) {

  if (!isOpen) return null;

  const moveWidget = (index, direction) => {
    const newOrder = [...order];
    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= newOrder.length) {
      return;
    }

    [newOrder[index], newOrder[newIndex]] =
      [newOrder[newIndex], newOrder[index]];

    setOrder(newOrder);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Dashboard Settings</h2>

        <p>Change widget order:</p>

        {order.map((widget, index) => (
          <div className="setting-row" key={widget}>
            <span>{widget}</span>

            <div>
              <button
                onClick={() => moveWidget(index, -1)}
                disabled={index === 0}
              >
                ↑
              </button>

              <button
                onClick={() => moveWidget(index, 1)}
                disabled={index === order.length - 1}
              >
                ↓
              </button>
            </div>
          </div>
        ))}

        <button onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}

export default SettingsModal;
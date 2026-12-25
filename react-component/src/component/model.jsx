function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div style={{textAlign:"center"}}>
      <button onClick={onClose}>Close</button>
      {children}
    </div>
  );
}



export default Modal;
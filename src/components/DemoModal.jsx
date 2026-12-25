function DemoModal({ title, message, buttonText = "OK", onClose }) {
  return (
    <div className="demo-backdrop" onClick={onClose}>
      <div
        className="demo-box"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="demo-icon">i</div>
        <h3>{title}</h3>
        <p>{message}</p>

        <button type="button" className="demo-button" onClick={onClose}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default DemoModal;
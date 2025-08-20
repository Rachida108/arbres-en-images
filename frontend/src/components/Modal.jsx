const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  // Empêche la fermeture si on clique à l’intérieur du conteneur
  const stop = (e) => e.stopPropagation();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={stop}>
        {children}
      </div>
    </div>
  );
};

export default Modal;

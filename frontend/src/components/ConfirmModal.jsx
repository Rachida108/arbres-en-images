import Modal from "./Modal";

const ConfirmModal = ({
  isOpen,
  title = "Confirmation",
  message = "Êtes-vous sûr ?",
  onConfirm,
  onCancel,
  confirmText,
  cancelText = "Annuler",
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel}>
      <h3>{title}</h3>
      <p>{message}</p>

      <div className="modal-actions">
        {cancelText && (
          <button onClick={onCancel} className="cancel-button">
            {cancelText}
          </button>
        )}
        {/* N'AFFICHE le bouton "confirmer" QUE si confirmText est défini */}
        {confirmText && (
          <button onClick={onConfirm} className="confirm-button">
            {confirmText}
          </button>
        )}
      </div>
    </Modal>
  );
};

export default ConfirmModal;

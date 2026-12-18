
import "./Modal.css";

interface ModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    type: "success" | "error" | "confirm";
    onClose: () => void;
    onConfirm?: () => void;
}

function Modal({
    isOpen,
    title,
    message,
    type,
    onClose,
    onConfirm,
}: ModalProps) {
    if (!isOpen) {
        return null;
    }

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm();
        }

        onClose();
    };

    return (
        <div className="modal-overlay">
            <div
                className="modal-container"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <div className={`modal-icon modal-icon-${type}`}>
                    {type === "success"
                        ? "✓"
                        : type === "error"
                        ? "✕"
                        : "!"}
                </div>

                <h2 id="modal-title">{title}</h2>

                <p className="modal-message">{message}</p>

                <div className="modal-actions">
                    {type === "confirm" ? (
                        <>
                            <button
                                className="modal-btn modal-btn-cancel"
                                onClick={onClose}
                            >
                                Cancel
                            </button>

                            <button
                                className="modal-btn modal-btn-confirm"
                                onClick={handleConfirm}
                            >
                                Delete
                            </button>
                        </>
                    ) : (
                        <button
                            className="modal-btn modal-btn-primary"
                            onClick={onClose}
                        >
                            OK
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Modal;

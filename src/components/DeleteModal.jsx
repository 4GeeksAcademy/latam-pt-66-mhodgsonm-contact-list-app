import PropTypes from "prop-types";

export const DeleteModal = ({ contact, onConfirm, onCancel }) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040 }}
        onClick={onCancel}
      />

      {/* Modal */}
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ zIndex: 1050 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="deleteModalLabel"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content shadow-lg">
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title text-danger" id="deleteModalLabel">
                <i className="fa-solid fa-triangle-exclamation me-2" />
                Delete Contact
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onCancel}
              />
            </div>

            <div className="modal-body pt-2">
              <p className="mb-0">
                Are you sure you want to delete{" "}
                <strong>{contact?.name}</strong>? This action cannot be undone.
              </p>
            </div>

            <div className="modal-footer border-0">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirm}
              >
                <i className="fa-solid fa-trash me-1" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

DeleteModal.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
  }),
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

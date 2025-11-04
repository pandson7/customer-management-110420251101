import React from 'react';
import { Customer } from '../types/Customer';
import './DeleteConfirmModal.css';

interface DeleteConfirmModalProps {
  customer: Customer;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading: boolean;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  customer,
  onConfirm,
  onCancel,
  isLoading,
}) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Confirm Delete</h3>
        <p>
          Are you sure you want to delete customer <strong>{customer.name}</strong>?
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button onClick={onCancel} disabled={isLoading}>
            Cancel
          </button>
          <button 
            className="delete-btn" 
            onClick={onConfirm} 
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;

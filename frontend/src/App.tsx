import React, { useState, useEffect } from 'react';
import { Customer, CustomerFormData } from './types/Customer';
import { customerApi } from './services/api';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import './App.css';

type View = 'list' | 'create' | 'edit';

function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [currentView, setCurrentView] = useState<View>('list');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await customerApi.getAll();
      setCustomers(data);
    } catch (err) {
      setError('Failed to load customers');
      console.error('Error loading customers:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCustomer = async (formData: CustomerFormData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newCustomer = await customerApi.create(formData);
      setCustomers(prev => [...prev, newCustomer]);
      setCurrentView('list');
      setSuccess('Customer created successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create customer');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateCustomer = async (formData: CustomerFormData) => {
    if (!selectedCustomer) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const updatedCustomer = await customerApi.update(selectedCustomer.customerId, formData);
      setCustomers(prev => 
        prev.map(c => c.customerId === selectedCustomer.customerId ? updatedCustomer : c)
      );
      setCurrentView('list');
      setSelectedCustomer(null);
      setSuccess('Customer updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update customer');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCustomer = async () => {
    if (!customerToDelete) return;

    try {
      setIsLoading(true);
      setError(null);
      await customerApi.delete(customerToDelete.customerId);
      setCustomers(prev => prev.filter(c => c.customerId !== customerToDelete.customerId));
      setCustomerToDelete(null);
      setSuccess('Customer deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to delete customer');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentView('edit');
  };

  const handleDelete = (customer: Customer) => {
    setCustomerToDelete(customer);
  };

  const handleCancel = () => {
    setCurrentView('list');
    setSelectedCustomer(null);
    setError(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Customer Management System</h1>
        {currentView === 'list' && (
          <button 
            className="add-btn"
            onClick={() => setCurrentView('create')}
          >
            Add Customer
          </button>
        )}
      </header>

      <main className="app-main">
        {error && (
          <div className="alert error">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        {success && (
          <div className="alert success">
            {success}
            <button onClick={() => setSuccess(null)}>×</button>
          </div>
        )}

        {currentView === 'list' && (
          <CustomerList
            customers={customers}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        )}

        {currentView === 'create' && (
          <CustomerForm
            onSubmit={handleCreateCustomer}
            onCancel={handleCancel}
            isLoading={isLoading}
          />
        )}

        {currentView === 'edit' && selectedCustomer && (
          <CustomerForm
            customer={selectedCustomer}
            onSubmit={handleUpdateCustomer}
            onCancel={handleCancel}
            isLoading={isLoading}
          />
        )}

        {customerToDelete && (
          <DeleteConfirmModal
            customer={customerToDelete}
            onConfirm={handleDeleteCustomer}
            onCancel={() => setCustomerToDelete(null)}
            isLoading={isLoading}
          />
        )}
      </main>
    </div>
  );
}

export default App;

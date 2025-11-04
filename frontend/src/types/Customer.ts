export interface Customer {
  customerId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registrationDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

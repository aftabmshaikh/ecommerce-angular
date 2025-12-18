export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  token?: string;
  phone?: string;
  avatar?: string;
  addresses?: any[]; // Replace 'any' with a proper Address model if you have one
  defaultShippingAddressId?: string;
  defaultBillingAddressId?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

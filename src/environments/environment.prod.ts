export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com/api', // Replace with your production API URL
  authUrl: 'https://api.yourdomain.com/api/auth',
  productsUrl: 'https://api.yourdomain.com/api/products',
  cartUrl: 'https://api.yourdomain.com/api/cart',
  ordersUrl: 'https://api.yourdomain.com/api/orders',
  inventoryUrl: 'https://api.yourdomain.com/api/inventory',
  tokenKey: 'ecom_token',
  userKey: 'ecom_user',
  defaultPageSize: 10,
  toastr: {
    timeOut: 3000,
    positionClass: 'toast-bottom-right',
    preventDuplicates: true,
  },
  version: '1.0.0'
};

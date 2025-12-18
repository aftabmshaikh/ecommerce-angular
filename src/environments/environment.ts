// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.

export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api', // Base URL for API requests
  authUrl: 'http://localhost:8080/api/auth', // Auth endpoints
  productsUrl: 'http://localhost:8080/api/products', // Product endpoints
  cartUrl: 'http://localhost:8080/api/cart', // Cart endpoints
  ordersUrl: 'http://localhost:8080/api/orders', // Order endpoints
  inventoryUrl: 'http://localhost:8080/api/inventory', // Inventory endpoints
  tokenKey: 'ecom_token', // Key for storing auth token in localStorage
  userKey: 'ecom_user', // Key for storing user data in localStorage
  defaultPageSize: 10, // Default pagination size
  toastr: {
    timeOut: 3000, // Default toast timeout
    positionClass: 'toast-bottom-right', // Toast position
    preventDuplicates: true, // Prevent duplicate toasts
  },
  version: '1.0.0' // App version
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

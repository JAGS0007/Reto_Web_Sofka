export interface Credentials {
  username: string;
  password: string;
}

export interface Buyer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Producto con el precio tal como lo publica la tienda: "$29.99". */
export interface Product {
  name: string;
  price: string;
}

/** Credenciales publicas de demostracion, dadas en el enunciado. */
export const STANDARD_USER: Credentials = { username: 'standard_user', password: 'secret_sauce' };

export const PRODUCTS = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'] as const;

export const BUYER: Buyer = { firstName: 'Jimmy', lastName: 'Salcedo', postalCode: '110111' };

export const MESSAGES = {
  orderConfirmed: 'THANK YOU FOR YOUR ORDER',
  postalCodeRequired: 'Error: Postal Code is required',
} as const;

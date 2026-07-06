export const api = {
  getProducts: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, name: 'Premium Leather Sneaker', price: '$149.00' },
          { id: 2, name: 'Minimalist Silver Watch', price: '$299.00' }
        ]);
      }, 500);
    });
  }
};
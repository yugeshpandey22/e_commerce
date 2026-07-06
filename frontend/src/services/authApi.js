export const authApi = {
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if(email === 'user@lumina.com' && password === 'password') {
          resolve({ token: 'mock-jwt-token', user: { name: 'John Doe', email } });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  }
};
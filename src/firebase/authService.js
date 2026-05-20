export const firebaseAuthService = {
  async signIn(email, password) {
    throw new Error('Firebase not initialized. Configure Firebase SDK to use this service.');
  },

  async signUp(email, password, displayName) {
    throw new Error('Firebase not initialized. Configure Firebase SDK to use this service.');
  },

  async signOut() {
    throw new Error('Firebase not initialized. Configure Firebase SDK to use this service.');
  },

  async resetPassword(email) {
    throw new Error('Firebase not initialized. Configure Firebase SDK to use this service.');
  },

  async getCurrentUser() {
    throw new Error('Firebase not initialized. Configure Firebase SDK to use this service.');
  },

  async getIdToken() {
    throw new Error('Firebase not initialized. Configure Firebase SDK to use this service.');
  },
};

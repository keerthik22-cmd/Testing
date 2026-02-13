export default class User {
  constructor({ name, email, isActive = true }) {
    if (!email) {
      throw new Error('Email is required');
    }
    this.name = name;
    this.email = email;
    this.isActive = isActive;
  }

  deactivate() {
    this.isActive = false;
  }
}

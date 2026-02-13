import User from '../../source/models/User.js';

describe('User Model', () => {
  test('creates user with default active state', () => {
    const user = new User({ name: 'Keerthi', email: 'k@test.com' });
    expect(user.isActive).toBe(true);
  });

  test('throws error when email missing', () => {
    expect(() => new User({ name: 'Keerthi' }))
      .toThrow('Email is required');
  });

  test('deactivates user', () => {
    const user = new User({ name: 'Keerthi', email: 'k@test.com' });
    user.deactivate();
    expect(user.isActive).toBe(false);
  });
});

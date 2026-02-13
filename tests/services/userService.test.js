import { jest } from '@jest/globals';

jest.unstable_mockModule('../../source/repo/userRepo.js', () => ({
  saveUser: jest.fn(),
}));

const { registerUser } = await import('../../source/services/userService.js');
const { saveUser } = await import('../../source/repo/userRepo.js');

describe('User Service', () => {
  test('registers valid user', async () => {
    saveUser.mockResolvedValue({ id: 1 });

    const result = await registerUser({ email: 'a@test.com' });

    expect(result.id).toBe(1);
  });

  test('throws error for invalid user', async () => {
    await expect(registerUser({}))
      .rejects
      .toThrow('Invalid user');
  });
});

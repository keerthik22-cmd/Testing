import { saveUser } from '../../source/repo/userRepo.js';

describe('User Repository', () => {
  test('saves user and returns id', async () => {
    const result = await saveUser({ email: 'test@test.com' });

    expect(result.id).toBe(1);
    expect(result.email).toBe('test@test.com');
  });
});

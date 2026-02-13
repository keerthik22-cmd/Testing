import { saveUser } from '../repo/userRepo.js';

export async function registerUser(user) {
  if (!user.email) {
    throw new Error('Invalid user');
  }
  return await saveUser(user);
}

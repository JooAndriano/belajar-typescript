import { User } from '../types/employee';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const employeeServices = {
  // Fetch semua users
  getAllUsers: async (): Promise<User[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: User[] = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // Fetch user berdasarkan ID
  getUserById: async (id: number): Promise<User> => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: User = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching user ${id}:`, error);
      throw error;
    }
  },

  // Search users berdasarkan nama
  searchUsersByName: async (name: string, users: User[]): Promise<User[]> => {
    return users.filter(user =>
      user.name.toLowerCase().includes(name.toLowerCase()) ||
      user.username.toLowerCase().includes(name.toLowerCase())
    );
  },
};

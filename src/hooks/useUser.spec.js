import { renderHook, act } from '@testing-library/react';
import { useUsers } from './useUsers';
import { initialUsers } from '../constants/users';

describe('useUsers hook', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2024-01-01'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('should initialize with initial users', () => {
    const { result } = renderHook(() => useUsers());

    expect(result.current.users).toEqual(initialUsers);
    expect(result.current.editingUser).toBe(null);
  });

  test('should add a new user', () => {
    const { result } = renderHook(() => useUsers());

    const newUser = { name: 'John Doe', email: 'john@example.com' };

    act(() => {
      result.current.addUser(newUser);
    });

    const addedUser = result.current.users[result.current.users.length - 1];

    expect(result.current.users.length).toBe(initialUsers.length + 1);
    expect(addedUser.name).toBe('John Doe');
    expect(addedUser.id).toBeDefined();
    expect(addedUser.created).toEqual(new Date('2024-01-01'));
    expect(addedUser.updated).toBeUndefined();
  });

  test('should update an existing user and not update other users', () => {
    const { result } = renderHook(() => useUsers());

    const existingUser = result.current.users[0];
    const updatedUser = {
      ...existingUser,
      name: 'Updated Name',
    };

    act(() => {
      result.current.updateUser(updatedUser);
    });

    const user = result.current.users.find((u) => u.id === existingUser.id);

    expect(user.name).toBe('Updated Name');
    expect(user.updated).toEqual(new Date('2024-01-01'));
    expect(result.current.users[1]).toEqual(initialUsers[1]);
  });

  test('should reset editingUser after update', () => {
    const { result } = renderHook(() => useUsers());

    act(() => {
      result.current.setEditingUser(result.current.users[0]);
    });

    act(() => {
      result.current.updateUser({
        ...result.current.users[0],
        name: 'Updated',
      });
    });

    expect(result.current.editingUser).toBe(null);
  });

  test('should delete a user', () => {
    const { result } = renderHook(() => useUsers());

    const userId = result.current.users[0].id;

    act(() => {
      result.current.deleteUser(userId);
    });

    expect(result.current.users.find((u) => u.id === userId)).toBeUndefined();
    expect(result.current.users.length).toBe(initialUsers.length - 1);
  });

  test('should reset editingUser if deleted user is being edited', () => {
    const { result } = renderHook(() => useUsers());

    const user = result.current.users[0];

    act(() => {
      result.current.setEditingUser(user);
    });

    act(() => {
      result.current.deleteUser(user.id);
    });

    expect(result.current.editingUser).toBe(null);
  });

  test('deleteUser with non-existent id should not crash or change users', () => {
    const { result } = renderHook(() => useUsers());

    const originalUsers = [...result.current.users];

    act(() => {
      result.current.deleteUser(999999);
    });

    expect(result.current.users).toEqual(originalUsers);
  });

  test('addUser should handle empty object', () => {
    const { result } = renderHook(() => useUsers());

    act(() => {
      result.current.addUser({});
    });

    const addedUser = result.current.users[result.current.users.length - 1];

    expect(addedUser.id).toBeDefined();
    expect(addedUser.created).toBeDefined();
  });
});

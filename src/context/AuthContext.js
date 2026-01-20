import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Auth Context
const AuthContext = createContext();

// Auth Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case 'REGISTER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Initial State
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

// Initialize state from localStorage
const init = () => {
  try {
    console.log('AuthContext initializing...');
    // Initialize demo users on first load
    if (!localStorage.getItem('users')) {
      const demoUsers = [
        {
          id: '1',
          name: 'Demo User',
          email: 'demo@example.com',
          password: 'demo123',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'John Doe',
          email: 'john@example.com',
          password: 'john123',
          createdAt: new Date().toISOString(),
        },
      ];
      console.log('Demo users created:', demoUsers);
      localStorage.setItem('users', JSON.stringify(demoUsers));
    } else {
      console.log('Demo users already exist:', JSON.parse(localStorage.getItem('users')));
    }

    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      return {
        user,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    }
  } catch (e) {
    console.error('Error reading from localStorage:', e);
  }
  return initialState;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState, init);

  // Persist user to localStorage
  useEffect(() => {
    try {
      if (state.user) {
        localStorage.setItem('currentUser', JSON.stringify(state.user));
      } else {
        localStorage.removeItem('currentUser');
      }
    } catch (e) {
      console.error('Error writing to localStorage:', e);
    }
  }, [state.user]);

  // Helper functions
  const login = async (email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });

    try {
      // Simulate API call - reduced from 1000ms to 300ms
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Get users from localStorage
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      console.log('Login attempt with:', email, storedUsers);
      
      // Find user with matching email and password
      const user = storedUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        console.log('User found, logging in:', user.name);
        // Don't return password in user object
        const { password: _, ...userWithoutPassword } = user;
        dispatch({ type: 'LOGIN', payload: userWithoutPassword });
        return { success: true };
      } else {
        console.log('User not found or password incorrect');
        dispatch({ type: 'SET_ERROR', payload: 'Invalid email or password' });
        return { success: false, error: 'Invalid email or password' };
      }
    } catch (error) {
      console.error('Login error:', error);
      dispatch({ type: 'SET_ERROR', payload: 'An error occurred during login' });
      return { success: false, error: 'An error occurred during login' };
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });

    try {
      // Simulate API call - reduced from 1000ms to 300ms
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Get existing users from localStorage
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');

      // Check if email already exists
      const existingUser = storedUsers.find((u) => u.email === email);
      if (existingUser) {
        dispatch({ type: 'SET_ERROR', payload: 'Email already registered' });
        return { success: false, error: 'Email already registered' };
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password, // In a real app, this would be hashed
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      storedUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(storedUsers));

      // Login the new user (without password)
      const { password: _, ...userWithoutPassword } = newUser;
      dispatch({ type: 'REGISTER', payload: userWithoutPassword });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'An error occurred during registration' });
      return { success: false, error: 'An error occurred during registration' };
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    error: state.error,
    login,
    register,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;


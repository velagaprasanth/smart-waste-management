import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth } from '../config/firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen for authentication state changes
  useEffect(() => {
    console.log('🔥 Setting up Firebase auth listener...');
    
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('🔥 Auth state changed:', firebaseUser ? 'User logged in' : 'No user');
      
      try {
        if (firebaseUser) {
          setUser(firebaseUser);
          console.log('✅ User authenticated');
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('❌ Error in auth state change:', error);
      } finally {
        setLoading(false);
        console.log('✅ Auth loading complete');
      }
    });

    // Set a shorter timeout to stop loading if Firebase takes too long
    const timeout = setTimeout(() => {
      console.log('⏰ Firebase auth timeout - stopping loading');
      setLoading(false);
    }, 3000); // 3 seconds timeout

    return () => {
      unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  // Firebase signup
  const signup = async (email, password) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      setLoading(false);
      return { user: result.user };
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  // Firebase signin
  const signin = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setLoading(false);
      return { user: result.user };
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  // Firebase logout
  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const value = {
    user,
    signup,
    signin,
    login: signin, // Alias for compatibility
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { useAuth };
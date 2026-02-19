import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(() => {
        const storedUser = localStorage.getItem('movieHub_currentUser');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    // content loaded immediately
    const loading = false;


    function signup(name, email, password) {
        const users = JSON.parse(localStorage.getItem('movieHub_users') || '[]');
        const existingUser = users.find(u => u.email === email);

        if (existingUser) {
            throw new Error('Email already in use');
        }

        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('movieHub_users', JSON.stringify(users));

        // Auto login after signup? User said "Redirect to Login after signup".
        // So we don't set current user here.
        return newUser;
    }

    function login(email, password) {
        const users = JSON.parse(localStorage.getItem('movieHub_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            const { password, ...userWithoutPassword } = user; // Don't store password in session
            localStorage.setItem('movieHub_currentUser', JSON.stringify(userWithoutPassword));
            setCurrentUser(userWithoutPassword);
            return userWithoutPassword;
        } else {
            throw new Error('Invalid email or password');
        }
    }

    function logout() {
        localStorage.removeItem('movieHub_currentUser');
        setCurrentUser(null);
    }

    const value = {
        currentUser,
        signup,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

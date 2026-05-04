import { createContext, useEffect, useState } from "react";
import { apiClient } from "../api/client";
import { ENDPOINTS } from "../api/endpoints";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);  // set loading true

    const fetchMe = async () => {
        try {
            const data = await apiClient(ENDPOINTS.ME);
            setUser(data);
        } catch (err) {
            console.log("Not logged in");
        } finally {
            setLoading(false); // stop loading
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("access_token");

        if (token) {
            fetchMe();
        } else {
            setLoading(false); // no token → stop loading
        }
    }, []);

    const login = async (payload) => {
        const data = await apiClient(ENDPOINTS.LOGIN, {
            method: "POST",
            body: JSON.stringify(payload),
        });

        localStorage.setItem("access_token", data.data.access_token);
        await fetchMe();
    };

    const register = async (payload) => {
        const data = await apiClient(ENDPOINTS.REGISTER, {
            method: "POST",
            body: JSON.stringify(payload),
        });

        localStorage.setItem("access_token", data.data.access_token);
        await fetchMe();
    };

    const logout = () => {
        localStorage.removeItem("access_token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
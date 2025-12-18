import axios from "axios";

const API_URL = "http://localhost:3001";

// Login using json-server admin endpoint
export const login = async (email, password) => {
    try {
        const res = await axios.get(`${API_URL}/admin`, {
            params: { email, password },
        });

        const users = res.data;

        if (!Array.isArray(users) || users.length === 0) {
            return { success: false, error: "Invalid email or password" };
        }

        const user = users[0];

        localStorage.setItem("adminUser", JSON.stringify(user));

        return { success: true, user };
    } catch (error) {
        const msg = error?.response?.data || error.message || "Request failed";
        return { success: false, error: String(msg) };
    }
};

// Logout
export const logout = () => {
    localStorage.removeItem('adminUser');
};

// Check if authenticated (presence of user in localStorage)
export const isAuthenticated = () => {
    return !!localStorage.getItem('adminUser');
};

// Get current user
export const getCurrentUser = () => {
    const userStr = localStorage.getItem('adminUser');
    if (!userStr) return null;
    try {
        return JSON.parse(userStr);
    } catch (e) {
        return null;
    }
};

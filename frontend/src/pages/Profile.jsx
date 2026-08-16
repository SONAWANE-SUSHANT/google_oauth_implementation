import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { getProfile } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function Profile() {
    const navigate = useNavigate();

    const { user, setUser, token, logout } = useAuth();

    useEffect(() => {
        const fetchProfile = async () => {
    try {
        console.log("Token:", token);

        const data = await getProfile(token);

        console.log("Profile Response:", data);

        setUser(data.user);

        console.log("User after setUser:", data.user);
    } catch (error) {
        console.error(error);

        logout();
        navigate("/login");
    }
};

        if (token) {
            fetchProfile();
        }
    }, [token]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (!user) {
        return <h2>Loading...</h2>;
    }

    return (
        <div style={{ maxWidth: "500px", margin: "50px auto" }}>
            <h1>Profile</h1>

            <p>
                <strong>Name:</strong> {user.name}
            </p>

            <p>
                <strong>Email:</strong> {user.email}
            </p>

            <p>
                <strong>Provider:</strong> {user.provider}
            </p>

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default Profile;
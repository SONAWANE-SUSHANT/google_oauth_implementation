import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { getProfile } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function OAuthSuccess() {
    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        const authenticate = async () => {
            const params = new URLSearchParams(window.location.search);
            const token = params.get("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const data = await getProfile(token);

                login(data.user, token);

                navigate("/profile");
            } catch (error) {
                console.error(error);
                navigate("/login");
            }
        };

        authenticate();
    }, []);

    return <h2>Signing you in...</h2>;
}

export default OAuthSuccess;

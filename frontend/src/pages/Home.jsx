import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
    const { user } = useAuth();

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>MERN Authentication</h1>

            {user ? (
                <>
                    <h2>Welcome, {user.name}</h2>

                    <Link to="/profile">
                        <button>Go to Profile</button>
                    </Link>
                </>
            ) : (
                <>
                    <Link to="/login">
                        <button>Login</button>
                    </Link>

                    <br />
                    <br />

                    <Link to="/register">
                        <button>Register</button>
                    </Link>
                </>
            )}
        </div>
    );
}

export default Home;
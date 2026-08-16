import { Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import OAuthSuccess from "./pages/OAuthSuccess";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

import ProtectedRoutes from "./component/ProtectedRoutes";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
    <Route path="/" element={<Home />} />

    <Route path="/login" element={<Login />} />

    <Route path="/register" element={<Register />} />

    <Route
        path="/profile"
        element={
            <ProtectedRoutes>
                <Profile />
            </ProtectedRoutes>
        }
    />

    <Route
        path="/oauth-success"
        element={<OAuthSuccess />}
    />

    <Route path="*" element={<NotFound />} />
</Routes>
        </>
    );
}

export default App;
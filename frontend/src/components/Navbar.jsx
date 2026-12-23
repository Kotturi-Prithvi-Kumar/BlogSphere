
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const navigate = useNavigate();
    const { token, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo-link">
                BlogSphere<span>.</span>
            </Link>

            <div className="navbar-links">
                {!token ? (
                    <Link to="/login" className="navbar-auth-link">
                        Login / Register
                    </Link>
                ) : (
                    <>
                        <Link to="/my-posts">My Posts</Link>

                        <Link to="/create-post" className="navbar-create-link">
                            Write a Post
                        </Link>

                        <button
                            className="navbar-logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;

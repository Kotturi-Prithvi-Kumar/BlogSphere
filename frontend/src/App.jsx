
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import MyPosts from "./pages/MyPosts";
import Navbar from "./components/Navbar";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetail from "./pages/PostDetail";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/posts/:postId" element={<PostDetail />} />
                <Route
    path="/create-post"
    element={
        <ProtectedRoute>
            <CreatePost />
        </ProtectedRoute>
    }
/>

<Route
    path="/my-posts"
    element={
        <ProtectedRoute>
            <MyPosts />
        </ProtectedRoute>
    }
/>
            </Routes>
        </BrowserRouter>
    );
}



export default App;

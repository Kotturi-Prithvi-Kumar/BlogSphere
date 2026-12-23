
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function PostDetail() {
    const { postId } = useParams();

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await api.get(`/posts/public/${postId}`);
                setPost(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.detail || "Unable to load this article."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [postId]);

    if (loading) {
        return <div className="post-detail-message">Loading article...</div>;
    }

    if (error) {
        return (
            <div className="post-detail-message">
                <p>{error}</p>
                <Link to="/">Back to Home</Link>
            </div>
        );
    }

    return (
        <main className="post-detail-container">
            <Link to="/" className="post-back-link">
                ← Back to all articles
            </Link>

            <article className="post-detail">
                <span className="post-detail-label">BLOGSPHERE ARTICLE</span>

                <h1>{post.title}</h1>

                <div className="post-detail-meta">
                    Published article · Post #{post.id}
                </div>

                <div className="post-detail-content">
                    {post.content}
                </div>
            </article>
        </main>
    );
}

export default PostDetail;


import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingPostId, setEditingPostId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editContent, setEditContent] = useState("");

    const publishedCount = posts.filter(post => post.published).length;
    const draftCount = posts.filter(post => !post.published).length;

    useEffect(() => {
        async function fetchMyPosts() {
            try {
                const response = await api.get("/posts/");
                setPosts(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.detail || "Unable to load your posts."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchMyPosts();
    }, []);

    async function handleDelete(postId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/posts/${postId}`);

            setPosts(currentPosts =>
                currentPosts.filter(post => post.id !== postId)
            );
        } catch (err) {
            setError(
                err.response?.data?.detail || "Unable to delete post."
            );
        }
    }

    function handleEdit(post) {
        setEditingPostId(post.id);
        setEditTitle(post.title);
        setEditContent(post.content);
        setError("");
    }

    function handleCancelEdit() {
        setEditingPostId(null);
        setEditTitle("");
        setEditContent("");
    }

    async function handleUpdate(postId) {
        if (!editTitle.trim() || !editContent.trim()) {
            setError("Title and content cannot be empty.");
            return;
        }

        setError("");

        try {
            const response = await api.put(`/posts/${postId}`, {
                title: editTitle,
                content: editContent
            });

            setPosts(currentPosts =>
                currentPosts.map(post =>
                    post.id === postId ? response.data : post
                )
            );

            handleCancelEdit();
        } catch (err) {
            setError(
                err.response?.data?.detail || "Unable to update post."
            );
        }
    }

    return (
        <main className="my-posts-container">

            <section className="dashboard-header">
                <div>
                    <p className="dashboard-label">AUTHOR WORKSPACE</p>
                    <h1>My Stories</h1>
                    <p>Manage your writing and keep your ideas moving.</p>
                </div>

                <Link to="/create-post" className="dashboard-create-button">
                    + Write a Post
                </Link>
            </section>

            <section className="dashboard-stats">
                <div className="stat-card">
                    <p>Total Stories</p>
                    <h2>{posts.length}</h2>
                </div>

                <div className="stat-card">
                    <p>Published</p>
                    <h2>{publishedCount}</h2>
                </div>

                <div className="stat-card">
                    <p>Drafts</p>
                    <h2>{draftCount}</h2>
                </div>
            </section>

            <section className="dashboard-posts">
                <div className="dashboard-section-heading">
                    <div>
                        <p className="section-label">YOUR COLLECTION</p>
                        <h2>Your Posts</h2>
                    </div>

                    <span>{posts.length} stories</span>
                </div>

                {loading ? (
                    <p className="dashboard-message">Loading your stories...</p>
                ) : error && posts.length === 0 ? (
                    <p className="error-message">{error}</p>
                ) : posts.length === 0 ? (
                    <div className="dashboard-empty">
                        <h2>Your story starts here.</h2>
                        <p>
                            You haven't created any posts yet.
                            Write your first story and share it with the world.
                        </p>
                        <Link to="/create-post" className="dashboard-create-button">
                            Create Your First Post
                        </Link>
                    </div>
                ) : (
                    <div className="dashboard-post-list">
                        {posts.map(post => (
                            <article className="dashboard-post-card" key={post.id}>

                                {editingPostId === post.id ? (
                                    <div className="post-edit-form">
                                        <p className="section-label">EDITING STORY</p>

                                        <div className="form-group">
                                            <label>Post Title</label>
                                            <input
                                                type="text"
                                                value={editTitle}
                                                onChange={event =>
                                                    setEditTitle(event.target.value)
                                                }
                                                maxLength={200}
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>Content</label>
                                            <textarea
                                                rows="8"
                                                value={editContent}
                                                onChange={event =>
                                                    setEditContent(event.target.value)
                                                }
                                            />
                                        </div>

                                        <div className="post-actions">
                                            <button
                                                className="post-save-button"
                                                onClick={() => handleUpdate(post.id)}
                                            >
                                                Save Changes
                                            </button>

                                            <button
                                                className="post-cancel-button"
                                                onClick={handleCancelEdit}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="dashboard-post-top">
                                            <span className={
                                                post.published
                                                    ? "post-status published"
                                                    : "post-status draft"
                                            }>
                                                {post.published ? "Published" : "Draft"}
                                            </span>

                                            <span className="post-id">
                                                POST #{post.id}
                                            </span>
                                        </div>

                                        <h3>{post.title}</h3>

                                        <p className="dashboard-post-content">
                                            {post.content}
                                        </p>

                                        <div className="post-actions">
                                            <button
                                                className="post-edit-button"
                                                onClick={() => handleEdit(post)}
                                            >
                                                Edit Story
                                            </button>

                                            <button
                                                className="post-delete-button"
                                                onClick={() => handleDelete(post.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </>
                                )}
                            </article>
                        ))}
                    </div>
                )}

                {error && posts.length > 0 && (
                    <p className="error-message">{error}</p>
                )}
            </section>

        </main>
    );
}

export default MyPosts;

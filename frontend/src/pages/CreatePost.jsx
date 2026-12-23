
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreatePost() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [published, setPublished] = useState(true);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!title.trim() || !content.trim()) {
            setError("Please provide both a title and content.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/posts/", {
                title: title.trim(),
                content: content.trim(),
                published
            });

            console.log("Post created:", response.data);

            setTitle("");
            setContent("");

            navigate("/my-posts");
        } catch (err) {
            setError(
                err.response?.data?.detail || "Unable to create post."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="writing-container">

            <div className="writing-header">
                <p className="dashboard-label">YOUR WRITING SPACE</p>
                <h1>Create a Story</h1>
                <p>Every great story starts with a single idea.</p>
            </div>

            <form className="writing-editor" onSubmit={handleSubmit}>

                <div className="writing-title-section">
                    <label htmlFor="post-title">Story Title</label>

                    <input
                        id="post-title"
                        type="text"
                        placeholder="Give your story a title..."
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        maxLength={200}
                        required
                    />

                    <span className="character-count">
                        {title.length}/200 characters
                    </span>
                </div>

                <div className="writing-content-section">
                    <label htmlFor="post-content">Your Story</label>

                    <textarea
                        id="post-content"
                        placeholder="Start writing your thoughts here..."
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        rows={16}
                        required
                    />
                </div>

                <div className="writing-publishing">
                    <div>
                        <label htmlFor="post-status">Publishing Status</label>

                        <select
                            id="post-status"
                            value={published ? "published" : "draft"}
                            onChange={(event) =>
                                setPublished(event.target.value === "published")
                            }
                        >
                            <option value="published">Publish immediately</option>
                            <option value="draft">Save as draft</option>
                        </select>
                    </div>

                    <span className="writing-status-preview">
                        {published ? "Ready to publish" : "Saved as a draft"}
                    </span>
                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <div className="writing-actions">
                    <button
                        type="button"
                        className="writing-cancel-button"
                        onClick={() => navigate("/my-posts")}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="writing-submit-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Saving..."
                            : published
                                ? "Publish Post"
                                : "Save Draft"}
                    </button>
                </div>

            </form>
        </main>
    );
}

export default CreatePost;

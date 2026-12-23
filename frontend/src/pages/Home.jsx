
import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get("/posts/public");
                setPosts(response.data);
            } catch (err) {
                setError("Unable to load blog posts. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <main className="home-container">

            <section className="hero-section">
                <div className="hero-content">
                    <p className="hero-label">WELCOME TO BLOGSPHERE</p>

                    <h1>
                        Ideas worth
                        <span> sharing.</span>
                    </h1>

                    <p className="hero-description">
                        A space for curious minds, thoughtful stories,
                        and fresh perspectives. Discover ideas and
                        share your voice with the world.
                    </p>

                    <a href="#latest-blogs" className="hero-button">
                        Explore Stories <span>→</span>
                    </a>
                </div>

                <div className="hero-side">
                    <p className="hero-side-text">
                        READ. THINK. WRITE.
                    </p>
                    <div className="hero-decoration">
                        <span></span>
                    </div>
                    <p className="hero-side-caption">
                        Every story begins with an idea.
                    </p>
                </div>
            </section>

            <section className="blogs-section" id="latest-blogs">
                <div className="section-heading">
                    <div>
                        <p className="section-label">THE COLLECTION</p>
                        <h2>Latest Stories</h2>
                    </div>

                    <p className="section-description">
                        Thoughts, experiences and ideas from our community.
                    </p>
                </div>

                {loading && (
                    <p className="empty-message">Loading stories...</p>
                )}

                {error && (
                    <p className="empty-message">{error}</p>
                )}

                {!loading && !error && posts.length === 0 && (
                    <p className="empty-message">
                        No stories published yet. Be the first to share yours!
                    </p>
                )}

                {!loading && !error && posts.length > 0 && (
                    <div className="blog-grid">
                        {posts.map((post) => (
    <Link
        to={`/posts/${post.id}`}
        className="blog-card"
        key={post.id}
    >
        <div className="blog-card-label">
            FEATURED ARTICLE
        </div>

        <div className="blog-card-content">
            <h3>{post.title}</h3>

            <p>
                {post.content.length > 150
                    ? `${post.content.slice(0, 150)}...`
                    : post.content}
            </p>

            <div className="blog-card-footer">
                Read article →
            </div>
        </div>
    </Link>
))}
                    </div>
                )}
            </section>

            <footer className="home-footer">
                <p>BlogSphere — A place for every perspective.</p>
            </footer>

        </main>
    );
}

export default Home;

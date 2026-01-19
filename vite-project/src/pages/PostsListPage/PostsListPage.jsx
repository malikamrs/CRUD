import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../../components/PostCard/PostCard';
import './PostsListPage.css';

const API_URL = 'http://localhost:7071/posts';

function PostsListPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Ошибка загрузки постов');
            }
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    

    if (loading) {
        return (
            <div className="posts-list-page">
                <div className="posts-list-page__loading">
                    <div className="loading-spinner"></div>
                    <span>Загрузка постов...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="posts-list-page">
                <div className="posts-list-page__error">
                    <span className="error-icon">⚠️</span>
                    <p>{error}</p>
                    <button onClick={fetchPosts} className="retry-btn">Повторить</button>
                </div>
            </div>
        );
    }

    return (
        <div className="posts-list-page">
            <div className="posts-list-page__header">
                <Link to="/posts/new" className="create-post-btn">
                    Создать пост
                </Link>
            </div>

            <div className="posts-list-page__content">
                {posts.length === 0 ? (
                    <div className="posts-list-page__empty">
                        <p>Пока нет ни одного поста</p>
                        <Link to="/posts/new" className="create-first-post-btn">
                            Создать первый пост
                        </Link>
                    </div>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))
                )}
            </div>
        </div>
    );
}

export default PostsListPage;

import { Link } from 'react-router-dom';
import './PostCard.css';

function PostCard({ post }) {
    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / (1000 * 60));

        if (diffMins < 60) {
            return `${diffMins} мин.`;
        }
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) {
            return `${diffHours} ч.`;
        }
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays} дн.`;
    };

    return (
        <Link to={`/posts/${post.id}`} className="post-card">
            <div className="post-card__header">
                <div className="post-card__avatar">
                    <img
                        src="https://i.pravatar.cc/48"
                        alt="Аватар"
                        className="post-card__avatar-img"
                    />
                </div>
                <div className="post-card__meta">
                    <div className="post-card__author">Ilnaz Gilyazov</div>
                    <div className="post-card__info">
                        <span className="post-card__badge">👑 Основатель группы</span>
                        <span className="post-card__time">• {formatDate(post.created)}</span>
                    </div>
                </div>
            </div>

            <div className="post-card__content">
                <p>{post.content}</p>
            </div>

            <div className="post-card__actions">
                <button className="post-card__action-btn" onClick={(e) => e.preventDefault()}>
                    <span className="post-card__icon">👍</span>
                    <span>Нравится</span>
                </button>
                <button className="post-card__action-btn" onClick={(e) => e.preventDefault()}>
                    <span className="post-card__icon">💬</span>
                    <span>Комментировать</span>
                </button>
            </div>

            <div className="post-card__comment-input">
                <div className="post-card__comment-avatar">
                    <img
                        src="https://i.pravatar.cc/32?u=user"
                        alt="Ваш аватар"
                    />
                </div>
                <input
                    type="text"
                    placeholder="Напишите комментарий..."
                    className="post-card__input"
                    onClick={(e) => e.preventDefault()}
                />
                <div className="post-card__emoji-actions">
                    <span>😊</span>
                    <span>📷</span>
                    <span>🎁</span>
                    <span>📎</span>
                </div>
            </div>
        </Link>
    );
}

export default PostCard;

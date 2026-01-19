import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PostViewPage.css';

const API_URL = 'http://localhost:7071/posts';

function PostViewPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchPost = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/${id}`);
            if (!response.ok) {
                throw new Error('Ошибка загрузки поста');
            }
            const data = await response.json();
            setPost(data.post);
            setEditContent(data.post?.content || '');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchPost();
    }, [fetchPost]);

    const handleDelete = async () => {
        try {
            setIsSubmitting(true);
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Ошибка при удалении поста');
            }

            navigate('/');
        } catch (error) {
            console.error('Error deleting post:', error);
            alert('Ошибка при удалении поста');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditContent(post?.content || '');
    };

    const handleSaveEdit = async () => {
        if (!editContent.trim()) {
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: Number(id),
                    content: editContent.trim(),
                }),
            });

            if (!response.ok && response.status !== 204) {
                throw new Error('Ошибка при обновлении поста');
            }

            setPost({ ...post, content: editContent.trim() });
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating post:', error);
            alert('Ошибка при обновлении поста');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return '';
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

    if (loading) {
        return (
            <div className="post-view-page">
                <div className="post-view-page__loading">
                    <div className="loading-spinner"></div>
                    <span>Загрузка поста...</span>
                </div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="post-view-page">
                <div className="post-view-page__error">
                    <span className="error-icon">⚠️</span>
                    <p>{error || 'Пост не найден'}</p>
                    <button onClick={() => navigate('/')} className="back-btn">
                        Вернуться на главную
                    </button>
                </div>
            </div>
        );
    }

    if (isEditing) {
        return (
            <div className="post-view-page">
                <div className="edit-post-modal">
                    <div className="edit-post-modal__header">
                        <h3>Редактировать публикацию</h3>
                        <button className="close-btn" onClick={handleCancelEdit}>×</button>
                    </div>

                    <div className="edit-post-modal__body">
                        <div className="edit-post-modal__author">
                            <img
                                src="https://i.pravatar.cc/48"
                                alt="Аватар"
                                className="author-avatar"
                            />
                        </div>
                        <textarea
                            className="edit-post-modal__textarea"
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            autoFocus
                        />
                        <div className="emoji-btn">😊</div>
                    </div>

                    <div className="edit-post-modal__options">
                        <div className="option-item">
                            <span className="option-icon">📹</span>
                            <span>Фото/видео</span>
                        </div>
                        <div className="option-item">
                            <span className="option-icon">👥</span>
                            <span>Отметить друзей</span>
                        </div>
                        <div className="option-item">
                            <span className="option-icon">😊</span>
                            <span>Чувства/действия</span>
                        </div>
                        <div className="option-item">
                            <span className="option-icon">📍</span>
                            <span>Отметить посещение</span>
                        </div>
                        <div className="option-item">
                            <span className="option-icon">🎁</span>
                            <span>GIF</span>
                        </div>
                    </div>

                    <div className="edit-post-modal__footer">
                        <button
                            className="save-btn"
                            onClick={handleSaveEdit}
                            disabled={!editContent.trim() || isSubmitting}
                        >
                            {isSubmitting ? 'Сохранение...' : 'Сохранить'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="post-view-page">
            <div className="post-view-card">
                <div className="post-view-card__header">
                    <div className="post-view-card__avatar">
                        <img
                            src="https://i.pravatar.cc/48"
                            alt="Аватар"
                            className="post-view-card__avatar-img"
                        />
                    </div>
                    <div className="post-view-card__meta">
                        <div className="post-view-card__author">Ilnaz Gilyazov</div>
                        <div className="post-view-card__info">
                            <span className="post-view-card__badge">👑 Основатель группы</span>
                            <span className="post-view-card__time">• {formatDate(post.created)}</span>
                        </div>
                    </div>

                    <button className="back-btn" onClick={() => navigate('/')}>
                        Назад
                    </button>
                </div>

                <div className="post-view-card__content">
                    <p>{post.content}</p>
                </div>

                <div className="post-view-card__actions">
                    <button className="post-view-card__action-btn">
                        <span className="post-view-card__icon">👍</span>
                        <span>Нравится</span>
                    </button>
                    <button className="post-view-card__action-btn">
                        <span className="post-view-card__icon">💬</span>
                        <span>Комментировать</span>
                    </button>
                </div>

                <div className="post-view-card__buttons">
                    <button
                        className="edit-btn"
                        onClick={handleEdit}
                        disabled={isSubmitting}
                    >
                        Изменить
                    </button>
                    <button
                        className="delete-btn"
                        onClick={handleDelete}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Удаление...' : 'Удалить'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PostViewPage;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatePostPage.css';

const API_URL = 'http://localhost:7071/posts';

function CreatePostPage() {
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleClose = () => {
        navigate('/');
    };

    const handleSubmit = async () => {
        if (!content.trim()) {
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: 0,
                    content: content.trim(),
                }),
            });

            if (!response.ok && response.status !== 204) {
                throw new Error('Ошибка при создании поста');
            }

            navigate('/');
        } catch (error) {
            console.error('Error creating post:', error);
            alert('Ошибка при создании поста');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="create-post-page">
            <div className="create-post-modal">
                <div className="create-post-modal__header">
                    <div className="create-post-modal__tabs">
                        <button className="tab-btn active">
                            <span className="tab-icon">📝</span>
                            <span>Публикация</span>
                        </button>
                        <button className="tab-btn">
                            <span className="tab-icon">📹</span>
                            <span>Фото/видео</span>
                        </button>
                        <button className="tab-btn">
                            <span className="tab-icon">📺</span>
                            <span>Прямой эфир</span>
                        </button>
                        <button className="tab-btn">
                            <span className="tab-icon">⋯</span>
                            <span>Ещё</span>
                        </button>
                    </div>
                    <button className="close-btn" onClick={handleClose}>×</button>
                </div>

                <div className="create-post-modal__body">
                    <div className="create-post-modal__author">
                        <img
                            src="https://i.pravatar.cc/48"
                            alt="Аватар"
                            className="author-avatar"
                        />
                    </div>
                    <textarea
                        className="create-post-modal__textarea"
                        placeholder="Что у вас нового?"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        autoFocus
                    />
                    <div className="emoji-btn">😊</div>
                </div>

                <div className="create-post-modal__footer">
                    <button
                        className="publish-btn"
                        onClick={handleSubmit}
                        disabled={!content.trim() || isSubmitting}
                    >
                        {isSubmitting ? 'Публикация...' : 'Опубликовать'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CreatePostPage;

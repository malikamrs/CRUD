import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PostsListPage from './pages/PostsListPage/PostsListPage';
import CreatePostPage from './pages/CreatePostPage/CreatePostPage';
import PostViewPage from './pages/PostViewPage/PostViewPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PostsListPage />} />
        <Route path="/posts/new" element={<CreatePostPage />} />
        <Route path="/posts/:id" element={<PostViewPage />} />
      </Routes>
    </Router>
  );
}

export default App;

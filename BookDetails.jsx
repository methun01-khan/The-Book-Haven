import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiPublic from '../api/axios';
import { apiPrivate } from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';

export default function BookDetails(){
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(()=>{
    setLoading(true);
    apiPublic.get(`/books/${id}`)
      .then(res => {
        setBook(res.data);
        setComments(res.data.comments || []); // if server embeds comments
      })
      .catch(console.error)
      .finally(()=>setLoading(false));
  }, [id]);

  const postComment = async () => {
    if (!user) return toast.error('You must be logged in to comment');
    if (!commentText.trim()) return;
    try {
      const payload = { userName: user.displayName || user.email, userPhoto: user.photoURL || '', text: commentText };
      // Endpoint on server: POST /api/books/:id/comments
      await apiPrivate.post(`/books/${id}/comments`, payload);
      toast.success('Comment added');
      setCommentText('');
      // refresh comments
      const res = await apiPublic.get(`/books/${id}`);
      setComments(res.data.comments || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to add comment');
    }
  };

  if (loading) return <Spinner />;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="col-span-1">
        <img src={book.coverImage} alt={book.title} className="w-full h-auto rounded" />
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Author: {book.author}</h3>
          <p>Genre: {book.genre}</p>
          <p>Rating: {book.rating}</p>
        </div>
      </div>

      <div className="md:col-span-2">
        <h2 className="text-2xl">{book.title}</h2>
        <p className="mt-4">{book.summary}</p>

        <div className="mt-6">
          <h3 className="text-xl">Comments</h3>
          {user ? (
            <div className="mt-3">
              <textarea className="textarea textarea-bordered w-full" value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Add your comment" />
              <button className="btn mt-2" onClick={postComment}>Post Comment</button>
            </div>
          ) : (
            <p className="mt-2"> <Link to="/login" className="link">Login</Link> to comment.</p>
          )}

          <div className="mt-4 space-y-3">
            {comments.length === 0 && <p>No comments yet.</p>}
            {comments.map((c, i) => (
              <div key={i} className="p-3 border rounded">
                <div className="flex items-center gap-3">
                  {c.userPhoto ? <img src={c.userPhoto} alt={c.userName} className="w-9 h-9 rounded-full" /> : <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center">{(c.userName||'U')[0]}</div>}
                  <div>
                    <div className="font-medium">{c.userName}</div>
                    <div className="text-sm">{c.text}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Link to={`/update-book/${book._id}`} className="btn btn-outline mr-2">Edit</Link>
          <Link to="/all-books" className="btn">Back</Link>
        </div>
      </div>
    </div>
  );
}

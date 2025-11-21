import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import apiPrivate from '../api/axios';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';

export default function MyBooks(){
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    if (!user) return;
    setLoading(true);
    apiPrivate.get(`/books/my/books?email=${user.email}`).then(res => setBooks(res.data)).catch(console.error)
      .finally(()=>setLoading(false));
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this book?')) return;
    try {
      await apiPrivate.delete(`/books/${id}`);
      setBooks(prev => prev.filter(b => b._id !== id));
      toast.success('Book deleted');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <h2 className="text-2xl mb-4">My Books</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead><tr><th>Cover</th><th>Title</th><th>Genre</th><th>Rating</th><th>Actions</th></tr></thead>
          <tbody>
            {books.map(b => (
              <tr key={b._id}>
                <td><img src={b.coverImage} alt={b.title} className="w-20 h-28 object-cover" /></td>
                <td>{b.title}</td>
                <td>{b.genre}</td>
                <td>{b.rating}</td>
                <td>
                  <Link to={`/update-book/${b._id}`} className="btn btn-xs btn-outline mr-2">Update</Link>
                  <button onClick={() => handleDelete(b._id)} className="btn btn-xs btn-error">Delete</button>
                </td>
              </tr>
            ))}
            {books.length === 0 && <tr><td colSpan="5" className="text-center">No books added yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

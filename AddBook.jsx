import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { apiPrivate } from '../api/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function AddBook(){
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', author: '', genre: '', rating: 3, summary: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error('Please provide a cover image');
    setLoading(true);
    try {
      // upload to imgbb
      const data = new FormData();
      data.append('image', file);
      const key = import.meta.env.VITE_IMGBB_KEY;
      const imgbbRes = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
        method: 'POST',
        body: data
      });
      const imgbbJson = await imgbbRes.json();
      if (!imgbbJson.success) throw new Error('Image upload failed');

      const payload = {
        ...form,
        coverImage: imgbbJson.data.url,
        userEmail: user.email,
        userName: user.displayName || user.email
      };

      await apiPrivate.post('/books', payload);
      toast.success('Book added successfully');
      navigate('/my-books');
    } catch (err) {
      console.error(err);
      toast.error('Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl mb-4">Add Book</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="input input-bordered w-full" required placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <input className="input input-bordered w-full" required placeholder="Author" value={form.author} onChange={e=>setForm({...form, author:e.target.value})} />
        <input className="input input-bordered w-full" placeholder="Genre" value={form.genre} onChange={e=>setForm({...form, genre:e.target.value})} />
        <input type="number" min="1" max="5" className="input input-bordered w-32" value={form.rating} onChange={e=>setForm({...form, rating:Number(e.target.value)})} />
        <textarea className="textarea textarea-bordered w-full" placeholder="Summary" value={form.summary} onChange={e=>setForm({...form, summary:e.target.value})} />
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
        <button type="submit" className="btn" disabled={loading}>{loading ? 'Saving...' : 'Add Book'}</button>
      </form>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiPrivate, { apiPublic } from '../api/axios';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';

export default function UpdateBook(){
  const { id } = useParams();
  const nav = useNavigate();
  const [book, setBook] = useState(null);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(()=>{
    apiPublic.get(`/books/${id}`).then(res => setBook(res.data)).catch(console.error);
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let coverImage = book.coverImage;
      if (file) {
        const fd = new FormData();
        fd.append('image', file);
        const imgbbRes = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`, { method: 'POST', body: fd });
        const json = await imgbbRes.json();
        if (!json.success) throw new Error('Image upload failed');
        coverImage = json.data.url;
      }
      const payload = { ...book, coverImage };
      await apiPrivate.put(`/books/${id}`, payload);
      toast.success('Book updated');
      nav('/my-books');
    } catch (err) {
      console.error(err);
      toast.error('Update failed');
    } finally { setSaving(false); }
  };

  if (!book) return <Spinner />;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl mb-4">Update Book</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="input input-bordered w-full" value={book.title} onChange={e=>setBook({...book, title:e.target.value})} />
        <input className="input input-bordered w-full" value={book.author} onChange={e=>setBook({...book, author:e.target.value})} />
        <input className="input input-bordered w-full" value={book.genre} onChange={e=>setBook({...book, genre:e.target.value})} />
        <input type="number" min="1" max="5" className="input input-bordered w-32" value={book.rating} onChange={e=>setBook({...book, rating:Number(e.target.value)})} />
        <textarea className="textarea textarea-bordered w-full" value={book.summary} onChange={e=>setBook({...book, summary:e.target.value})} />
        <div>
          <p>Current Cover:</p>
          <img src={book.coverImage} className="w-40 h-56 object-cover my-2" />
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
        </div>
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
      </form>
    </div>
  );
}

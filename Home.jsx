import React, { useEffect, useState } from 'react';
import apiPublic from '../api/axios';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiPublic.get('/books')
      .then(res => {
        setBooks(res.data.slice(0, 6));
      })
      .catch(console.error)
      .finally(()=>setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      <section className="rounded-lg p-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold">Book Haven</h1>
            <p className="mt-2 max-w-xl">A digital library to explore, add and manage your favorite books.</p>
            <div className="mt-4">
              <Link to="/all-books" className="btn btn-primary mr-2">All Books</Link>
              <Link to="/add-book" className="btn btn-ghost">Create Book</Link>
            </div>
          </div>
          <div className="hidden md:block">
            <img src="/books-banner.png" alt="Books" className="w-96 h-56 object-cover rounded" />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl mb-4">Latest Books</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {books.map(b => (
            <div key={b._id} className="card bg-base-100 shadow">
              <figure><img src={b.coverImage} className="h-56 w-full object-cover" alt={b.title} /></figure>
              <div className="card-body">
                <h3 className="card-title">{b.title}</h3>
                <p className="text-sm">By {b.author}</p>
                <div className="card-actions justify-end">
                  <Link to={`/book/${b._id}`} className="btn btn-sm btn-outline">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl mb-4">Top Genres</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 border rounded">Fantasy</div>
          <div className="p-4 border rounded">Mystery</div>
          <div className="p-4 border rounded">Non-Fiction</div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl mb-4">Book of the Week</h2>
        <div className="p-4 border rounded flex gap-4 items-center">
          <img src="/book-of-week.png" alt="book" className="w-48 h-32 object-cover rounded"/>
          <div>
            <h3 className="text-xl">Featured Book Title</h3>
            <p className="mt-2">An engaging blurb highlighting the feature of the week.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

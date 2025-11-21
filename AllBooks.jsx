import React, { useEffect, useState } from 'react';
import apiPublic from '../api/axios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';

export default function AllBooks() {
  const [books, setBooks] = useState([]);
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setLoading(true);
    const q = sort ? `?sortBy=${sort}` : '';
    apiPublic.get(`/books${q}`).then(res => setBooks(res.data)).catch(console.error)
      .finally(()=>setLoading(false));
  }, [sort]);

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl">All Books</h2>
        <div>
          <label className="mr-2">Sort by Rating:</label>
          <select className="select select-bordered" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">None</option>
            <option value="rating_desc">High to Low</option>
            <option value="rating_asc">Low to High</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Rating</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {books.map(b => (
              <tr key={b._id}>
                <td><img src={b.coverImage} alt={b.title} className="w-20 h-28 object-cover" /></td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.genre}</td>
                <td>{b.rating}</td>
                <td><Link to={`/book/${b._id}`} className="btn btn-xs btn-outline">View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

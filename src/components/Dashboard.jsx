import React, { useState } from 'react';
import ProductCard from './ProductCard';

const products = [
  { id: 1, name: 'Red Shirt', category: 'Clothing', image: 'https://picsum.photos/id/1011/300/200' },
  { id: 2, name: 'Running Shoes', category: 'Footwear', image: 'https://picsum.photos/id/1003/300/200' },
  { id: 3, name: 'Wrist Watch', category: 'Accessories', image: 'https://picsum.photos/id/1015/300/200' },
  { id: 4, name: 'Blue Jeans', category: 'Clothing', image: 'https://picsum.photos/id/1020/300/200' },
  { id: 5, name: 'Sneakers', category: 'Footwear', image: 'https://picsum.photos/id/1025/300/200' },
  { id: 6, name: 'Handbag', category: 'Accessories', image: 'https://picsum.photos/id/1035/300/200' },
];

const categories = ['All', 'Clothing', 'Footwear', 'Accessories'];

export default function Dashboard({ hideHeader, hideSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: '', image: '' });

  const filteredProducts = products.filter(product => {
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-4 space-y-6">
      {/* Navbar */}
      {!hideHeader && (
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">E-Commerce Dashboard</h1>
          <button
            className="btn btn-primary"
            style={{marginLeft: 12, padding: '8px 18px', fontWeight: 600, fontSize: 16, borderRadius: 8}}
            onClick={() => setModalOpen(true)}
          >
            Add Product
          </button>
        </div>
      )}

      {/* Add Product Modal */}
      {modalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            boxShadow: '0 4px 16px rgba(60,60,120,0.13)',
            padding: '2rem 1.5rem',
            minWidth: 280,
            maxWidth: '90vw',
            position: 'relative',
            border: '2px solid #6366f1',
            animation: 'modalPop .3s cubic-bezier(.4,2,.6,1)'
          }}>
            <button onClick={() => setModalOpen(false)} style={{
              position: 'absolute',
              top: 10,
              right: 14,
              background: 'transparent',
              border: 'none',
              fontSize: 22,
              color: '#6366f1',
              cursor: 'pointer',
              fontWeight: 700
            }}>&times;</button>
            <h2 style={{fontSize: '1.2rem', fontWeight: 700, marginBottom: 16, color: '#3730a3', textAlign: 'center'}}>Add Product</h2>
            <input
              name="name"
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={handleInputChange}
              style={{marginBottom: 12, width: '100%', padding: 8, borderRadius: 6, border: '1px solid #c7d2fe'}}
            />
            <input
              name="category"
              type="text"
              placeholder="Category"
              value={newProduct.category}
              onChange={handleInputChange}
              style={{marginBottom: 12, width: '100%', padding: 8, borderRadius: 6, border: '1px solid #c7d2fe'}}
            />
            <input
              name="image"
              type="file"
              accept="image/*"
              onChange={e => setNewProduct(prev => ({ ...prev, image: e.target.files[0] }))}
              style={{marginBottom: 18, width: '100%', padding: 8, borderRadius: 6, border: '1px solid #c7d2fe', background: '#f1f5f9'}}
            />
            <button
              style={{width: '100%', background: '#6366f1', color: '#fff', padding: '10px 0', borderRadius: 8, fontWeight: 600, fontSize: 16, border: 'none', boxShadow: '0 2px 8px #6366f133', letterSpacing: 1}}
              onClick={() => setModalOpen(false)}
            >
              Save Product
            </button>
          </div>
          <style>{`
            @keyframes modalPop {
              0% { transform: scale(0.8) translateY(40px); opacity: 0; }
              100% { transform: scale(1) translateY(0); opacity: 1; }
            }
          `}</style>
        </div>
      )}

      {/* Search & Filter */}
      {!hideSearch && (
        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Search products..."
            className="input input-bordered w-full max-w-xs"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="select select-bordered"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filteredProducts.length === 0 && (
          <p className="text-gray-500 col-span-full text-center">No products found.</p>
        )}
      </div>
    </div>
  );
}


import React, { useState } from 'react';

interface HeaderProps {
  onSearch: (query: string) => void;
  isSearching: boolean;
}

const Header: React.FC<HeaderProps> = ({ onSearch, isSearching }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
        <h1 className="text-3xl font-bold text-blue-600 sm:text-4xl">
          AI-Powered Style Store
        </h1>
        <p className="mt-2 text-gray-600">
          Use our AI search or chatbot to find exactly what you need!
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex justify-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., 'show me red shoes under $100'"
            className="w-full max-w-lg px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            disabled={isSearching}
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition disabled:bg-blue-400 disabled:cursor-not-allowed"
            disabled={isSearching}
          >
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;

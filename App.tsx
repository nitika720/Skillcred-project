
import React, { useState } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ChatWidget from './components/ChatWidget';
import { getSearchResults } from './services/geminiService';
import { INITIAL_PRODUCTS } from './constants';
import type { Product } from './types';

const App: React.FC = () => {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [highlightedProducts, setHighlightedProducts] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    if (!query) return;

    setIsSearching(true);
    setSearchError(null);
    setHighlightedProducts([]);

    try {
      const matchedNames = await getSearchResults(query, products);
      if (matchedNames.length > 0) {
        setHighlightedProducts(matchedNames);
      } else {
        // You might want to show a more integrated message in the UI
        alert("Sorry, no products matched your search.");
      }
    } catch (error) {
      console.error("Search failed:", error);
      setSearchError("There was an issue with the AI search. Please try a different query.");
      // Or show an alert
      alert("There was an issue with the AI search. Please try a different query.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header onSearch={handleSearch} isSearching={isSearching} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {searchError && <p className="text-center text-red-500 mb-4">{searchError}</p>}
        <ProductGrid products={products} highlightedProducts={highlightedProducts} />
      </main>
      <ChatWidget allProducts={products} />
    </div>
  );
};

export default App;

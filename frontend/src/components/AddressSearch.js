import React, { useState, useEffect, useRef } from 'react';
import './AddressSearch.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

function AddressSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const searchTimeoutRef = useRef(null);
  const resultsRef = useRef(null);
  const inputRef = useRef(null);
  const isSelectingRef = useRef(false);

  useEffect(() => {
    // Handle clicks outside the search component
    const handleClickOutside = (event) => {
      if (
        resultsRef.current &&
        !resultsRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    // Don't trigger search if user just selected a result
    if (isSelectingRef.current) {
      isSelectingRef.current = false;
      return;
    }

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Reset error state
    setError(null);

    // Don't search if query is too short
    if (query.trim().length < 3) {
      setResults([]);
      setLoading(false);
      setShowResults(false);
      return;
    }

    // Debounce search requests
    setLoading(true);
    searchTimeoutRef.current = setTimeout(() => {
      performSearch(query.trim());
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query]);

  const performSearch = async (searchQuery) => {
    // Don't perform search if we're in the middle of selecting
    if (isSelectingRef.current) {
      setLoading(false);
      return;
    }

    try {
      const encodedQuery = encodeURIComponent(searchQuery);
      const response = await fetch(`${API_BASE_URL}/search/${encodedQuery}`);

      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setResults(data);
      // Only show results if we have data or if we want to show "no results" message
      if (data.length > 0) {
        setShowResults(true);
      } else {
        // Only show "no results" if query looks like a search (not a formatted selection)
        const looksLikeFormattedSelection = /^[^,]+, \d+ [A-ZÆØÅ]+$/i.test(searchQuery);
        setShowResults(!looksLikeFormattedSelection);
      }
      setError(null);
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search addresses. Please try again.');
      setResults([]);
      setShowResults(false);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleResultClick = (address) => {
    isSelectingRef.current = true;
    const formattedAddress = `${address.street}, ${address.postNumber} ${address.city}`;
    setQuery(formattedAddress);
    setShowResults(false);
    setResults([]);
    setError(null);
    setLoading(false);
  };

  const handleInputFocus = () => {
    if (results.length > 0) {
      setShowResults(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowResults(false);
    }
  };

  return (
    <div className="AddressSearch">
      <div className="search-container">
        <label htmlFor="address-search" className="search-label">
          Search for an address
        </label>
        <div className="input-wrapper">
          <input
            id="address-search"
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Type at least 3 characters..."
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            aria-label="Address search"
            aria-autocomplete="list"
            aria-controls="address-results"
            aria-haspopup="listbox"
          />
          {loading && <span className="loading-indicator" aria-label="Loading">...</span>}
        </div>
        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}
        {query.trim().length > 0 && query.trim().length < 3 && (
          <div className="hint-message">
            Type at least 3 characters to search
          </div>
        )}
      </div>
      {showResults && results.length > 0 && (
        <div ref={resultsRef} id="address-results" className="results-container" role="listbox">
          {results.map((address, index) => (
            <div
              key={`${address.street}-${address.postNumber}-${address.city}-${index}`}
              className="result-item"
              onClick={() => handleResultClick(address)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleResultClick(address);
                }
              }}
              role="option"
              aria-selected="false"
              tabIndex={0}
            >
              <div className="result-street">{address.street}</div>
              <div className="result-location">
                {address.postNumber} {address.city}
              </div>
            </div>
          ))}
        </div>
      )}
      {showResults && results.length === 0 && query.trim().length >= 3 && !loading && (
        <div className="no-results" role="status">
          No addresses found
        </div>
      )}
    </div>
  );
}

export default AddressSearch;

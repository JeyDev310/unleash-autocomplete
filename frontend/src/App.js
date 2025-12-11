import React from 'react';
import './App.css';
import AddressSearch from './components/AddressSearch';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Norwegian Address Autocomplete</h1>
        <p className="App-subtitle">Search for street addresses in Norway</p>
      </header>
      <main className="App-main">
        <AddressSearch />
      </main>
    </div>
  );
}

export default App;

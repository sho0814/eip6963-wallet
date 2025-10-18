// src/App.tsx
import React from 'react';
import WalletConnector from './components/WalletConnector';

const App: React.FC = () => {
  return (
    <div className="App">
      <h1>웹앱 DApp</h1>
      <WalletConnector />
    </div>
  );
};

export default App;
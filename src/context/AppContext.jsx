import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

const CHAINS = [
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'arbitrum', name: 'Arbitrum', symbol: 'ARB' },
  { id: 'polygon', name: 'Polygon', symbol: 'MATIC' },
  { id: 'base', name: 'Base', symbol: 'BASE' },
  { id: 'avalanche', name: 'Avalanche', symbol: 'AVAX' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'aptos', name: 'Aptos', symbol: 'APT' },
];

const STABLECOINS = [
  { id: 'usdc', name: 'USD Coin', symbol: 'USDC', color: 'bg-blue-500' },
  { id: 'eurc', name: 'Euro Coin', symbol: 'EURC', color: 'bg-indigo-500' },
  { id: 'usyc', name: 'US Yield Coin', symbol: 'USYC', color: 'bg-emerald-500' },
];

const initialWallets = [
  {
    id: '1',
    name: 'Treasury Wallet',
    stablecoin: 'usdc',
    balance: 1250000,
    addresses: {
      ethereum: '0x1234...5678',
      arbitrum: '0xarb1...arb2',
      polygon: '0x9876...5432',
      base: '0xabcd...efgh',
      avalanche: '0xfedc...ba98',
      solana: 'ABC123...XYZ789',
      aptos: '0xapt1...apt2',
    },
    linkedBank: { name: 'Chase Business', last4: '4532' },
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Operations Wallet',
    stablecoin: 'usdc',
    balance: 75000,
    addresses: {
      ethereum: '0x2345...6789',
      arbitrum: '0xarb3...arb4',
      polygon: '0xpoly...1234',
      base: '0xbcde...fghi',
      avalanche: '0xavax...5678',
    },
    linkedBank: null,
    createdAt: '2024-02-01',
  },
  {
    id: '3',
    name: 'Euro Holdings',
    stablecoin: 'eurc',
    balance: 500000,
    addresses: {
      ethereum: '0x3456...7890',
      arbitrum: '0xarb5...arb6',
      polygon: '0xcdef...ghij',
      base: '0xbase...euro',
      avalanche: '0xavax...euro',
    },
    linkedBank: { name: 'Deutsche Bank', last4: '7891' },
    createdAt: '2024-02-10',
  },
];

const initialUsers = [
  { id: '1', name: 'John Doe', email: 'john@company.com', role: 'admin' },
  { id: '2', name: 'Jane Smith', email: 'jane@company.com', role: 'operator' },
  { id: '3', name: 'Bob Wilson', email: 'bob@company.com', role: 'viewer' },
];

const initialPolicies = [
  {
    id: '1',
    name: 'Transfer Approval',
    description: 'Require approval for transfers over $10,000',
    enabled: true,
    threshold: 10000,
    approvers: ['1', '2'],
  },
  {
    id: '2',
    name: 'Mint/Burn Approval',
    description: 'Require admin approval for all mint/burn operations',
    enabled: true,
    approvers: ['1'],
  },
];

export function AppProvider({ children }) {
  const [wallets, setWallets] = useState(initialWallets);
  const [users, setUsers] = useState(initialUsers);
  const [policies, setPolicies] = useState(initialPolicies);
  const [transactions, setTransactions] = useState([]);

  const addWallet = (wallet) => {
    const newWallet = {
      ...wallet,
      id: Date.now().toString(),
      balance: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setWallets([...wallets, newWallet]);
    return newWallet;
  };

  const updateWallet = (id, updates) => {
    setWallets(wallets.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const addTransaction = (tx) => {
    const newTx = {
      ...tx,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      status: 'pending',
    };
    setTransactions([newTx, ...transactions]);
    return newTx;
  };

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now().toString(),
    };
    setUsers([...users, newUser]);
    return newUser;
  };

  const updateUser = (id, updates) => {
    setUsers(users.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const updatePolicy = (id, updates) => {
    setPolicies(policies.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  return (
    <AppContext.Provider value={{
      chains: CHAINS,
      stablecoins: STABLECOINS,
      wallets,
      users,
      policies,
      transactions,
      addWallet,
      updateWallet,
      addTransaction,
      addUser,
      updateUser,
      deleteUser,
      updatePolicy,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Plus,
  Wallet,
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Check,
  Building2
} from 'lucide-react';
import {
  EthereumIcon,
  ArbitrumIcon,
  PolygonIcon,
  BaseIcon,
  AvalancheIcon,
  SolanaIcon,
  AptosIcon,
  USDCIcon,
  EURCIcon,
  USYCIcon,
} from '../components/Icons';

const EVM_CHAINS = [
  { id: 'ethereum', name: 'Ethereum', Icon: EthereumIcon },
  { id: 'arbitrum', name: 'Arbitrum', Icon: ArbitrumIcon },
  { id: 'polygon', name: 'Polygon', Icon: PolygonIcon },
  { id: 'base', name: 'Base', Icon: BaseIcon },
  { id: 'avalanche', name: 'Avalanche', Icon: AvalancheIcon },
];

const NON_EVM_CHAINS = [
  { id: 'solana', name: 'Solana', Icon: SolanaIcon },
  { id: 'aptos', name: 'Aptos', Icon: AptosIcon },
];

const STABLECOIN_ICONS = {
  usdc: USDCIcon,
  eurc: EURCIcon,
  usyc: USYCIcon,
};

function CreateWalletModal({ isOpen, onClose }) {
  const { stablecoins, addWallet } = useApp();
  const [name, setName] = useState('');
  const [stablecoin, setStablecoin] = useState('usdc');
  const [evmSelected, setEvmSelected] = useState(true);
  const [selectedNonEvmChains, setSelectedNonEvmChains] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const addresses = {};

    // Add EVM chain addresses
    if (evmSelected) {
      EVM_CHAINS.forEach(chain => {
        addresses[chain.id] = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`;
      });
    }

    // Add non-EVM chain addresses
    selectedNonEvmChains.forEach(chainId => {
      if (chainId === 'solana') {
        addresses[chainId] = `${Math.random().toString(36).slice(2, 8).toUpperCase()}...${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      } else {
        addresses[chainId] = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`;
      }
    });

    addWallet({ name, stablecoin, addresses, linkedBank: null });
    setName('');
    setStablecoin('usdc');
    setEvmSelected(true);
    setSelectedNonEvmChains([]);
    onClose();
  };

  const toggleNonEvmChain = (chainId) => {
    if (selectedNonEvmChains.includes(chainId)) {
      setSelectedNonEvmChains(selectedNonEvmChains.filter(c => c !== chainId));
    } else {
      setSelectedNonEvmChains([...selectedNonEvmChains, chainId]);
    }
  };

  const hasSelectedChains = evmSelected || selectedNonEvmChains.length > 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Create New Wallet</h2>
          <p className="text-sm text-gray-500 mt-1">Set up a new wallet for your stablecoins</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Wallet Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Treasury Wallet"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stablecoin
            </label>
            <div className="grid grid-cols-3 gap-3">
              {stablecoins.map((coin) => {
                const IconComponent = STABLECOIN_ICONS[coin.id];
                return (
                  <button
                    key={coin.id}
                    type="button"
                    onClick={() => setStablecoin(coin.id)}
                    className={`
                      p-3 rounded-lg border-2 transition-all text-center
                      ${stablecoin === coin.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div className="w-8 h-8 mx-auto mb-2">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <span className="text-sm font-medium">{coin.symbol}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blockchain Networks
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Select which networks to generate deposit addresses for
            </p>

            <div className="space-y-3">
              {/* EVM Chains Group */}
              <button
                type="button"
                onClick={() => setEvmSelected(!evmSelected)}
                className={`
                  w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all
                  ${evmSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900">EVM</span>
                  <div className="flex -space-x-2">
                    {EVM_CHAINS.map(({ id, Icon }) => (
                      <div key={id} className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                        <Icon className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                </div>
                {evmSelected && (
                  <Check className="w-5 h-5 text-blue-500" />
                )}
              </button>

              {/* Non-EVM Chains */}
              {NON_EVM_CHAINS.map(({ id, name, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleNonEvmChain(id)}
                  className={`
                    w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all
                    ${selectedNonEvmChains.includes(id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">{name}</span>
                    <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  {selectedNonEvmChains.includes(id) && (
                    <Check className="w-5 h-5 text-blue-500" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name || !hasSelectedChains}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Wallet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function WalletCard({ wallet }) {
  const { stablecoins } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(null);

  const stablecoin = stablecoins.find(s => s.id === wallet.stablecoin);
  const StablecoinIcon = STABLECOIN_ICONS[wallet.stablecoin];

  // Separate EVM and non-EVM addresses
  const evmChainIds = EVM_CHAINS.map(c => c.id);
  const evmAddresses = Object.entries(wallet.addresses).filter(([chainId]) => evmChainIds.includes(chainId));
  const nonEvmAddresses = Object.entries(wallet.addresses).filter(([chainId]) => !evmChainIds.includes(chainId));

  // Get the first EVM address (they share the same address)
  const evmAddress = evmAddresses.length > 0 ? evmAddresses[0][1] : null;
  // Get which EVM chains are present
  const presentEvmChains = EVM_CHAINS.filter(chain => wallet.addresses[chain.id]);

  const copyAddress = (key, address) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(key);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const formatBalance = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  // Count unique network groups (EVM counts as 1, plus each non-EVM chain)
  const networkCount = (evmAddresses.length > 0 ? 1 : 0) + nonEvmAddresses.length;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10">
              {StablecoinIcon && <StablecoinIcon className="w-10 h-10" />}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{wallet.name}</h3>
              <p className="text-sm text-gray-500">{stablecoin?.symbol}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-900">{formatBalance(wallet.balance)}</p>
            <p className="text-xs text-gray-500">Balance</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Wallet className="w-4 h-4" />
            <span>{networkCount} network{networkCount !== 1 ? 's' : ''}</span>
          </div>
          {wallet.linkedBank && (
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Building2 className="w-4 h-4" />
              <span>{wallet.linkedBank.name} ****{wallet.linkedBank.last4}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Hide addresses
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              View addresses
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="border-t border-gray-200 bg-gray-50 p-5 space-y-3">
          {/* EVM Chains - merged into single row */}
          {evmAddress && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700">EVM</span>
                <div className="flex -space-x-2">
                  {presentEvmChains.map(({ id, Icon }) => (
                    <div key={id} className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <code className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                  {evmAddress}
                </code>
                <button
                  onClick={() => copyAddress('evm', evmAddress)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded"
                >
                  {copiedAddress === 'evm' ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Non-EVM Chains - separate rows */}
          {nonEvmAddresses.map(([chainId, address]) => {
            const chain = NON_EVM_CHAINS.find(c => c.id === chainId);
            if (!chain) return null;
            const { Icon } = chain;
            return (
              <div key={chainId} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700">{chain.name}</span>
                  <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <code className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                    {address}
                  </code>
                  <button
                    onClick={() => copyAddress(chainId, address)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded"
                  >
                    {copiedAddress === chainId ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Wallets() {
  const { wallets, stablecoins } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStablecoin, setFilterStablecoin] = useState('all');

  const filteredWallets = filterStablecoin === 'all'
    ? wallets
    : wallets.filter(w => w.stablecoin === filterStablecoin);

  const totalBalance = wallets.reduce((sum, w) => sum + w.balance, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Wallets</h1>
          <p className="text-gray-500">Manage your stablecoin wallets across multiple chains</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create Wallet
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total Balance</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            ${totalBalance.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Active Wallets</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{wallets.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Networks</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">7</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500">Filter:</span>
        <button
          onClick={() => setFilterStablecoin('all')}
          className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
            filterStablecoin === 'all'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {stablecoins.map((coin) => {
          const IconComponent = STABLECOIN_ICONS[coin.id];
          return (
            <button
              key={coin.id}
              onClick={() => setFilterStablecoin(coin.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-full transition-colors ${
                filterStablecoin === coin.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <IconComponent className="w-4 h-4" />
              {coin.symbol}
            </button>
          );
        })}
      </div>

      {/* Wallet list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredWallets.map((wallet) => (
          <WalletCard key={wallet.id} wallet={wallet} />
        ))}
      </div>

      {filteredWallets.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Wallet className="w-12 h-12 text-gray-400 mx-auto" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">No wallets found</h3>
          <p className="mt-2 text-gray-500">Create a wallet to get started</p>
        </div>
      )}

      <CreateWalletModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
}

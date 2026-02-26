import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowDownUp,
  RefreshCw,
  Info,
  Check,
  Loader2,
  TrendingUp,
  Clock
} from 'lucide-react';

const exchangeRates = {
  'usdc-eurc': 0.92,
  'eurc-usdc': 1.09,
  'usdc-usyc': 1.0,
  'usyc-usdc': 1.0,
  'eurc-usyc': 1.09,
  'usyc-eurc': 0.92,
};

const recentSwaps = [
  {
    id: '1',
    from: 'USDC',
    to: 'EURC',
    fromAmount: 10000,
    toAmount: 9200,
    rate: 0.92,
    timestamp: '2024-02-25T14:30:00Z',
    status: 'completed',
  },
  {
    id: '2',
    from: 'EURC',
    to: 'USDC',
    fromAmount: 5000,
    toAmount: 5450,
    rate: 1.09,
    timestamp: '2024-02-24T10:15:00Z',
    status: 'completed',
  },
  {
    id: '3',
    from: 'USDC',
    to: 'USYC',
    fromAmount: 25000,
    toAmount: 25000,
    rate: 1.0,
    timestamp: '2024-02-23T16:45:00Z',
    status: 'completed',
  },
];

export default function Swap() {
  const { wallets, stablecoins, updateWallet, addTransaction } = useApp();
  const [fromCoin, setFromCoin] = useState('usdc');
  const [toCoin, setToCoin] = useState('eurc');
  const [fromAmount, setFromAmount] = useState('');
  const [selectedWallet, setSelectedWallet] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [slippage, setSlippage] = useState('0.5');

  const fromStablecoin = stablecoins.find(s => s.id === fromCoin);
  const toStablecoin = stablecoins.find(s => s.id === toCoin);
  const wallet = wallets.find(w => w.id === selectedWallet);

  const rate = exchangeRates[`${fromCoin}-${toCoin}`] || 1;
  const toAmount = fromAmount ? (parseFloat(fromAmount) * rate).toFixed(2) : '';

  const eligibleWallets = wallets.filter(w => w.stablecoin === fromCoin);

  const handleSwapDirection = () => {
    const tempFrom = fromCoin;
    setFromCoin(toCoin);
    setToCoin(tempFrom);
    setFromAmount('');
    setSelectedWallet('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In a real app, we'd update wallet balances properly
    addTransaction({
      type: 'swap',
      fromCoin: fromCoin.toUpperCase(),
      toCoin: toCoin.toUpperCase(),
      fromAmount: parseFloat(fromAmount),
      toAmount: parseFloat(toAmount),
      rate,
      walletId: selectedWallet,
    });

    setIsProcessing(false);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
      setFromAmount('');
    }, 3000);
  };

  const formatCurrency = (value, symbol = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">StableFX</h1>
        <p className="text-gray-500">Swap between stablecoins at competitive rates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Swap Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Swap</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <RefreshCw className="w-4 h-4" />
                Live rates
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* From */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">From</span>
                  {wallet && (
                    <span className="text-sm text-gray-500">
                      Balance: {formatCurrency(wallet.balance)} {fromStablecoin?.symbol}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    className="flex-1 bg-transparent text-2xl font-semibold text-gray-900 outline-none"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                  <div className="flex items-center gap-3">
                    <select
                      value={fromCoin}
                      onChange={(e) => {
                        setFromCoin(e.target.value);
                        setSelectedWallet('');
                        if (e.target.value === toCoin) {
                          setToCoin(fromCoin);
                        }
                      }}
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg font-medium"
                    >
                      {stablecoins.map((coin) => (
                        <option key={coin.id} value={coin.id}>
                          {coin.symbol}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {wallet && parseFloat(fromAmount) > wallet.balance && (
                  <p className="text-sm text-red-600 mt-2">Insufficient balance</p>
                )}
              </div>

              {/* Swap Button */}
              <div className="flex justify-center -my-2 relative z-10">
                <button
                  type="button"
                  onClick={handleSwapDirection}
                  className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
                >
                  <ArrowDownUp className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* To */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">To</span>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="text"
                    value={toAmount}
                    readOnly
                    className="flex-1 bg-transparent text-2xl font-semibold text-gray-900 outline-none"
                    placeholder="0.00"
                  />
                  <div className="flex items-center gap-3">
                    <select
                      value={toCoin}
                      onChange={(e) => {
                        setToCoin(e.target.value);
                        if (e.target.value === fromCoin) {
                          setFromCoin(toCoin);
                        }
                      }}
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg font-medium"
                    >
                      {stablecoins
                        .filter(coin => coin.id !== fromCoin)
                        .map((coin) => (
                          <option key={coin.id} value={coin.id}>
                            {coin.symbol}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Wallet Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Source Wallet
                </label>
                <select
                  value={selectedWallet}
                  onChange={(e) => setSelectedWallet(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select a {fromStablecoin?.symbol} wallet</option>
                  {eligibleWallets.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name} ({formatCurrency(w.balance)} {fromStablecoin?.symbol})
                    </option>
                  ))}
                </select>
                {eligibleWallets.length === 0 && (
                  <p className="text-sm text-amber-600 mt-1">
                    No wallets with {fromStablecoin?.symbol} available
                  </p>
                )}
              </div>

              {/* Rate Info */}
              {fromAmount && (
                <div className="bg-blue-50 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Exchange Rate</span>
                    <span className="font-medium">
                      1 {fromStablecoin?.symbol} = {rate} {toStablecoin?.symbol}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Slippage Tolerance</span>
                    <div className="flex items-center gap-1">
                      {['0.1', '0.5', '1.0'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlippage(s)}
                          className={`px-2 py-1 text-xs rounded ${
                            slippage === s
                              ? 'bg-blue-600 text-white'
                              : 'bg-white text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {s}%
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Fee</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="border-t border-blue-200 pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700 font-medium">You Receive</span>
                      <span className="text-lg font-semibold text-gray-900">
                        {formatCurrency(parseFloat(toAmount))} {toStablecoin?.symbol}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={
                  !selectedWallet ||
                  !fromAmount ||
                  isProcessing ||
                  (parseFloat(fromAmount) > (wallet?.balance || 0))
                }
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Swapping...
                  </>
                ) : showSuccess ? (
                  <>
                    <Check className="w-5 h-5" />
                    Swap Complete!
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5" />
                    Swap
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Current Rates */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Current Rates
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">USDC/EURC</span>
                <span className="font-medium">0.92</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">EURC/USDC</span>
                <span className="font-medium">1.09</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">USDC/USYC</span>
                <span className="font-medium">1.00</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">EURC/USYC</span>
                <span className="font-medium">1.09</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
              <Info className="w-4 h-4" />
              Rates update in real-time
            </div>
          </div>

          {/* Recent Swaps */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recent Swaps
              </h3>
            </div>
            <div className="divide-y divide-gray-100">
              {recentSwaps.map((swap) => (
                <div key={swap.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{swap.from}</span>
                      <ArrowDownUp className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium">{swap.to}</span>
                    </div>
                    <Check className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
                    <span>{formatCurrency(swap.fromAmount)} → {formatCurrency(swap.toAmount)}</span>
                    <span>{formatDate(swap.timestamp)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

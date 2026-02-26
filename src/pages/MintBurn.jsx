import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Building2,
  Plus,
  Check,
  AlertCircle,
  Loader2,
  X
} from 'lucide-react';

function LinkBankModal({ isOpen, onClose, onLink }) {
  const [step, setStep] = useState(1);
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');
  const [isLinking, setIsLinking] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLinking(true);
    // Simulate bank verification
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLinking(false);
    setStep(2);
  };

  const handleComplete = () => {
    onLink({
      name: bankName,
      last4: accountNumber.slice(-4),
    });
    setStep(1);
    setBankName('');
    setAccountNumber('');
    setRoutingNumber('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Link Bank Account</h2>
            <p className="text-sm text-gray-500 mt-1">Connect your bank for mint/burn operations</p>
          </div>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank Name
              </label>
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Chase Bank"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Number
              </label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter account number"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Routing Number
              </label>
              <input
                type="text"
                value={routingNumber}
                onChange={(e) => setRoutingNumber(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter routing number"
                required
              />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                Bank account verification may take 1-2 business days. A test deposit will be made to verify ownership.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLinking}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLinking ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Link Account'
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Bank Account Linked!</h3>
            <p className="text-sm text-gray-500 mt-2">
              {bankName} ending in {accountNumber.slice(-4)} has been successfully linked.
            </p>
            <button
              onClick={handleComplete}
              className="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MintBurn() {
  const { wallets, updateWallet, addTransaction } = useApp();
  const [mode, setMode] = useState('mint');
  const [selectedWallet, setSelectedWallet] = useState('');
  const [amount, setAmount] = useState('');
  const [showBankModal, setShowBankModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const usdcWallets = wallets.filter(w => w.stablecoin === 'usdc');
  const wallet = wallets.find(w => w.id === selectedWallet);

  const handleLinkBank = (bankInfo) => {
    if (selectedWallet) {
      updateWallet(selectedWallet, { linkedBank: bankInfo });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const numAmount = parseFloat(amount);
    if (wallet) {
      updateWallet(wallet.id, {
        balance: mode === 'mint'
          ? wallet.balance + numAmount
          : wallet.balance - numAmount
      });
    }

    addTransaction({
      type: mode,
      amount: numAmount,
      walletId: selectedWallet,
      walletName: wallet?.name,
      status: 'completed',
    });

    setIsProcessing(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setAmount('');
    }, 3000);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mint / Burn USDC</h1>
        <p className="text-gray-500">Convert between USD and USDC through your connected bank account</p>
      </div>

      {/* Mode Toggle */}
      <div className="bg-white rounded-xl border border-gray-200 p-1.5 inline-flex gap-1">
        <button
          onClick={() => setMode('mint')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors ${
            mode === 'mint'
              ? 'bg-green-100 text-green-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ArrowDownCircle className="w-5 h-5" />
          Mint USDC
        </button>
        <button
          onClick={() => setMode('burn')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors ${
            mode === 'burn'
              ? 'bg-red-100 text-red-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ArrowUpCircle className="w-5 h-5" />
          Burn USDC
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Form */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {mode === 'mint' ? 'Mint USDC' : 'Burn USDC'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Wallet Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Wallet
              </label>
              <select
                value={selectedWallet}
                onChange={(e) => setSelectedWallet(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a USDC wallet</option>
                {usdcWallets.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name} ({formatCurrency(w.balance)})
                  </option>
                ))}
              </select>
            </div>

            {/* Bank Account */}
            {selectedWallet && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Account
                </label>
                {wallet?.linkedBank ? (
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Building2 className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{wallet.linkedBank.name}</p>
                        <p className="text-xs text-gray-500">****{wallet.linkedBank.last4}</p>
                      </div>
                    </div>
                    <Check className="w-5 h-5 text-green-500" />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowBankModal(true)}
                    className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    Link Bank Account
                  </button>
                )}
              </div>
            )}

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (USD)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-7 pr-16 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">USDC</span>
              </div>
              {mode === 'burn' && wallet && parseFloat(amount) > wallet.balance && (
                <p className="text-sm text-red-600 mt-1">
                  Insufficient balance. Maximum: {formatCurrency(wallet.balance)}
                </p>
              )}
            </div>

            {/* Quick amounts */}
            <div className="flex gap-2">
              {[1000, 5000, 10000, 50000].map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount.toString())}
                  className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  ${quickAmount.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Summary */}
            {amount && wallet?.linkedBank && (
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{mode === 'mint' ? 'From' : 'To'}</span>
                  <span className="font-medium">{wallet.linkedBank.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{mode === 'mint' ? 'To' : 'From'}</span>
                  <span className="font-medium">{wallet.name}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Amount</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(parseFloat(amount))}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={
                !selectedWallet ||
                !wallet?.linkedBank ||
                !amount ||
                isProcessing ||
                (mode === 'burn' && parseFloat(amount) > (wallet?.balance || 0))
              }
              className={`w-full py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                mode === 'mint'
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : showSuccess ? (
                <>
                  <Check className="w-5 h-5" />
                  Success!
                </>
              ) : (
                mode === 'mint' ? 'Mint USDC' : 'Burn USDC'
              )}
            </button>
          </form>
        </div>

        {/* Info Panel */}
        <div className="space-y-6">
          {/* How it works */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">How it works</h3>
            {mode === 'mint' ? (
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Initiate Transfer</p>
                    <p className="text-sm text-gray-500">USD is debited from your linked bank account</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Verification</p>
                    <p className="text-sm text-gray-500">Circle verifies the funds and compliance requirements</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Mint USDC</p>
                    <p className="text-sm text-gray-500">USDC is minted and deposited to your wallet</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-red-600">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Initiate Burn</p>
                    <p className="text-sm text-gray-500">USDC is debited from your wallet</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-red-600">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Verification</p>
                    <p className="text-sm text-gray-500">Circle verifies the burn request</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-red-600">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Receive USD</p>
                    <p className="text-sm text-gray-500">USD is credited to your linked bank account</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Fees */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Fees & Limits</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Transaction Fee</span>
                <span className="font-medium">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Minimum</span>
                <span className="font-medium">$100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Maximum</span>
                <span className="font-medium">$10,000,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Processing Time</span>
                <span className="font-medium">1-2 Business Days</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LinkBankModal
        isOpen={showBankModal}
        onClose={() => setShowBankModal(false)}
        onLink={handleLinkBank}
      />
    </div>
  );
}

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Send,
  Building2,
  Wallet,
  ArrowRight,
  Check,
  Loader2,
  Clock,
  Search,
  Filter
} from 'lucide-react';

const recentPayments = [
  {
    id: '1',
    type: 'fiat',
    recipient: 'Acme Corp',
    recipientDetail: 'Bank of America ****4521',
    amount: 25000,
    currency: 'USD',
    status: 'completed',
    timestamp: '2024-02-25T10:30:00Z',
  },
  {
    id: '2',
    type: 'crypto',
    recipient: '0x7a23...9f42',
    recipientDetail: 'Ethereum',
    amount: 5000,
    currency: 'USDC',
    status: 'completed',
    timestamp: '2024-02-24T15:45:00Z',
  },
  {
    id: '3',
    type: 'fiat',
    recipient: 'Global Trading Ltd',
    recipientDetail: 'Chase ****7892',
    amount: 150000,
    currency: 'USD',
    status: 'pending',
    timestamp: '2024-02-24T09:00:00Z',
  },
  {
    id: '4',
    type: 'crypto',
    recipient: 'ABC123...XYZ',
    recipientDetail: 'Solana',
    amount: 10000,
    currency: 'USDC',
    status: 'completed',
    timestamp: '2024-02-23T14:20:00Z',
  },
];

export default function Payments() {
  const { wallets, chains, addTransaction } = useApp();
  const [paymentType, setPaymentType] = useState('fiat');
  const [selectedWallet, setSelectedWallet] = useState('');
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Fiat payment fields
  const [recipientName, setRecipientName] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');

  // Crypto payment fields
  const [destinationAddress, setDestinationAddress] = useState('');
  const [destinationChain, setDestinationChain] = useState('ethereum');

  const wallet = wallets.find(w => w.id === selectedWallet);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    addTransaction({
      type: 'payment',
      paymentType,
      amount: parseFloat(amount),
      walletId: selectedWallet,
      recipient: paymentType === 'fiat' ? recipientName : destinationAddress,
    });

    setIsProcessing(false);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
      setAmount('');
      setRecipientName('');
      setBankName('');
      setAccountNumber('');
      setRoutingNumber('');
      setDestinationAddress('');
    }, 3000);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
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
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <p className="text-gray-500">Send payments via Circle Payments Network (CPN)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Payment Type Toggle */}
          <div className="bg-white rounded-xl border border-gray-200 p-1.5 inline-flex gap-1">
            <button
              onClick={() => setPaymentType('fiat')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors ${
                paymentType === 'fiat'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Building2 className="w-5 h-5" />
              Bank Transfer
            </button>
            <button
              onClick={() => setPaymentType('crypto')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors ${
                paymentType === 'crypto'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Wallet className="w-5 h-5" />
              Wallet Address
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {paymentType === 'fiat' ? 'Send to Bank Account' : 'Send to Wallet'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Source Wallet */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Wallet
                </label>
                <select
                  value={selectedWallet}
                  onChange={(e) => setSelectedWallet(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select a wallet</option>
                  {wallets.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name} ({formatCurrency(w.balance)})
                    </option>
                  ))}
                </select>
              </div>

              {/* Fiat Payment Fields */}
              {paymentType === 'fiat' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Recipient Name
                    </label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Company or individual name"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Account number"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Routing Number
                    </label>
                    <input
                      type="text"
                      value={routingNumber}
                      onChange={(e) => setRoutingNumber(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="9-digit routing number"
                      required
                    />
                  </div>
                </>
              )}

              {/* Crypto Payment Fields */}
              {paymentType === 'crypto' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination Chain
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {chains.map((chain) => (
                        <button
                          key={chain.id}
                          type="button"
                          onClick={() => setDestinationChain(chain.id)}
                          className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                            destinationChain === chain.id
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-lg">{chain.logo}</span>
                          <span className="text-sm font-medium">{chain.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination Address
                    </label>
                    <input
                      type="text"
                      value={destinationAddress}
                      onChange={(e) => setDestinationAddress(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono"
                      placeholder={destinationChain === 'solana' ? 'Solana address' : '0x...'}
                      required
                    />
                  </div>
                </>
              )}

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount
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
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                    {paymentType === 'fiat' ? 'USD' : 'USDC'}
                  </span>
                </div>
                {wallet && parseFloat(amount) > wallet.balance && (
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
              {amount && selectedWallet && (
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">From</div>
                    <div className="text-sm font-medium">{wallet?.name}</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">To</div>
                    <div className="text-sm font-medium">
                      {paymentType === 'fiat'
                        ? recipientName || 'Bank Account'
                        : `${destinationAddress.slice(0, 8)}...` || 'Wallet Address'
                      }
                    </div>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Total</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(parseFloat(amount))}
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
                  !amount ||
                  isProcessing ||
                  (parseFloat(amount) > (wallet?.balance || 0))
                }
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : showSuccess ? (
                  <>
                    <Check className="w-5 h-5" />
                    Payment Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Payment
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Recent Payments</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {recentPayments.map((payment) => (
              <div key={payment.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      payment.type === 'fiat' ? 'bg-blue-100' : 'bg-purple-100'
                    }`}>
                      {payment.type === 'fiat' ? (
                        <Building2 className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Wallet className="w-5 h-5 text-purple-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{payment.recipient}</p>
                      <p className="text-xs text-gray-500">{payment.recipientDetail}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      -{formatCurrency(payment.amount)}
                    </p>
                    <div className="flex items-center gap-1 justify-end mt-1">
                      {payment.status === 'completed' ? (
                        <Check className="w-3 h-3 text-green-500" />
                      ) : (
                        <Clock className="w-3 h-3 text-amber-500" />
                      )}
                      <span className={`text-xs ${
                        payment.status === 'completed' ? 'text-green-600' : 'text-amber-600'
                      }`}>
                        {payment.status}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">{formatDate(payment.timestamp)}</p>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All Payments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

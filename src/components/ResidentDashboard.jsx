import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  History, 
  Droplet, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Download 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

// Mock Data for Usage Chart
const usageData = [
  { month: 'Nov', consumption: 1200 },
  { month: 'Dec', consumption: 1900 },
  { month: 'Jan', consumption: 1500 },
  { month: 'Feb', consumption: 2100 },
  { month: 'Mar', consumption: 1800 },
  { month: 'Apr', consumption: 2400 },
];

// Mock Data for Statement History
const statementHistory = [
  { id: 'TXN-9082', date: 'May 10, 2026', type: 'M-Pesa Payment', amount: 2500, status: 'Paid' },
  { id: 'INV-4402', date: 'May 01, 2026', type: 'Water Bill Charges', amount: -2100, status: 'Settled' },
  { id: 'TXN-8811', date: 'Apr 12, 2026', type: 'M-Pesa Payment', amount: 1800, status: 'Paid' },
  { id: 'INV-4310', date: 'Apr 01, 2026', type: 'Water Bill Charges', amount: -1800, status: 'Settled' },
];

export default function ResidentPortal() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle | loading | success | error
  const [currentBalance, setCurrentBalance] = useState(350); // Kes 350 outstanding

  const handleMpesaPayment = (e) => {
    e.preventDefault();
    if (!phoneNumber || !amount) return;

    setPaymentStatus('loading');

    // Simulating M-Pesa STK Push response
    setTimeout(() => {
      // Simulate successful STK Push triggering 
      setPaymentStatus('success');
      setCurrentBalance((prev) => prev - parseFloat(amount));
      
      // Reset status after a few seconds
      setTimeout(() => {
        setPaymentStatus('idle');
        setAmount('');
      }, 4000);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b border-slate-200 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">Resident Portal</h1>
            <p className="text-slate-500">Manage your Community-Tap water account and payments.</p>
          </div>
          <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2">
            <Droplet className="w-4 h-4 fill-blue-500 stroke-blue-600" />
            Account Status: Active
          </div>
        </header>

        {/* Top Section: Dashboard Balance & M-Pesa Trigger */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Balance Dashboard Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Outstanding Balance</span>
                <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                  <Wallet className="w-5 h-5" />
                </div>
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900">
                {currentBalance >= 0 ? `KES ${currentBalance}` : `KES 0 (Cr ${Math.abs(currentBalance)})`}
              </h2>
              <p className="text-xs text-slate-400 mt-2">
                {currentBalance > 0 ? "Please clear outstanding bills to avoid disconnection." : "Your account is fully settled."}
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-center">
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="text-xs text-slate-400 block">Last Meter Reading</span>
                <span className="text-sm font-semibold text-slate-700">412.5 m³</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="text-xs text-slate-400 block">Rate per m³</span>
                <span className="text-sm font-semibold text-slate-700">KES 120</span>
              </div>
            </div>
          </div>

          {/* M-Pesa STK Push Payment Trigger */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white font-black text-xs tracking-tighter">
                m
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Lipa na M-Pesa</h3>
                <p className="text-xs text-slate-400">Instant STK Push dynamic bill payment</p>
              </div>
            </div>

            {paymentStatus === 'success' ? (
              <div className="h-[170px] bg-emerald-50 border border-emerald-100 rounded-xl flex flex-col items-center justify-center text-center p-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-2" />
                <h4 className="font-bold text-emerald-900">STK Push Initiated</h4>
                <p className="text-sm text-emerald-700 max-w-xs">Check your phone to enter your M-Pesa PIN and complete payment.</p>
              </div>
            ) : (
              <form onSubmit={handleMpesaPayment} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">M-Pesa Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="0712345678" 
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Amount (KES)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 1000" 
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={paymentStatus === 'loading'}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-medium py-3 px-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-emerald-600/10"
                >
                  {paymentStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending STK Push Request...
                    </>
                  ) : (
                    <>
                      <ArrowUpRight className="w-4 h-4" />
                      Pay via Lipa Na M-Pesa
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Section: Usage Analytics Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold text-slate-900">Consumption Trends</h3>
              <p className="text-xs text-slate-400">Monthly water utilization footprint in Litres (L)</p>
            </div>
            <span className="text-xs font-medium bg-slate-100 px-2.5 py-1 rounded-full text-slate-600">Last 6 Months</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold', color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="consumption" name="Litres" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorConsumption)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Section: Statement History & Receipts */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-slate-400" />
              <h3 className="font-semibold text-slate-900">Statement History</h3>
            </div>
            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium transition cursor-pointer">
              Export Full Ledger
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                  <th className="py-3 px-6">Transaction ID</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Description</th>
                  <th className="py-3 px-6">Amount</th>
                  <th className="py-3 px-6 text-center">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {statementHistory.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-4 px-6 font-mono font-medium text-xs text-slate-600">{row.id}</td>
                    <td className="py-4 px-6 text-slate-500">{row.date}</td>
                    <td className="py-4 px-6 font-medium text-slate-800">{row.type}</td>
                    <td className={`py-4 px-6 font-semibold ${row.amount > 0 ? 'text-emerald-600' : 'text-slate-700'}`}>
                      {row.amount > 0 ? `+ KES ${row.amount}` : `- KES ${Math.abs(row.amount)}`}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition inline-flex items-center justify-center cursor-pointer">
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
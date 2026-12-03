'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Users, CheckCircle, XCircle, Shield } from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/users')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setUsers(data.users || []);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-10 font-bold text-[#5D4037]">Loading users...</div>;
  }

  return (
    <div className="p-6 md:p-10 space-y-6 max-w-7xl mx-auto font-sans">
      <Link href="/admin" className="flex items-center text-[#5D4037] font-bold hover:underline gap-2 w-fit">
        <ArrowLeft size={18} /> Back to Admin Dashboard
      </Link>
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#5D4037] flex items-center gap-3">
            <Users className="text-[#C5A059]" /> User Records & Payments
          </h1>
          <p className="text-[#A1887F] mt-1">Total registered users: {users.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-[#C5A059]/20 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FDFBF7] border-b border-[#C5A059]/20 text-xs font-bold text-[#5D4037] uppercase tracking-wider">
                <th className="p-4">User Info</th>
                <th className="p-4">Role</th>
                <th className="p-4">Payment Status</th>
                <th className="p-4">Payment Details</th>
                <th className="p-4">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C5A059]/10 text-sm">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#FDFBF7]/50 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-[#5D4037]">{user.name}</div>
                    <div className="text-xs text-[#A1887F]">{user.email}</div>
                  </td>
                  <td className="p-4">
                    {user.is_admin ? (
                      <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full text-xs font-bold">
                        <Shield size={12} /> Admin
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-medium">
                        Standard User
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    {user.payment_done ? (
                      <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        <CheckCircle size={14} /> Paid
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                        <XCircle size={14} /> Not Paid
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-xs text-gray-600">
                    {user.payment_done ? (
                      <div>
                        <div><strong className="text-[#5D4037]">ID:</strong> {user.payment_id || '—'}</div>
                        <div><strong className="text-[#5D4037]">Amount:</strong> ₹{user.amount || '—'}</div>
                        {user.purchase_date && <div><span className="text-gray-400">{new Date(user.purchase_date).toLocaleString()}</span></div>}
                      </div>
                    ) : (
                      <span className="text-gray-400 italic">—</span>
                    )}
                  </td>
                  <td className="p-4 text-xs text-[#A1887F]">
                    {user.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#A1887F]">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

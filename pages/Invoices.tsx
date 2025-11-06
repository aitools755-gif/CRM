import React, { useState, useMemo } from 'react';
import Header from '../components/Header';
import { invoices as mockInvoices } from '../data/mockData';
import { Invoice } from '../types';

const Invoices: React.FC = () => {
  const [invoices] = useState<Invoice[]>(mockInvoices);
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredInvoices = useMemo(() => {
    if (statusFilter === 'all') {
      return invoices;
    }
    return invoices.filter(invoice => invoice.status === statusFilter);
  }, [invoices, statusFilter]);

  const statusColorMap: { [key: string]: string } = {
    'مدفوعة': 'bg-green-100 text-green-800',
    'غير مدفوعة': 'bg-yellow-100 text-yellow-800',
    'متأخرة': 'bg-red-100 text-red-800',
  };

  return (
    <div>
      <Header title="الفواتير" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-end items-center mb-6">
          <div className="flex items-center gap-2">
            <label htmlFor="statusFilter" className="text-sm font-medium text-gray-700">تصفية حسب الحالة:</label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800 bg-white"
            >
              <option value="all">الكل</option>
              <option value="مدفوعة">مدفوعة</option>
              <option value="غير مدفوعة">غير مدفوعة</option>
              <option value="متأخرة">متأخرة</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">رقم الفاتورة</th>
                <th scope="col" className="px-6 py-3">العميل</th>
                <th scope="col" className="px-6 py-3">تاريخ الاستحقاق</th>
                <th scope="col" className="px-6 py-3">المبلغ</th>
                <th scope="col" className="px-6 py-3">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{invoice.id}</td>
                  <td className="px-6 py-4">{invoice.customerName}</td>
                  <td className="px-6 py-4">{invoice.date}</td>
                  <td className="px-6 py-4 font-semibold">{new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }).format(invoice.amount)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColorMap[invoice.status] || ''}`}>
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useAppContext } from '../context/AppContext';
import { Customer } from '../types';

const Customers: React.FC = () => {
  const { customers } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            customer.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [customers, searchTerm, statusFilter]);

  const statusColorMap: { [key: string]: string } = {
    'جديد': 'bg-blue-100 text-blue-800',
    'محتمل': 'bg-yellow-100 text-yellow-800',
    'مؤهل': 'bg-green-100 text-green-800',
    'مفقود': 'bg-red-100 text-red-800',
  };
  
  const formatCurrency = (value: number) => {
      return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
  }

  return (
    <div>
      <Header title="إدارة علاقات العملاء (CRM)" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full md:w-1/3">
            <input
              type="text"
              placeholder="ابحث عن عميل..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800"
            />
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800 bg-white"
            >
              <option value="all">كل الحالات</option>
              <option value="جديد">جديد</option>
              <option value="محتمل">محتمل</option>
              <option value="مؤهل">مؤهل</option>
              <option value="مفقود">مفقود</option>
            </select>
            <Link to="/customers/new" className="flex-shrink-0 px-4 py-2 bg-burgundy-800 text-white rounded-md hover:bg-burgundy-900 transition">+ إضافة عميل</Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">الاسم</th>
                <th scope="col" className="px-6 py-3">الشركة</th>
                <th scope="col" className="px-6 py-3">الحالة</th>
                <th scope="col" className="px-6 py-3">القيمة المتوقعة</th>
                <th scope="col" className="px-6 py-3">البريد الإلكتروني</th>
                <th scope="col" className="px-6 py-3">تاريخ الإضافة</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{customer.name}</td>
                  <td className="px-6 py-4">{customer.company}</td>
                   <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColorMap[customer.status] || ''}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold">{formatCurrency(customer.expectedValue)}</td>
                  <td className="px-6 py-4">{customer.email}</td>
                  <td className="px-6 py-4">{customer.addedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;
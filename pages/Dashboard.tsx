import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import KpiCard from '../components/KpiCard';
import Header from '../components/Header';
import { salesData, transactions } from '../data/mockData';
import { useAppContext } from '../context/AppContext';
import { UsersIcon } from '../components/icons/UsersIcon';
import { DollarSignIcon } from '../components/icons/DollarSignIcon';
import { BarChartIcon } from '../components/icons/BarChartIcon';


const SalesChart: React.FC = () => {
    const currentData = salesData.monthly;
    
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md col-span-1 lg:col-span-2">
            <h4 className="text-lg font-bold text-gray-800">تحليل المبيعات (آخر 6 أشهر)</h4>
            <div style={{direction: 'ltr'}} className="h-72 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={currentData} margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={formatCurrency} />
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Legend />
                        <Line type="monotone" dataKey="sales" name="المبيعات" stroke="#942929" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const LatestTransactions: React.FC = () => {
    const statusColorMap: { [key: string]: string } = {
        'صفقة مغلقة': 'bg-green-100 text-green-800',
        'قيد المراجعة': 'bg-yellow-100 text-yellow-800',
    };
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
        <h4 className="text-lg font-bold text-gray-800 mb-4">أحدث المعاملات والصفقات</h4>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-right text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-4 py-3">العميل</th>
                        <th scope="col" className="px-4 py-3">المبلغ</th>
                        <th scope="col" className="px-4 py-3">الحالة</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.slice(0, 5).map((transaction) => (
                        <tr key={transaction.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{transaction.customerName}</td>
                            <td className="px-4 py-3 font-semibold">{new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }).format(transaction.amount)}</td>
                            <td className="px-4 py-3">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColorMap[transaction.status] || ''}`}>
                                    {transaction.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
    )
};


const LatestCustomers: React.FC = () => {
    const { customers } = useAppContext();
    const latestCustomers = customers.slice(0, 5);
    const statusColorMap: { [key: string]: string } = {
        'جديد': 'bg-blue-100 text-blue-800',
        'محتمل': 'bg-yellow-100 text-yellow-800',
        'مؤهل': 'bg-green-100 text-green-800',
        'مفقود': 'bg-red-100 text-red-800',
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md col-span-1 lg:col-span-3">
             <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-bold text-gray-800">أحدث العملاء</h4>
                <div className="space-x-2 space-x-reverse">
                    <button className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition">تصدير</button>
                    <Link to="/customers/new" className="px-4 py-2 text-sm bg-burgundy-800 text-white rounded-md hover:bg-burgundy-900 transition">+ إضافة عميل</Link>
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
                        </tr>
                    </thead>
                    <tbody>
                        {latestCustomers.map((customer) => (
                            <tr key={customer.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{customer.name}</td>
                                <td className="px-6 py-4">{customer.company}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColorMap[customer.status] || ''}`}>
                                        {customer.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-semibold">{new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }).format(customer.expectedValue)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const Dashboard: React.FC = () => {
    const { customers } = useAppContext();
    const totalCustomers = customers.length;
    const totalSales = 4687500;
    const dealsInProgress = 42;
    const conversionRate = 12.5;
    
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('ar-SA', {
            style: 'currency',
            currency: 'SAR',
            notation: 'compact',
            compactDisplay: 'short'
        }).format(value);
    }


  return (
    <div>
      <Header title="لوحة التحكم الرئيسية" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        <KpiCard title="إجمالي العملاء" value={totalCustomers.toString()} change={5.2} icon={<UsersIcon className="h-6 w-6" />} />
        <KpiCard title="إجمالي المبيعات" value={formatCurrency(totalSales)} change={12.1} icon={<DollarSignIcon className="h-6 w-6" />} />
        <KpiCard title="صفقات قيد التنفيذ" value={dealsInProgress.toString()} change={-1.8} icon={<BarChartIcon className="h-6 w-6" />} />
        <KpiCard title="معدل التحويل" value={`${conversionRate}%`} change={2.3} icon={<UsersIcon className="h-6 w-6" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SalesChart />
          <LatestTransactions />
          <LatestCustomers />
      </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import Header from '../components/Header';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { revenueAndExpensesData } from '../data/mockData';

const Sales: React.FC = () => {

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
  };

  return (
    <div>
      <Header title="تقرير الإيرادات والمصروفات" />
       <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-600 mb-6">
                رسم بياني يوضح التدفقات النقدية الشهرية، مقارنة بين الإيرادات والمصروفات بالريال السعودي.
            </p>
            <div style={{direction: 'ltr'}} className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={revenueAndExpensesData}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 30,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={formatCurrency} />
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Legend />
                        <Bar dataKey="revenue" name="الإيرادات" fill="#942929" />
                        <Bar dataKey="expenses" name="المصروفات" fill="#f8b0b0" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
  );
};

export default Sales;
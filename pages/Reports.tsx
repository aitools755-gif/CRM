import React from 'react';
import Header from '../components/Header';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { predictionData } from '../data/mockData';

const Reports: React.FC = () => {

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
  };

  return (
    <div>
      <Header title="التقارير المتقدمة والتحليلات" />
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h4 className="text-lg font-bold text-gray-800 mb-1">التنبؤ بالمبيعات للربع القادم</h4>
        <p className="text-gray-500 mb-4">
          عرض بياني يمثل تنبؤات المبيعات المستقبلية بناءً على البيانات التاريخية والنماذج الإحصائية.
        </p>
        <div style={{direction: 'ltr'}} className="h-96">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={predictionData}
                    margin={{
                        top: 10,
                        right: 30,
                        left: 40,
                        bottom: 0,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={formatCurrency} />
                    <Tooltip formatter={(value: number) => formatCurrency(value)} />
                    <Legend />
                    <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#942929" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#942929" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="sales" name="المبيعات المتوقعة" stroke="#942929" fill="url(#colorSales)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
         <h4 className="text-lg font-bold text-gray-800 mb-4">تحليل عوامل الخطر والفرص</h4>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h5 className="font-semibold text-red-700 mb-2">عوامل الخطر المحتملة</h5>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>زيادة المنافسة في السوق المحلي.</li>
                    <li>تغيرات في سلوك المستهلكين بعد الجائحة.</li>
                    <li>تأخير في سلاسل التوريد قد يؤثر على تسليم المشاريع.</li>
                </ul>
            </div>
            <div>
                <h5 className="font-semibold text-green-700 mb-2">الفرص المتاحة</h5>
                 <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>التوسع في أسواق جديدة بالمنطقة.</li>
                    <li>إطلاق منتجات أو خدمات جديدة تلبي احتياجات ناشئة.</li>
                    <li>عقد شراكات استراتيجية لزيادة الوصول إلى العملاء.</li>
                </ul>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Reports;
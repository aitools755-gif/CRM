
import React from 'react';
import Header from '../../components/Header';
import { objectives } from '../../data/mockData';

const Objectives: React.FC = () => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'قيد التنفيذ': return 'bg-blue-100 text-blue-800';
            case 'مكتمل': return 'bg-green-100 text-green-800';
            case 'لم يبدأ بعد': return 'bg-gray-100 text-gray-800';
            default: return '';
        }
    };
    
  return (
    <div>
      <Header title="أهداف الشركة ومؤشرات الأداء الرئيسية (OKRs)" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
            <h4 className="text-lg font-bold text-gray-800">أهداف الربع الحالي</h4>
            <button className="px-4 py-2 bg-burgundy-800 text-white rounded-md hover:bg-burgundy-900 transition">+ إضافة هدف جديد</button>
        </div>
        <div className="space-y-4">
            {objectives.map(obj => (
                <div key={obj.id} className="bg-gray-50 p-4 rounded-lg border">
                    <div className="flex justify-between items-center mb-2">
                        <h5 className="font-bold text-gray-800">{obj.title}</h5>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(obj.status)}`}>{obj.status}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">المسؤول: {obj.owner}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-burgundy-800 h-2.5 rounded-full" style={{ width: `${obj.progress}%` }}></div>
                    </div>
                     <p className="text-right text-sm text-gray-600 mt-1">{obj.progress}%</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Objectives;

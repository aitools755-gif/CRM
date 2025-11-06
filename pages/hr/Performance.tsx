
import React from 'react';
import Header from '../../components/Header';
import { performanceReviews } from '../../data/mockData';

const Performance: React.FC = () => {

  const renderScore = (score: number) => {
    const stars = [];
    // Round to nearest 0.5 for half-star display if needed, but solid stars are fine
    const roundedScore = Math.round(score); 
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= roundedScore ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      );
    }
    return <div className="flex">{stars}</div>;
  };

  return (
    <div>
      <Header title="تقييم أداء الموظفين" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-bold text-gray-800">سجل تقييمات الأداء</h4>
          <button className="px-4 py-2 bg-burgundy-800 text-white rounded-md hover:bg-burgundy-900 transition">+ إنشاء تقييم جديد</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">اسم الموظف</th>
                <th scope="col" className="px-6 py-3">تاريخ التقييم</th>
                <th scope="col" className="px-6 py-3">التقييم العام</th>
                <th scope="col" className="px-6 py-3">ملخص التقييم</th>
              </tr>
            </thead>
            <tbody>
              {performanceReviews.map((review) => (
                <tr key={review.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{review.employeeName}</td>
                  <td className="px-6 py-4">{review.reviewDate}</td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    {renderScore(review.overallScore)} 
                    <span className="text-gray-600 font-semibold">({review.overallScore}/5)</span>
                  </td>
                  <td className="px-6 py-4 max-w-sm">{review.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Performance;

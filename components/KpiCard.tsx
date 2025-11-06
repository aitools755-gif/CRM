
import React from 'react';

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, icon }) => {
  const isPositive = change >= 0;
  const changeColor = isPositive ? 'text-green-500' : 'text-red-500';
  const changeIcon = isPositive ? '▲' : '▼';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-start justify-between">
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase">{title}</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        <div className={`text-sm flex items-center mt-2 ${changeColor}`}>
          <span>{changeIcon} {Math.abs(change)}%</span>
          <span className="text-gray-500 mr-1">عن الشهر الماضي</span>
        </div>
      </div>
       <div className="bg-burgundy-100 text-burgundy-800 p-3 rounded-full">
         {icon}
       </div>
    </div>
  );
};

export default KpiCard;

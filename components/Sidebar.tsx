
import React from 'react';
import { NavLink } from 'react-router-dom';
import { DashboardIcon } from './icons/DashboardIcon';
import { UsersIcon } from './icons/UsersIcon';
import { DollarSignIcon } from './icons/DollarSignIcon';
import { BarChartIcon } from './icons/BarChartIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { MessageCircleIcon } from './icons/MessageCircleIcon';

const Sidebar: React.FC = () => {
    const navLinkClasses = "flex items-center px-4 py-3 text-gray-300 hover:bg-burgundy-900 hover:text-white rounded-md transition-colors";
    const activeLinkClasses = "bg-burgundy-900 text-white";

    return (
        <aside className="bg-burgundy-800 text-white w-64 min-h-screen p-4 flex flex-col">
            <div className="text-2xl font-bold mb-10 text-center">
                نظام CRM
            </div>
            <nav className="flex-grow">
                <ul className="space-y-2">
                    <li>
                        <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`} end>
                            <DashboardIcon className="h-5 w-5 ml-3" />
                            <span>لوحة التحكم</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/customers" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <UsersIcon className="h-5 w-5 ml-3" />
                            <span>العملاء</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/sales" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <BarChartIcon className="h-5 w-5 ml-3" />
                            <span>المبيعات</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/invoices" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <DollarSignIcon className="h-5 w-5 ml-3" />
                            <span>الفواتير</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/reports" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <BarChartIcon className="h-5 w-5 ml-3" />
                            <span>التقارير</span>
                        </NavLink>
                    </li>
                    <li>
                        <h3 className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">الموارد البشرية</h3>
                         <NavLink to="/hr/employees" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <UsersIcon className="h-5 w-5 ml-3" />
                            <span>الموظفين</span>
                        </NavLink>
                         <NavLink to="/hr/performance" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <BarChartIcon className="h-5 w-5 ml-3" />
                            <span>الأداء</span>
                        </NavLink>
                         <NavLink to="/hr/objectives" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <BriefcaseIcon className="h-5 w-5 ml-3" />
                            <span>الأهداف</span>
                        </NavLink>
                    </li>
                     <li>
                        <h3 className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">التواصل</h3>
                         <NavLink to="/messages" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                            <MessageCircleIcon className="h-5 w-5 ml-3" />
                            <span>الرسائل</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAppContext } from '../context/AppContext';
import { Customer } from '../types';

const AddCustomer: React.FC = () => {
  const navigate = useNavigate();
  const { addCustomer } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    status: 'جديد' as Customer['status'],
    closingProbability: 0,
    expectedValue: 0,
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customerData = {
        ...formData,
        closingProbability: Number(formData.closingProbability),
        expectedValue: Number(formData.expectedValue)
    };
    addCustomer(customerData);
    setShowSuccess(true);
    setTimeout(() => {
        navigate('/customers');
    }, 2000);
  };

  return (
    <div>
      <Header title="إضافة عميل جديد" />
      <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        {showSuccess && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">نجاح! </strong>
                <span className="block sm:inline">تمت إضافة العميل بنجاح.</span>
            </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">الشركة</label>
            <input type="text" name="company" id="company" value={formData.company} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
            <select name="status" id="status" value={formData.status} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800 bg-white">
              <option value="جديد">جديد</option>
              <option value="محتمل">محتمل</option>
              <option value="مؤهل">مؤهل</option>
              <option value="مفقود">مفقود</option>
            </select>
          </div>
           <div>
            <label htmlFor="expectedValue" className="block text-sm font-medium text-gray-700 mb-1">القيمة المتوقعة (ر.س)</label>
            <input type="number" name="expectedValue" id="expectedValue" value={formData.expectedValue} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="closingProbability" className="block text-sm font-medium text-gray-700 mb-1">احتمالية الإغلاق (%)</label>
            <input type="number" name="closingProbability" id="closingProbability" min="0" max="100" value={formData.closingProbability} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-burgundy-800" />
          </div>
          <div className="md:col-span-2 text-left">
            <button type="button" onClick={() => navigate('/customers')} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition ml-2">إلغاء</button>
            <button type="submit" className="px-6 py-2 bg-burgundy-800 text-white rounded-md hover:bg-burgundy-900 transition">حفظ العميل</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCustomer;
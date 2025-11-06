
import { Customer, Invoice, Transaction, Employee, PerformanceReview, Objective, ChatConversation } from '../types';

export const initialCustomers: Customer[] = [
  { id: 1, name: 'عبدالله السالم', company: 'شركة ألفا للتقنية', email: 'abdullah@alpha.com', phone: '0501234567', status: 'مؤهل', closingProbability: 75, expectedValue: 150000, addedDate: '2023-10-15' },
  { id: 2, name: 'فاطمة الأحمد', company: 'مؤسسة بيتا للتجارة', email: 'fatima@beta.com', phone: '0559876543', status: 'محتمل', closingProbability: 50, expectedValue: 75000, addedDate: '2023-10-20' },
  { id: 3, name: 'محمد الغامدي', company: 'جاما للحلول المبتكرة', email: 'mohammed@gamma.com', phone: '0533219876', status: 'جديد', closingProbability: 20, expectedValue: 200000, addedDate: '2023-11-01' },
  { id: 4, name: 'نورة الشهري', company: 'دلتا للاستشارات', email: 'noura@delta.com', phone: '0547654321', status: 'مفقود', closingProbability: 5, expectedValue: 50000, addedDate: '2023-09-05' },
  { id: 5, name: 'خالد الزهراني', company: 'شركة ألفا للتقنية', email: 'khalid@alpha.com', phone: '0561112233', status: 'مؤهل', closingProbability: 80, expectedValue: 300000, addedDate: '2023-11-05' },
  { id: 6, name: 'سارة المطيري', company: 'مؤسسة بيتا للتجارة', email: 'sara@beta.com', phone: '0587766554', status: 'جديد', closingProbability: 15, expectedValue: 90000, addedDate: '2023-11-08' },
];

export const salesData = {
    monthly: [
        { name: 'يونيو', sales: 650000 },
        { name: 'يوليو', sales: 720000 },
        { name: 'أغسطس', sales: 810000 },
        { name: 'سبتمبر', sales: 750000 },
        { name: 'أكتوبر', sales: 880000 },
        { name: 'نوفمبر', sales: 950000 },
    ],
};

export const transactions: Transaction[] = [
    { id: 1, customerName: 'شركة ألفا للتقنية', amount: 150000, status: 'صفقة مغلقة' },
    { id: 2, customerName: 'جاما للحلول المبتكرة', amount: 200000, status: 'قيد المراجعة' },
    { id: 3, customerName: 'مؤسسة بيتا للتجارة', amount: 75000, status: 'صفقة مغلقة' },
    { id: 4, customerName: 'شركة ألفا للتقنية', amount: 300000, status: 'قيد المراجعة' },
    { id: 5, customerName: 'دلتا للاستشارات', amount: 50000, status: 'صفقة مغلقة' },
];

export const invoices: Invoice[] = [
  { id: 'INV-001', customerName: 'شركة ألفا للتقنية', date: '2023-11-01', amount: 50000, status: 'مدفوعة' },
  { id: 'INV-002', customerName: 'مؤسسة بيتا للتجارة', date: '2023-11-05', amount: 25000, status: 'غير مدفوعة' },
  { id: 'INV-003', customerName: 'جاما للحلول المبتكرة', date: '2023-10-20', amount: 120000, status: 'متأخرة' },
  { id: 'INV-004', customerName: 'دلتا للاستشارات', date: '2023-11-10', amount: 15000, status: 'غير مدفوعة' },
  { id: 'INV-005', customerName: 'شركة ألفا للتقنية', date: '2023-10-15', amount: 75000, status: 'مدفوعة' },
];

export const revenueAndExpensesData = [
  { name: 'يونيو', revenue: 780000, expenses: 450000 },
  { name: 'يوليو', revenue: 850000, expenses: 500000 },
  { name: 'أغسطس', revenue: 920000, expenses: 550000 },
  { name: 'سبتمبر', revenue: 880000, expenses: 520000 },
  { name: 'أكتوبر', revenue: 990000, expenses: 600000 },
  { name: 'نوفمبر', revenue: 1100000, expenses: 650000 },
];

export const predictionData = [
    { name: 'ديسمبر', sales: 1200000 },
    { name: 'يناير', sales: 1350000 },
    { name: 'فبراير', sales: 1300000 },
    { name: 'مارس', sales: 1500000 },
];

export const employees: Employee[] = [
  { id: 1, name: 'أحمد المحمدي', position: 'مدير مبيعات', department: 'المبيعات', email: 'ahmed@company.com', phone: '0512345678', hireDate: '2021-03-15' },
  { id: 2, name: 'مريم الصالح', position: 'أخصائية تسويق', department: 'التسويق', email: 'mariam@company.com', phone: '0523456789', hireDate: '2022-01-20' },
  { id: 3, name: 'علي العبدالله', position: 'محاسب أول', department: 'المالية', email: 'ali@company.com', phone: '0534567890', hireDate: '2020-09-01' },
  { id: 4, name: 'فاطمة حسين', position: 'أخصائية موارد بشرية', department: 'الموارد البشرية', email: 'fatima.h@company.com', phone: '0545678901', hireDate: '2022-05-10' },
  { id: 5, name: 'يوسف خالد', position: 'ممثل خدمة عملاء', department: 'خدمة العملاء', email: 'yousef@company.com', phone: '0567890123', hireDate: '2023-02-28' },
];

export const performanceReviews: PerformanceReview[] = [
  { id: 1, employeeId: 1, employeeName: 'أحمد المحمدي', reviewDate: '2023-11-01', overallScore: 4.5, summary: 'أداء ممتاز في قيادة فريق المبيعات وتحقيق الأهداف.' },
  { id: 2, employeeId: 2, employeeName: 'مريم الصالح', reviewDate: '2023-11-05', overallScore: 4.0, summary: 'مساهمات إبداعية في الحملات التسويقية الأخيرة.' },
  { id: 3, employeeId: 3, employeeName: 'علي العبدالله', reviewDate: '2023-10-28', overallScore: 3.8, summary: 'دقة عالية في التقارير المالية، يحتاج إلى تطوير مهارات التواصل.' },
  { id: 4, employeeId: 4, employeeName: 'فاطمة حسين', reviewDate: '2023-11-10', overallScore: 4.2, summary: 'جهود ملحوظة في تحسين عمليات التوظيف والتدريب.' },
  { id: 5, employeeId: 5, employeeName: 'يوسف خالد', reviewDate: '2023-11-12', overallScore: 3.5, summary: 'أداء جيد في التعامل مع العملاء، يتطلب المزيد من المبادرة.' },
];

export const objectives: Objective[] = [
    { id: 1, title: 'زيادة المبيعات بنسبة 15% في الربع الرابع', owner: 'قسم المبيعات', status: 'قيد التنفيذ', progress: 65 },
    { id: 2, title: 'تحسين رضا العملاء إلى 95%', owner: 'قسم خدمة العملاء', status: 'قيد التنفيذ', progress: 80 },
    { id: 3, title: 'إطلاق حملة تسويقية جديدة للمنتج X', owner: 'قسم التسويق', status: 'مكتمل', progress: 100 },
    { id: 4, title: 'خفض تكاليف التشغيل بنسبة 5%', owner: 'القسم المالي', status: 'لم يبدأ بعد', progress: 0 },
];

export const conversations: ChatConversation[] = [
  {
    id: 1,
    contactName: 'عبدالله السالم (شركة ألفا)',
    lastMessage: 'تمام، سأرسل لكم عرض السعر المحدث.',
    lastMessageTime: '10:45 ص',
    unreadCount: 1,
    messages: [
      { id: 1, text: 'مرحباً، هل يمكنني الحصول على تحديث بخصوص العرض؟', sender: 'user', timestamp: '10:40 ص' },
      { id: 2, text: 'أهلاً بك. العرض جاهز تقريباً.', sender: 'me', timestamp: '10:42 ص' },
      { id: 3, text: 'تمام، سأرسل لكم عرض السعر المحدث.', sender: 'me', timestamp: '10:45 ص' },
    ],
  },
  {
    id: 2,
    contactName: 'فاطمة الأحمد (مؤسسة بيتا)',
    lastMessage: 'شكراً جزيلاً على المساعدة!',
    lastMessageTime: '9:30 ص',
    unreadCount: 0,
    messages: [
       { id: 1, text: 'تم حل المشكلة، شكراً لكم.', sender: 'user', timestamp: '9:28 ص' },
       { id: 2, text: 'العفو، يسعدنا خدمتكم دائماً.', sender: 'me', timestamp: '9:29 ص' },
       { id: 3, text: 'شكراً جزيلاً على المساعدة!', sender: 'user', timestamp: '9:30 ص' },
    ]
  },
  {
    id: 3,
    contactName: 'فريق التسويق',
    lastMessage: 'لا تنسوا اجتماع الغد الساعة 11 صباحاً.',
    lastMessageTime: 'أمس',
    unreadCount: 0,
    messages: [
        { id: 1, text: 'مرحباً بالجميع', sender: 'user', timestamp: '3:15 م' },
        { id: 2, text: 'لا تنسوا اجتماع الغد الساعة 11 صباحاً.', sender: 'user', timestamp: '3:16 م' }
    ]
  },
];

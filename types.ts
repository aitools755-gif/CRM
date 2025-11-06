
export interface Customer {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'جديد' | 'محتمل' | 'مؤهل' | 'مفقود';
  closingProbability: number;
  expectedValue: number;
  addedDate: string;
}

export interface Invoice {
  id: string;
  customerName: string;
  date: string;
  amount: number;
  status: 'مدفوعة' | 'غير مدفوعة' | 'متأخرة';
}

export interface Transaction {
    id: number;
    customerName: string;
    amount: number;
    status: 'صفقة مغلقة' | 'قيد المراجعة';
}

export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  hireDate: string;
}

export interface PerformanceReview {
  id: number;
  employeeId: number;
  employeeName: string;
  reviewDate: string;
  overallScore: number; // out of 5
  summary: string;
}

export interface Objective {
  id: number;
  title: string;
  owner: string;
  status: 'قيد التنفيذ' | 'مكتمل' | 'لم يبدأ بعد';
  progress: number; // percentage
}

export interface ChatMessage {
  id: number;
  text: string;
  timestamp: string;
  sender: 'user' | 'me';
}

export interface ChatConversation {
  id: number;
  contactName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

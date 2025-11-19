import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  MessageSquare, 
  Mail, 
  BarChart3, 
  FileText, 
  TrendingUp 
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
    { id: 'customer-analysis', label: 'تحليل العملاء', icon: Users },
    { id: 'lead-qualification', label: 'تأهيل العملاء', icon: Target },
    { id: 'sales-scripts', label: 'سيناريوهات المبيعات', icon: MessageSquare },
    { id: 'messages', label: 'الرسائل التسويقية', icon: Mail },
    { id: 'reports', label: 'تقارير الأداء', icon: BarChart3 },
    { id: 'sales-plan', label: 'خطة المبيعات', icon: FileText },
    { id: 'marketing', label: 'استراتيجيات التسويق', icon: TrendingUp },
  ];

  return (
    <aside className="w-64 bg-white border-l border-gray-200 min-h-[calc(100vh-73px)] p-4 hidden lg:block">
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;

import React from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Film, 
  Play,
  Database, 
  Settings, 
  Users, 
  BarChart3, 
  ChevronRight,
  Zap,
  Box,
  FileText,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { cn } from '../lib/utils';

const SidebarItem = ({ to, icon: Icon, children }: { to: string; icon: any; children: React.ReactNode }) => (
  <NavLink
    to={to}
    className={({ isActive }) => cn(
      "flex items-center gap-2 px-4 py-2.5 rounded transition-all duration-200 group mb-1 mx-2",
      isActive 
        ? "bg-brand/10 text-brand font-semibold" 
        : "text-text-2 hover:bg-bg-3 hover:text-text-1"
    )}
  >
    <Icon size={18} className={cn("transition-colors")} />
    <span className="text-sm">{children}</span>
  </NavLink>
);

export const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const projectMatch = location.pathname.match(/\/project\/([^\/]+)/);
  const projectId = projectMatch ? projectMatch[1] : null;

  return (
    <div className="flex h-screen bg-bg-1 text-text-2 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 border-r border-border bg-bg-2 flex flex-col py-4">
        <div className="mb-8 px-6 flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-8 h-8 bg-brand rounded flex items-center justify-center font-bold text-white text-lg">
            D
          </div>
          <h1 className="text-lg font-bold text-text-1 tracking-tight">Dramix</h1>
        </div>

        <nav className="flex-1 overflow-y-auto">
          <div className="mb-4">
            <p className="text-[12px] font-medium text-text-4 mb-2 px-6 uppercase tracking-wider">项目中心</p>
            <SidebarItem to="/" icon={LayoutDashboard}>项目大厅</SidebarItem>
          </div>

          <div className="mb-4">
            <p className="text-[12px] font-medium text-text-4 mb-2 px-6 uppercase tracking-wider">系统管理</p>
            <SidebarItem to="/admin/team" icon={Users}>团队权限</SidebarItem>
            <SidebarItem to="/admin/resources" icon={BarChart3}>算力审计</SidebarItem>
          </div>
        </nav>

        <div className="mt-auto mx-4 p-4 arco-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-3">当前算力</span>
            <span className="text-sm font-mono font-bold text-brand">142,850</span>
          </div>
          <div className="w-full h-1.5 bg-bg-3 rounded-full overflow-hidden">
            <div className="h-full bg-brand w-[65%]" />
          </div>
          <p className="text-[11px] text-text-4 mt-2 text-center uppercase">Spark Plan · 企业版</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        
        <header className="h-14 border-b border-border flex items-center px-6 bg-bg-1 z-10 shrink-0 gap-6">
          <div className="flex items-center gap-2 text-sm text-text-3 shrink-0">
            <span className="hover:text-text-1 cursor-pointer transition-colors" onClick={() => navigate('/')}>工作区</span>
            <ChevronRight size={14} className="text-text-4" />
            <span className="text-text-1 font-medium min-w-[60px]">
              {location.pathname === '/' ? '操控终端' : 
               location.pathname.includes('config') ? '项目配置' :
               location.pathname.includes('parsing') ? '剧本解析' :
               location.pathname.includes('assets') ? '资产管理' :
               location.pathname.includes('workbench') ? '分镜台' :
               location.pathname.includes('team') ? '团队' : '算力'}
            </span>
          </div>

          {projectId && (
            <div className="flex-1 flex items-center justify-center gap-1 max-w-2xl mx-auto h-full">
              {[
                { id: 'config', label: '配置', icon: Settings },
                { id: 'parsing', label: '解析', icon: FileText },
                { id: 'assets', label: '锁定', icon: Lock },
                { id: 'workbench', label: '分镜', icon: Film },
                { id: 'video', label: '预览', icon: Play },
              ].map((s, index) => {
                const isActive = location.pathname.includes(s.id);
                const pathOrder = ['config', 'parsing', 'assets', 'workbench', 'video'];
                const currentIndex = pathOrder.findIndex(p => location.pathname.includes(p));
                const isCompleted = currentIndex > index;

                return (
                  <div 
                    key={s.id} 
                    className={cn(
                      "flex items-center gap-2 cursor-pointer transition-all px-4 h-full border-b-2",
                      isActive ? "border-brand text-brand bg-brand/5" : "border-transparent hover:bg-bg-3 text-text-3"
                    )}
                    onClick={() => navigate(`/project/${projectId}/${s.id}`)}
                  >
                    <div className={cn(
                      "flex items-center justify-center transition-colors",
                      isActive ? "text-brand" : isCompleted ? "text-green-500" : "text-text-4"
                    )}>
                      {isCompleted ? <CheckCircle2 size={16} /> : <s.icon size={16} />}
                    </div>
                    <p className="text-sm font-medium whitespace-nowrap">
                      {s.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-4 shrink-0 ml-auto">
            <div className="arco-btn-icon">
              <Settings size={18} />
            </div>
            <div className="h-6 w-px bg-border"></div>
            <button className="arco-btn arco-btn-primary h-8 px-4">
              导出项目
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-bg-1">
          <Outlet />
        </div>

        <footer className="h-9 bg-bg-1 border-t border-border flex items-center justify-between px-6 text-xs text-text-4 shrink-0">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500" /> 引擎就绪: Dramix 1.0</span>
            <span>节点: Cluster-H3</span>
          </div>
          <div>
            <span>© 2024 Dramix Studio · Arco Inspired</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

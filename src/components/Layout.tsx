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
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group mb-1",
      isActive 
        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    )}
  >
    <Icon size={20} className={cn("transition-transform duration-200 group-hover:scale-110")} />
    <span className="font-medium">{children}</span>
  </NavLink>
);

export const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const projectMatch = location.pathname.match(/\/project\/([^\/]+)/);
  const projectId = projectMatch ? projectMatch[1] : null;

  return (
    <div className="flex h-screen bg-[#0c0d10] text-slate-300 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-[#0f1115] flex flex-col p-4">
        <div className="mb-8 px-4 flex items-center gap-4 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-xl shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            D
          </div>
          <div>
            <h1 className="text-xs font-bold tracking-wider text-white uppercase">Dramix v1.0</h1>
            <p className="text-[12px] text-slate-500 font-mono">ID: 8842-X / Build: 1.0.0</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto">
          <div className="mb-6">
            <p className="text-[12px] font-bold text-slate-600 mb-4 px-4 uppercase tracking-[0.2em]">项目中心</p>
            <SidebarItem to="/" icon={LayoutDashboard}>项目大厅</SidebarItem>
          </div>

          <div className="mb-6">
            <p className="text-[12px] font-bold text-slate-600 mb-4 px-4 uppercase tracking-[0.2em]">系统管理</p>
            <SidebarItem to="/admin/team" icon={Users}>团队权限</SidebarItem>
            <SidebarItem to="/admin/resources" icon={BarChart3}>算力审计</SidebarItem>
          </div>
        </nav>

        <div className="mt-auto p-4 bg-black/20 rounded-xl border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] font-bold text-slate-500 uppercase">当前算力</span>
            <span className="text-[12px] font-mono font-bold text-emerald-400">142,850 Pts</span>
          </div>
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 w-[65%]" />
          </div>
          <p className="text-[12px] text-slate-600 mt-2 text-center uppercase tracking-widest">状态: 已锁定</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[#0c0d10]">
        
        <header className="h-14 border-b border-white/10 flex items-center px-8 bg-[#12141a] z-10 shrink-0 gap-6">
          <div className="flex items-center gap-3 text-xs text-slate-400 shrink-0">
            <span className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest font-bold" onClick={() => navigate('/')}>工作区</span>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-white font-bold uppercase tracking-widest min-w-[60px]">
              {location.pathname === '/' ? '操控终端' : 
               location.pathname.includes('config') ? '项目配置' :
               location.pathname.includes('parsing') ? '剧本解析' :
               location.pathname.includes('assets') ? '资产管理' :
               location.pathname.includes('workbench') ? '分镜台' :
               location.pathname.includes('team') ? '团队' : '算力'}
            </span>
          </div>

          {projectId && (
            <div className="flex-1 flex items-center justify-center gap-4 max-w-3xl mx-auto h-full">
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
                      "flex items-center gap-2 cursor-pointer group transition-all px-3 py-1.5 rounded-lg",
                      isActive ? "bg-blue-600/10 border border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.1)]" : "hover:bg-white/5 border border-transparent"
                    )}
                    onClick={() => navigate(`/project/${projectId}/${s.id}`)}
                  >
                    <div className={cn(
                      "flex items-center justify-center transition-colors",
                      isActive ? "text-blue-400" : isCompleted ? "text-emerald-500" : "text-slate-600 group-hover:text-slate-400"
                    )}>
                      {isCompleted ? <CheckCircle2 size={14} /> : <s.icon size={14} />}
                    </div>
                    <p className={cn(
                      "text-[10px] font-bold uppercase tracking-[0.1em] transition-colors whitespace-nowrap",
                      isActive ? "text-white" : isCompleted ? "text-emerald-500/80" : "text-slate-600 group-hover:text-slate-400"
                    )}>
                      {s.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-6 shrink-0 ml-auto">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-[10px] text-slate-600 uppercase font-mono tracking-tighter">系统日志</span>
              <span className="text-[10px] text-emerald-400 font-mono">身份已验证</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded uppercase transition-all shadow-lg shadow-blue-600/20">
              导出
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </div>

        <footer className="h-8 bg-[#0a0b0e] border-t border-white/5 flex items-center justify-between px-6 text-[12px] font-mono text-slate-600 shrink-0">
          <div className="flex gap-6 uppercase">
            <span>引擎: Dramix Core v1.0</span>
            <span>内存使用: 12.4GB</span>
          </div>
          <div className="flex gap-6 uppercase">
            <span>机房区域: 华东-01</span>
            <span>© 2024 Dramix Studio</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

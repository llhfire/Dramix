import React from 'react';
import { 
  Shield, 
  UserPlus, 
  MoreHorizontal,
  ChevronRight,
  Settings
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Team = () => {
  const members = [
    { name: 'Alex Wang', role: 'Director', email: 'alex@meta.ai', status: 'active', avatar: 'https://i.pravatar.cc/150?u=a' },
    { name: 'Sarah Chen', role: 'Compute Admin', email: 'sarah@meta.ai', status: 'active', avatar: 'https://i.pravatar.cc/150?u=s' },
    { name: 'Mike Ross', role: 'Prompt Eng', email: 'mike@meta.ai', status: 'away', avatar: 'https://i.pravatar.cc/150?u=m' },
    { name: 'Elena Petrova', role: 'VFX Editor', email: 'elena@meta.ai', status: 'active', avatar: 'https://i.pravatar.cc/150?u=e' },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-tight">团队权限与协作</h2>
          <p className="text-xs text-slate-500 font-mono tracking-widest uppercase">加密状态：AES-256 / 协议：多用户实时同步</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-[12px] font-bold uppercase transition-all shadow-lg shadow-blue-900/40 tracking-widest active:scale-95">
          <UserPlus size={16} />
          新增成员
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
           <div className="bg-[#12141a] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
             <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-black/20">
                     <th className="px-6 py-4 text-[12px] font-bold text-slate-600 uppercase tracking-widest">成员</th>
                     <th className="px-6 py-4 text-[12px] font-bold text-slate-600 uppercase tracking-widest">协议角色</th>
                     <th className="px-6 py-4 text-[12px] font-bold text-slate-600 uppercase tracking-widest">状态</th>
                     <th className="px-6 py-4 text-[12px] font-bold text-slate-600 uppercase tracking-widest">最后活跃</th>
                     <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {members.map((member, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                       <td className="px-6 py-5">
                         <div className="flex items-center gap-4">
                            <div className="relative">
                               <img src={member.avatar} className="w-10 h-10 rounded bg-slate-800 border border-white/10 grayscale-[0.8] group-hover:grayscale-0 transition-all" alt="" />
                               <div className={cn(
                                 "absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#12141a]",
                                 member.status === 'active' ? "bg-emerald-500 shadow-[0_0_5px_#10b981]" : "bg-orange-500"
                               )} />
                            </div>
                            <div>
                               <p className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-blue-400 transition-colors">
                                 {member.name === 'Alex Wang' ? '王亚历斯' : member.name === 'Sarah Chen' ? '陈萨拉' : member.name === 'Mike Ross' ? '麦克·罗斯' : '艾琳娜·彼得罗娃'}
                               </p>
                               <p className="text-[12px] text-slate-600 font-mono tracking-tighter uppercase">{member.email}</p>
                            </div>
                         </div>
                       </td>
                       <td className="px-6 py-5">
                          <span className="text-[12px] font-bold text-slate-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded uppercase tracking-widest">
                            {member.role === 'Director' ? '导演' : member.role === 'Compute Admin' ? '算力管理员' : member.role === 'Prompt Eng' ? '提示词专家' : '后期剪辑'}
                          </span>
                       </td>
                       <td className="px-6 py-5">
                         <div className="flex items-center gap-2">
                            <span className={cn(
                               "text-[12px] font-bold uppercase tracking-widest",
                               member.status === 'active' ? "text-emerald-500" : "text-orange-400"
                            )}>{member.status === 'active' ? '在线' : '离线'}</span>
                         </div>
                       </td>
                       <td className="px-6 py-5 text-[12px] text-slate-600 font-mono">
                          24 分钟前
                       </td>
                       <td className="px-6 py-5 text-right">
                          <button className="p-2 text-slate-700 hover:text-white transition-colors">
                             <MoreHorizontal size={14} />
                          </button>
                       </td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-[#12141a] border border-white/5 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
              <h3 className="text-[12px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                 <Shield size={14} className="text-blue-500" />
                 权限层级节点
              </h3>
              <div className="space-y-2 relative z-10">
                 {[
                   { name: '超级管理员', count: 1 },
                   { name: '制作负责人', count: 2 },
                   { name: '资产节点', count: 3 },
                   { name: '审计入口', count: 1 },
                 ].map(role => (
                   <div key={role.name} className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-white/5 hover:border-blue-500/30 cursor-pointer transition-all group">
                      <span className="text-[12px] text-slate-500 font-bold uppercase tracking-widest group-hover:text-white transition-colors">{role.name}</span>
                      <span className="text-[12px] text-slate-700 font-mono font-bold">{role.count}</span>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-6 py-2.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-[12px] font-bold text-blue-400 border border-blue-500/20 uppercase tracking-[0.2em] transition-all">
                 配置权限
              </button>
           </div>

           <div className="bg-[#0f1115] border border-white/5 rounded-2xl p-6 relative overflow-hidden group shadow-2xl">
              <div className="flex gap-4 relative z-10">
                 <div className="p-2 bg-blue-600 rounded text-white shadow-lg shadow-blue-900/40">
                   <Settings size={18} />
                 </div>
                 <div>
                    <h4 className="text-[12px] font-bold text-white uppercase tracking-tight">审计智能</h4>
                    <p className="text-[12px] text-slate-600 mt-2 leading-relaxed uppercase tracking-wider">所有权限变动都将在项目流转记录中进行加密存证。</p>
                 </div>
              </div>
              <button className="mt-6 text-[12px] font-bold text-slate-500 uppercase tracking-[0.2em] hover:text-white transition-colors flex items-center gap-2">
                打开审计日志 <ChevronRight size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

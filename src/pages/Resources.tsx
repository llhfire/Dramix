import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { MOCK_USAGE } from '../constants';
import { Zap, AlertTriangle, Download, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899'];

export const Resources = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-tight">审计与资源调度</h2>
          <p className="text-xs text-slate-500 font-mono tracking-widest uppercase">系统权限: 管理员（L3） / 结算周期: 2024年4月</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-[#12141a] hover:bg-slate-800 text-slate-400 border border-white/10 px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all tracking-widest">
            <Download size={16} />
            导出审计报告
          </button>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-xs font-bold uppercase transition-all shadow-lg shadow-blue-900/40 tracking-widest">
            充值算力点
          </button>
        </div>
      </header>

      {/* Resource Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#12141a] border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-blue-600/10 transition-all" />
          <p className="text-[12px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-4 relative z-10">算力余额 (Points)</p>
          <div className="flex items-end gap-2 mb-3 relative z-10">
            <span className="text-4xl font-mono font-bold text-white">142,850</span>
            <span className="text-emerald-400 font-bold mb-1 font-mono text-sm underline decoration-emerald-500/30">Pts</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-emerald-500 font-bold uppercase tracking-widest relative z-10">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>生产流运行状态最佳</span>
          </div>
        </div>

        <div className="bg-[#12141a] border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-orange-600/10 transition-all" />
          <p className="text-[12px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-4 relative z-10">负载阈值 (Threshold)</p>
          <div className="flex items-end gap-2 mb-3 relative z-10">
            <span className="text-4xl font-mono font-bold text-white">10,000</span>
            <span className="text-slate-600 font-bold mb-1 font-mono text-sm">/ 日</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-orange-400 font-bold uppercase tracking-widest relative z-10">
            <AlertTriangle size={12} />
            <span>B 组算力配额即将耗尽</span>
          </div>
        </div>

        <div className="bg-[#12141a] border border-white/5 rounded-2xl p-6">
          <p className="text-[12px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-4">单位生成成本</p>
          <div className="flex items-end gap-2 mb-5">
             <span className="text-4xl font-mono font-bold text-white">142.4</span>
             <span className="text-slate-400 font-bold mb-1 font-mono text-sm">Pts/分镜</span>
          </div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
             <div className="h-full bg-blue-600 w-[60%] shadow-[0_0_8px_rgba(37,99,235,0.4)]" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#12141a] border border-white/5 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600/50 to-transparent" />
          <div className="flex justify-between items-center mb-8 relative z-10">
            <h3 className="text-xs font-bold text-white flex items-center gap-3 tracking-[0.2em] uppercase">
              <Zap size={16} className="text-blue-500" />
              算力消耗矩阵 (Consumption)
            </h3>
            <div className="flex gap-2">
               {['7D', '30D', 'INF'].map(t => (
                 <button key={t} className={cn(
                   "px-2 py-0.5 rounded text-[12px] font-bold uppercase transition-all border",
                   t === '7D' ? "bg-blue-600 text-white border-blue-500" : "bg-black/20 text-slate-600 border-white/5 hover:text-slate-400"
                 )}>{t}</button>
               ))}
            </div>
          </div>
          <div className="h-[280px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_USAGE}>
                <defs>
                  <linearGradient id="colorVideo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 12, fontWeight: 700 }}
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 12, fontWeight: 700 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0c0d10', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px', color: '#fff', fontWeight: 700, textTransform: 'uppercase' }}
                  labelStyle={{ fontSize: '12px', color: '#64748b', marginBottom: '4px', fontWeight: 700 }}
                />
                <Area type="monotone" dataKey="video" stroke="#2563eb" fillOpacity={1} fill="url(#colorVideo)" strokeWidth={2} name="渲染任务" />
                <Area type="monotone" dataKey="asset" stroke="#8b5cf6" fill="transparent" strokeWidth={1} strokeDasharray="4 4" name="资产构建" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#12141a] border border-white/5 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full -mr-16 -mt-16 blur-[60px]" />
           <div className="flex justify-between items-center mb-10 relative z-10">
            <h3 className="text-xs font-bold text-white flex items-center gap-3 tracking-[0.2em] uppercase">
              <Calendar size={16} className="text-purple-500" />
              算力分布分布 (Distribution)
            </h3>
            <span className="text-[12px] text-slate-600 font-mono font-bold uppercase tracking-widest border border-white/5 px-2 py-0.5 rounded">周期: 04.14 - 04.20</span>
          </div>
          <div className="h-[280px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: '渲染分镜', value: 4500 },
                { name: '资产建模', value: 2400 },
                { name: '剧本验证', value: 800 },
                { name: '后期合成', value: 1200 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 12, fontWeight: 700 }}
                  dy={15}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ backgroundColor: '#0c0d10', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={32}>
                   {[0,1,2,3].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 flex justify-center gap-8 relative z-10">
            {[{m: '渲染', l:'R_OPS'}, {m:'资产', l:'A_OPS'}, {m:'脚本', l:'S_OPS'}].map((item, i) => (
              <div key={item.l} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">{item.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Settings2, 
  Monitor, 
  Cpu, 
  Layers, 
  Wind, 
  ChevronRight,
  Database,
  ShieldCheck,
  Zap,
  Palette
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const ProjectConfig = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resolution, setResolution] = useState('9:16');
  const [clarity, setClarity] = useState('1080p');
  const [engine, setEngine] = useState('flux-v1-cinematic');
  const [style, setStyle] = useState('2d-japanese');

  const visualStyles = [
    { id: '2d-japanese', label: '2D日漫' },
    { id: '2d-korean-urban', label: '2D韩漫都市' },
    { id: '3d-chinese', label: '3D国风' },
    { id: '3d-xianxia', label: '3D仙侠' },
    { id: '2d-korean', label: '2D韩漫' },
    { id: '2d-otome', label: '2D乙女' },
    { id: '2d-chinese', label: '2D国漫' },
    { id: 'cg-style', label: 'CG风格' },
    { id: 'live-action', label: '真人' },
    { id: 'cinema-cg', label: '电影CG' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-4">
      <header className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[12px] font-bold text-blue-500 uppercase tracking-[0.2em]">
          生产环境配置
        </div>
        <h2 className="text-4xl font-bold text-white uppercase tracking-tight">项目矩阵参数</h2>
        <p className="text-slate-500 text-xs font-mono uppercase tracking-widest">分配技术权重与渲染阈值</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Aspect Ratio & Quality */}
        <div className="bg-[#12141a] border border-white/5 rounded-3xl p-8 space-y-10 shadow-2xl relative overflow-hidden group min-h-full flex flex-col">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-[60px] group-hover:bg-blue-600/10 transition-all" />
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Monitor size={20} className="text-blue-500" />
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">画面比例 (Aspect_Ratio)</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {[
                 { id: '9:16', label: '竖屏短剧', sub: '社交媒体 / 移动端' },
                 { id: '16:9', label: '标准宽屏', sub: '传统电影 / 电视' },
                 { id: '2.35:1', label: '宽银幕', sub: '史诗 / 电影质感' },
                 { id: '1:1', label: '方形画幅', sub: '艺术 / 社交图文' }
               ].map(r => (
                 <button 
                   key={r.id}
                   onClick={() => setResolution(r.id)}
                   className={cn(
                     "p-4 rounded-2xl border text-left transition-all relative overflow-hidden group",
                     resolution === r.id ? "bg-blue-600/10 border-blue-500" : "bg-black/20 border-white/5 hover:border-white/20"
                   )}
                 >
                   <span className={cn(
                     "text-[12px] font-bold uppercase tracking-widest mb-1 block",
                     resolution === r.id ? "text-blue-400" : "text-slate-600"
                   )}>{r.id}</span>
                   <p className="text-xs font-bold text-white mb-0.5">{r.label}</p>
                   <p className="text-[12px] text-slate-500 uppercase font-mono">{r.sub}</p>
                 </button>
               ))}
            </div>
          </div>

          <div className="space-y-6 pt-10 border-t border-white/5 mt-auto">
            <div className="flex items-center gap-3">
              <Zap size={20} className="text-orange-500" />
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">渲染清晰度 (Quality_Scan)</h3>
            </div>
            <div className="flex gap-4">
               {[
                 { id: '720p', label: '720P HD', desc: '性能平衡' },
                 { id: '1080p', label: '1080P FHD', desc: '广播级质量' }
               ].map(q => (
                 <button 
                   key={q.id}
                   onClick={() => setClarity(q.id)}
                   className={cn(
                     "flex-1 p-4 rounded-2xl border text-left transition-all group",
                     clarity === q.id ? "bg-orange-600/10 border-orange-500" : "bg-black/20 border-white/5 hover:border-white/20"
                   )}
                 >
                   <span className={cn(
                     "text-[12px] font-bold uppercase tracking-widest mb-1 block",
                     clarity === q.id ? "text-orange-400" : "text-slate-600"
                   )}>{q.id}</span>
                   <p className="text-xs font-bold text-white mb-0.5">{q.label}</p>
                   <p className="text-[12px] text-slate-500 uppercase font-mono">{q.desc}</p>
                 </button>
               ))}
            </div>
          </div>
        </div>

        {/* Model Engine */}
        <div className="bg-[#12141a] border border-white/5 rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full -mr-16 -mt-16 blur-[60px] group-hover:bg-purple-600/10 transition-all" />
          <div className="flex items-center gap-3">
            <Cpu size={20} className="text-purple-500" />
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">计算引擎 (Compute_Engine)</h3>
          </div>
          <div className="space-y-4">
            {[
              { id: 'flux-v1-cinematic', name: 'Flux V1 (电影级)', tag: '高保真', cost: '120 Pts/分镜' },
              { id: 'stable-diff-xl', name: 'SDXL 1.0 (高速)', tag: '均衡型', cost: '40 Pts/分镜' },
              { id: 'mj-v6-integration', name: 'MJ Bridge V6 (艺术)', tag: '高一致性', cost: '200 Pts/分镜' }
            ].map(e => (
              <button 
                key={e.id}
                onClick={() => setEngine(e.id)}
                className={cn(
                   "w-full p-4 rounded-2xl border flex items-center justify-between transition-all group",
                   engine === e.id ? "bg-purple-600/10 border-purple-500" : "bg-black/20 border-white/5 hover:border-white/20"
                )}
              >
                <div className="text-left">
                   <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white">{e.name}</span>
                      <span className="text-[12px] px-1 bg-white/5 border border-white/10 rounded text-slate-500 font-mono">{e.tag}</span>
                   </div>
                   <p className="text-[12px] text-slate-600 font-mono uppercase tracking-widest">{e.cost}</p>
                </div>
                {engine === e.id && <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Style Palette */}
      <div className="bg-[#12141a] border border-white/5 rounded-3xl p-8 space-y-8 shadow-2xl relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/5 rounded-full -mr-32 -mt-32 blur-[100px] group-hover:bg-emerald-600/10 transition-all" />
         <div className="flex items-center gap-3">
            <Palette size={20} className="text-emerald-500" />
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">视觉风格矩阵 (Style_Matrix)</h3>
         </div>
         <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {visualStyles.map(s => (
              <button
                key={s.id}
                onClick={() => setStyle(s.id)}
                className={cn(
                  "p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1",
                  style === s.id ? "bg-emerald-600/10 border-emerald-500 text-emerald-400" : "bg-black/20 border-white/5 text-slate-600 hover:text-slate-400 hover:border-white/10"
                )}
              >
                <span className="text-[12px] font-bold uppercase tracking-tight">{s.label}</span>
              </button>
            ))}
         </div>
      </div>

      {/* Safety Controls & Subnet */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { icon: <Layers size={18} />, label: '剧情同步', desc: '开启动态子剧情一致性校验' },
           { icon: <Wind size={18} />, label: '流畅补帧', desc: 'AI 帧插值处理 (24 -> 60)' },
           { icon: <Database size={18} />, label: '特征金库', desc: '自动保存角色特征映射表' },
         ].map(item => (
           <div key={item.label} className="bg-black/20 border border-white/5 rounded-2xl p-6 flex flex-col gap-3 group hover:border-blue-500/20 transition-all">
              <div className="text-blue-500 opacity-60 group-hover:opacity-100 transition-opacity">{item.icon}</div>
              <div>
                 <h4 className="text-[12px] font-bold text-white uppercase tracking-widest mb-1">{item.label}</h4>
                 <p className="text-[12px] text-slate-600 leading-relaxed uppercase tracking-wider">{item.desc}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="flex flex-col items-center gap-6 pt-10 border-t border-white/5">
         <div className="flex items-center gap-4 px-6 py-3 bg-[#12141a] rounded-2xl border border-white/5">
            <ShieldCheck size={18} className="text-emerald-500" />
            <div className="text-left">
               <p className="text-[12px] font-bold text-white uppercase tracking-widest">配置已通过验证</p>
               <p className="text-[12px] text-slate-600 font-mono uppercase">预估单节点负载: 0.14 TFLOPs</p>
            </div>
            <div className="h-8 w-px bg-white/10 mx-2" />
            <button className="text-blue-500 text-[12px] uppercase font-bold hover:underline">编辑子网</button>
         </div>
         
         <button 
           onClick={() => navigate(`/project/${id}/parsing`)}
           className="group relative flex items-center gap-4 bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-[0.4em] text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-900/40"
         >
           确认并解析剧本 (Confirm & Parse)
           <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
         </button>
      </div>
    </div>
  );
};

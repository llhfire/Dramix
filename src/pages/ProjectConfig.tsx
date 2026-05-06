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
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      <header className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-[11px] font-bold text-brand uppercase tracking-wider">
          生产环境配置
        </div>
        <h2 className="text-3xl font-bold text-text-1 uppercase tracking-tight">项目矩阵参数</h2>
        <p className="text-text-3 text-xs font-mono uppercase tracking-widest">分配技术权重与渲染阈值</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Aspect Ratio & Quality */}
        <div className="arco-card p-8 space-y-8 min-h-full flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full -mr-16 -mt-16 blur-[60px]" />
          
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Monitor size={18} className="text-brand" />
              <h3 className="text-xs font-bold text-text-2 uppercase tracking-wider">画面比例</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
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
                     "p-4 rounded-xl border text-left transition-all relative",
                     resolution === r.id ? "bg-brand/5 border-brand ring-1 ring-brand/20" : "bg-bg-1 border-border hover:border-text-4"
                   )}
                 >
                   <span className={cn(
                     "text-[10px] font-bold uppercase tracking-widest mb-1 block",
                     resolution === r.id ? "text-brand" : "text-text-4"
                   )}>{r.id}</span>
                   <p className="text-xs font-bold text-text-1 mb-0.5">{r.label}</p>
                   <p className="text-[10px] text-text-3 uppercase font-mono">{r.sub}</p>
                 </button>
               ))}
            </div>
          </div>

          <div className="space-y-5 pt-8 border-t border-border mt-auto">
            <div className="flex items-center gap-3">
              <Zap size={18} className="text-orange-500" />
              <h3 className="text-xs font-bold text-text-2 uppercase tracking-wider">渲染清晰度</h3>
            </div>
            <div className="flex gap-3">
               {[
                 { id: '720p', label: '720P HD', desc: '性能平衡' },
                 { id: '1080p', label: '1080P FHD', desc: '广播级质量' }
               ].map(q => (
                 <button 
                   key={q.id}
                   onClick={() => setClarity(q.id)}
                   className={cn(
                     "flex-1 p-4 rounded-xl border text-left transition-all",
                     clarity === q.id ? "bg-orange-500/5 border-orange-500" : "bg-bg-1 border-border hover:border-text-4"
                   )}
                 >
                   <span className={cn(
                     "text-[10px] font-bold uppercase tracking-widest mb-1 block",
                     clarity === q.id ? "text-orange-500" : "text-text-4"
                   )}>{q.id}</span>
                   <p className="text-xs font-bold text-text-1 mb-0.5">{q.label}</p>
                   <p className="text-[10px] text-text-3 uppercase font-mono">{q.desc}</p>
                 </button>
               ))}
            </div>
          </div>
        </div>

        {/* Model Engine */}
        <div className="arco-card p-8 space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16 blur-[60px]" />
          <div className="flex items-center gap-3">
            <Cpu size={18} className="text-purple-500" />
            <h3 className="text-xs font-bold text-text-2 uppercase tracking-wider">计算引擎</h3>
          </div>
          <div className="space-y-3">
            {[
              { id: 'flux-v1-cinematic', name: 'Flux V1 (电影级)', tag: '高保真', cost: '120 Pts' },
              { id: 'stable-diff-xl', name: 'SDXL 1.0 (高速)', tag: '均衡型', cost: '40 Pts' },
              { id: 'mj-v6-integration', name: 'MJ Bridge V6 (艺术)', tag: '高一致性', cost: '200 Pts' }
            ].map(e => (
              <button 
                key={e.id}
                onClick={() => setEngine(e.id)}
                className={cn(
                   "w-full p-4 rounded-xl border flex items-center justify-between transition-all",
                   engine === e.id ? "bg-purple-500/5 border-purple-500" : "bg-bg-1 border-border hover:border-text-4"
                )}
              >
                <div className="text-left">
                   <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-text-1">{e.name}</span>
                      <span className="text-[10px] px-1 bg-bg-3 border border-border rounded text-text-3 font-mono">{e.tag}</span>
                   </div>
                   <p className="text-[10px] text-text-3 font-mono uppercase tracking-widest">{e.cost}/分镜</p>
                </div>
                {engine === e.id && <div className="w-2 h-2 rounded-full bg-purple-500" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Style Palette */}
      <div className="arco-card p-8 space-y-6 relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full -mr-32 -mt-32 blur-[100px]" />
         <div className="flex items-center gap-3">
            <Palette size={18} className="text-green-600" />
            <h3 className="text-xs font-bold text-text-2 uppercase tracking-wider">视觉风格矩阵</h3>
         </div>
         <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {visualStyles.map(s => (
              <button
                key={s.id}
                onClick={() => setStyle(s.id)}
                className={cn(
                   "p-3 rounded-lg border text-center transition-all flex flex-col items-center justify-center text-xs font-medium",
                   style === s.id ? "bg-green-600/5 border-green-600 text-green-600" : "bg-bg-1 border-border text-text-3 hover:text-text-1 hover:border-text-4"
                )}
              >
                {s.label}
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
           <div key={item.label} className="arco-card p-6 flex flex-col gap-3 hover:border-brand/40 group">
              <div className="text-brand opacity-60 group-hover:opacity-100 transition-opacity">{item.icon}</div>
              <div>
                 <h4 className="text-xs font-bold text-text-1 uppercase tracking-tight mb-1">{item.label}</h4>
                 <p className="text-xs text-text-3 leading-relaxed tracking-tight">{item.desc}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="flex flex-col items-center gap-6 pt-8 border-t border-border">
         <div className="flex items-center gap-4 px-6 py-4 bg-bg-2 rounded-xl border border-border shadow-sm">
            <ShieldCheck size={20} className="text-green-600" />
            <div className="text-left">
               <p className="text-xs font-bold text-text-1 uppercase tracking-wider">配置已通过验证</p>
               <p className="text-[10px] text-text-3 font-mono uppercase">预估单节点负载: 0.14 TFLOPs</p>
            </div>
            <div className="h-8 w-px bg-border mx-2" />
            <button className="text-brand text-xs uppercase font-bold hover:underline">编辑子网</button>
         </div>
         
         <button 
           onClick={() => navigate(`/project/${id}/parsing`)}
           className="arco-btn arco-btn-primary px-12 py-6 rounded-full text-base font-bold gap-4 shadow-xl shadow-brand/20"
         >
           确认并解析剧本 (Confirm & Parse)
           <ChevronRight size={18} />
         </button>
      </div>
    </div>
  );
};

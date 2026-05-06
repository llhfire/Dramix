import React, { useState } from 'react';
import { 
  Play, 
  Save, 
  RotateCw, 
  CheckCircle2, 
  Plus, 
  Settings2, 
  Video, 
  Layers, 
  History,
  Info,
  Maximize2,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useParams, useNavigate } from 'react-router-dom';

export const Workbench = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeShot, setActiveShot] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const mockShots = [
    { id: 'S1', title: 'Street Wide', status: 'ready', prompt: 'Cinematic wide shot of a bustling cyberpunk street at night, neon lights reflecting on wet asphalt.' },
    { id: 'S2', title: 'Hero Close-up', status: 'pending', prompt: 'Extreme close up of a mysterious man with bionic eye, eyes glowing faintly blue.' },
    { id: 'S3', title: 'Bar Ambience', status: 'empty', prompt: 'Medium shot of two characters arguing in a dimly lit bar, smoke swirling in the air.' },
    { id: 'S4', title: 'Data Chip', status: 'empty', prompt: 'Close up of a futuristic data chip being inserted into a glowing interface.' },
  ];

  return (
    <div className="h-[calc(100vh-6.5rem)] -m-8 flex flex-col">
      {/* Top Banner Context */}
      <div className="h-11 border-b border-white/10 px-6 flex items-center justify-between bg-[#12141a]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-[12px] font-bold text-white uppercase tracking-widest">项目: EP_03_命运 / 标识码: 8842-X</h2>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2 text-[12px] text-slate-500 font-mono">
            <Layers size={12} />
            <span>批处理节点: 12/48</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-[12px] font-bold text-slate-500 hover:text-white px-3 py-1 transition-colors uppercase tracking-widest">历史记录</button>
          <div className="h-4 w-px bg-white/10 mx-2" />
          <span className="text-[12px] font-bold text-emerald-400 font-mono">142,850 Pts</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Shot Flow (20%) */}
        <aside className="w-[20%] border-r border-white/5 bg-[#0f1115] flex flex-col">
          <div className="p-3 border-b border-white/5 flex justify-between items-center bg-black/20">
            <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">分镜序列</span>
            <button className="p-1 text-slate-500 hover:text-white transition-colors">
              <Plus size={14} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {mockShots.map((shot, idx) => (
              <button
                key={shot.id}
                onClick={() => setActiveShot(idx)}
                className={cn(
                  "w-full group relative rounded bg-slate-800/10 border p-2 text-left transition-all duration-200",
                  activeShot === idx 
                    ? "bg-blue-600/5 border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.1)]" 
                    : "border-white/5 hover:border-white/10"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={cn(
                    "text-[12px] font-mono px-1 rounded uppercase",
                    activeShot === idx ? "text-blue-400" : "text-slate-600"
                  )}>
                    镜头_{shot.id}_A
                  </span>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    shot.status === 'ready' ? "bg-emerald-500 shadow-[0_0_5px_#10b981]" :
                    shot.status === 'pending' ? "bg-yellow-500" : "bg-slate-800"
                  )} />
                </div>
                <div className="aspect-video rounded bg-black/40 mb-2 overflow-hidden relative border border-white/5">
                  {idx === 0 && <img src="https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&auto=format&fit=crop&q=60" className="w-full h-full object-cover grayscale-[0.3]" alt="" />}
                  {shot.status === 'empty' && (
                    <div className="w-full h-full flex items-center justify-center text-slate-800">
                      <Video size={16} />
                    </div>
                  )}
                </div>
                <p className={cn(
                  "text-[12px] truncate uppercase font-bold tracking-tight",
                  activeShot === idx ? "text-white" : "text-slate-500"
                )}>{shot.id === 'S1' ? '街道全景' : shot.id === 'S2' ? '英雄近景' : shot.id === 'S3' ? '酒吧氛围' : '数据芯片'}</p>
              </button>
            ))}
          </div>
          <button className="m-3 py-2 border border-dashed border-slate-700 hover:border-slate-500 rounded text-[12px] uppercase text-slate-500 transition-colors text-center">
            + 插入分镜
          </button>
        </aside>

        {/* Middle: Metadata Inspector (20%) */}
        <section className="w-[20%] border-r border-white/5 bg-[#12141a] flex flex-col">
          <div className="p-3 border-b border-white/5 bg-black/20">
            <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">属性检视器</span>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* Scene Asset ID */}
            <div>
              <label className="meta-label">场景资产 ID</label>
              <div className="bg-black/40 border border-emerald-500/30 rounded p-2 text-xs font-mono text-emerald-400 flex justify-between">
                <span>SCN_NY_04</span>
                <span className="text-[12px] opacity-50 tracking-tighter">验证通过</span>
              </div>
            </div>

            {/* Character Hash */}
            <div className="space-y-2">
              <label className="meta-label block">角色特征哈希</label>
              <select className="w-full bg-slate-800/40 border border-white/10 rounded p-2 text-xs text-slate-300 outline-none focus:border-blue-500 transition-colors">
                <option>角色_08 (李云凡)</option>
                <option>角色_12 (安雅)</option>
              </select>
            </div>

            {/* Prompt Layer */}
            <div className="space-y-2">
              <label className="meta-label block flex justify-between">
                提示词图层 (元数据)
                <span className="text-[12px] text-blue-500 font-mono tracking-tighter">引擎: Flux-V1</span>
              </label>
              <textarea 
                className="w-full bg-slate-800/40 border border-white/10 rounded p-3 text-[12px] text-slate-300 h-32 outline-none resize-none focus:border-blue-500 transition-colors leading-relaxed"
                value={mockShots[activeShot].prompt}
                onChange={() => {}}
                placeholder="正在准备提示词缓冲区..."
              />
            </div>

            {/* Camera Controls */}
            <div className="space-y-4 pt-4 border-t border-white/5">
               <label className="meta-label block">镜头运动学</label>
               <div className="space-y-4">
                  {[
                    { id: 'ZM', label: '缩放', val: 0.8 },
                    { id: 'PN', label: '平移', val: 0.3 }
                  ].map(ctrl => (
                    <div key={ctrl.id} className="flex items-center gap-3">
                      <span className="text-[12px] w-6 text-slate-500 font-mono">{ctrl.id}</span>
                      <div className="flex-1 h-1 bg-slate-800 rounded relative group">
                        <div 
                          className="absolute h-full bg-blue-600 rounded" 
                          style={{ width: `${ctrl.val * 100}%` }}
                        />
                        <div 
                          className="absolute w-2.5 h-2.5 -top-0.5 bg-blue-500 rounded-full border-2 border-[#12141a] group-hover:scale-125 transition-transform"
                          style={{ left: `calc(${ctrl.val * 100}% - 4px)` }}
                        />
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
          <div className="p-4 bg-black/40 border-t border-white/5 space-y-4">
             <div className="p-3 bg-slate-900 border border-white/5 rounded-lg">
                <div className="flex justify-between text-[12px] mb-1 font-bold">
                  <span className="text-slate-500 uppercase tracking-widest">算力核心负载</span>
                  <span className="text-white font-mono">420 Pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded">
                  <div className="h-full bg-blue-600 w-[60%] rounded" />
                </div>
             </div>
             <button 
              onClick={() => {
                setIsGenerating(true);
                setTimeout(() => setIsGenerating(false), 2000);
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-[12px] font-bold py-3 rounded-lg uppercase tracking-widest shadow-lg shadow-emerald-900/20 transition-all active:scale-95 disabled:opacity-50"
              disabled={isGenerating}
            >
               {isGenerating ? <RotateCw className="animate-spin" size={14} /> : '提交元数据'}
             </button>
          </div>
        </section>

        {/* Right: Visual Generator (60%) */}
        <main className="flex-1 bg-black flex flex-col p-6 overflow-hidden">
          <div className="flex-1 rounded-xl border border-white/10 bg-[#1a1c23] shadow-2xl overflow-hidden flex flex-col relative group">
            {/* Stage Header */}
            <div className="h-10 bg-white/5 px-4 flex items-center justify-between shrink-0">
               <div className="flex items-center gap-4">
                 <span className="text-[12px] text-slate-400 font-mono tracking-tighter uppercase font-bold">
                   项目_集数03_分镜001_{activeShot + 1}_V2.MP4
                 </span>
                 <span className="bg-blue-600 text-[12px] px-1.5 py-0.5 rounded font-bold text-white uppercase tracking-widest">实时输出</span>
               </div>
               <div className="flex items-center gap-3 text-slate-500">
                  <div className="px-2 py-0.5 rounded border border-white/10 text-[12px] font-bold uppercase tracking-widest hover:text-white transition-colors cursor-pointer">A/B 对比</div>
                  <Maximize2 size={14} className="hover:text-white cursor-pointer" />
               </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative bg-gradient-to-br from-[#0c0d10] to-[#1a1c23]">
              {activeShot === 0 ? (
                <video 
                  src="https://v1.cdnpk.net/videvo_files/video/free/2012-09/large_watermarked/Street%20Crossing%20Slow%20Motion%201_videvo_preview.mp4" 
                  className="w-full h-full object-contain"
                  autoPlay
                  loop
                  muted
                />
              ) : (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-[spin_3s_linear_infinite] mx-auto" />
                  <div className="space-y-1">
                    <p className="text-slate-400 text-sm font-medium">正在准备渲染序列 0{activeShot + 1}</p>
                    <p className="text-[12px] text-slate-600 font-mono uppercase tracking-[0.2em]">延迟: 0ms | 引擎: 就绪</p>
                  </div>
                </div>
              )}
            </div>

            {/* Timeline Area */}
            <div className="h-28 bg-[#12141a] border-t border-white/10 p-5 flex flex-col gap-4">
               <div className="flex justify-between items-center text-[12px] font-mono text-slate-600 uppercase">
                  <span>00:00:04:12</span>
                  <div className="flex gap-4">
                    <span>FRAME: 142</span>
                    <span>FPS: 24</span>
                  </div>
                  <span>00:00:15:00</span>
               </div>
               <div className="relative h-12 bg-black/40 rounded border border-white/5 flex items-center overflow-hidden">
                  {/* Keyframe Markers */}
                  <div className="absolute left-[20%] w-[1px] h-full bg-blue-500/30" />
                  <div className="absolute left-[55%] w-[1px] h-full bg-blue-500/30" />
                  <div className="absolute left-[85%] w-[1px] h-full bg-blue-500/30" />
                  
                  {/* Thumbstrip Placeholder */}
                  <div className="flex-1 flex gap-1 h-8 opacity-20 px-1">
                    {[1,2,3,4,5,6,7,8,9,10].map(i => <div key={i} className="flex-1 bg-slate-700 rounded-sm" />)}
                  </div>

                  {/* Playhead */}
                  <div className="absolute left-[40%] w-[1px] h-full bg-red-600 shadow-[0_0_10px_#ef4444] z-10 transition-all">
                     <div className="absolute -top-1 -left-[3.5px] w-2 h-2 bg-red-600 rotate-45" />
                  </div>
               </div>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="h-16 mt-6 flex items-center justify-between shrink-0">
             <div className="flex gap-8">
                <button className="flex flex-col items-center gap-1 group">
                   <div className="w-10 h-10 rounded bg-[#12141a] border border-white/10 flex items-center justify-center group-hover:bg-slate-800 transition-all">
                      <Play size={18} className="text-white ml-0.5" fill="currentColor" />
                   </div>
                   <span className="text-[12px] uppercase font-bold text-slate-600 tracking-widest group-hover:text-slate-400">实时预览</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                   <div className="w-10 h-10 rounded bg-blue-600 border border-white/10 flex items-center justify-center hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40">
                      <Zap size={18} className="text-white" />
                   </div>
                   <span className="text-[12px] uppercase font-bold text-slate-400 tracking-widest">单帧生成</span>
                </button>
             </div>

             <div className="flex items-center gap-8">
                <div className="flex flex-col items-end">
                   <span className="text-[12px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">版本历史</span>
                   <div className="flex gap-1.5">
                      <button className="w-6 h-6 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[12px] font-bold">V2</button>
                      <button className="w-6 h-6 rounded bg-slate-900 text-slate-600 border border-white/5 text-[12px] font-bold hover:text-white transition-colors">V1</button>
                   </div>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <button 
                  onClick={() => navigate(`/project/${id}/video`)}
                  className="px-6 py-2.5 bg-[#12141a] hover:bg-slate-800 border border-white/10 text-white text-[12px] font-bold rounded flex items-center gap-3 transition-all uppercase tracking-widest"
                >
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                   查看成片预览
                </button>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
};

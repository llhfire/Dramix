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
      <div className="h-11 border-b border-border px-6 flex items-center justify-between bg-bg-2">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <h2 className="text-[12px] font-bold text-text-1 uppercase tracking-widest">项目: EP_03_命运 / 标识码: 8842-X</h2>
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2 text-[12px] text-text-3 font-mono">
            <Layers size={12} />
            <span>批处理节点: 12/48</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-[12px] font-bold text-text-3 hover:text-text-1 px-3 py-1 transition-colors uppercase tracking-widest">历史记录</button>
          <div className="h-4 w-px bg-border mx-2" />
          <span className="text-[12px] font-bold text-brand font-mono">142,850 Pts</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Shot Flow (20%) */}
        <aside className="w-[20%] border-r border-border bg-bg-2 flex flex-col">
          <div className="p-3 border-b border-border flex justify-between items-center bg-bg-1/50">
            <span className="text-[12px] font-bold text-text-3 uppercase tracking-widest">分镜序列</span>
            <button className="arco-btn-icon">
              <Plus size={14} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {mockShots.map((shot, idx) => (
              <button
                key={shot.id}
                onClick={() => setActiveShot(idx)}
                className={cn(
                  "w-full group relative rounded border p-2 text-left transition-all duration-200",
                  activeShot === idx 
                    ? "bg-brand/5 border-brand ring-1 ring-brand/20" 
                    : "bg-bg-1 border-border hover:border-brand/40"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={cn(
                    "text-[12px] font-mono px-1 rounded uppercase",
                    activeShot === idx ? "text-brand" : "text-text-3"
                  )}>
                    镜头_{shot.id}_A
                  </span>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    shot.status === 'ready' ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" :
                    shot.status === 'pending' ? "bg-yellow-500" : "bg-bg-3"
                  )} />
                </div>
                <div className="aspect-video rounded bg-bg-3 mb-2 overflow-hidden relative border border-border">
                  {idx === 0 && <img src="https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&auto=format&fit=crop&q=60" className="w-full h-full object-cover grayscale-[0.3]" alt="" />}
                  {shot.status === 'empty' && (
                    <div className="w-full h-full flex items-center justify-center text-text-4">
                      <Video size={16} />
                    </div>
                  )}
                </div>
                <p className={cn(
                  "text-[12px] truncate uppercase font-bold tracking-tight",
                  activeShot === idx ? "text-text-1" : "text-text-3"
                )}>{shot.id === 'S1' ? '街道全景' : shot.id === 'S2' ? '英雄近景' : shot.id === 'S3' ? '酒吧氛围' : '数据芯片'}</p>
              </button>
            ))}
          </div>
          <button className="m-3 py-2 border border-dashed border-border hover:border-text-3 rounded text-[12px] uppercase text-text-3 transition-colors text-center">
            + 插入分镜
          </button>
        </aside>

        {/* Middle: Metadata Inspector (20%) */}
        <section className="w-[20%] border-r border-border bg-bg-2 flex flex-col">
          <div className="p-3 border-b border-border bg-bg-1/50">
            <span className="text-[12px] font-bold text-text-3 uppercase tracking-widest">属性检视器</span>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* Scene Asset ID */}
            <div>
              <label className="text-[11px] font-bold text-text-3 uppercase mb-2 block">场景资产 ID</label>
              <div className="bg-green-500/5 border border-green-500/20 rounded p-2 text-xs font-mono text-green-600 flex justify-between">
                <span>SCN_NY_04</span>
                <span className="text-[12px] opacity-70">通过</span>
              </div>
            </div>

            {/* Character Hash */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-text-3 uppercase block">角色特征哈希</label>
              <select className="w-full bg-bg-1 border border-border rounded p-2 text-xs text-text-1 outline-none focus:border-brand transition-colors">
                <option>角色_08 (李云凡)</option>
                <option>角色_12 (安雅)</option>
              </select>
            </div>

            {/* Prompt Layer */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-text-3 flex justify-between">
                提示词图层
                <span className="text-[11px] text-brand font-mono">引擎: Flux-V1</span>
              </label>
              <textarea 
                className="w-full bg-bg-1 border border-border rounded p-3 text-[12px] text-text-1 h-32 outline-none resize-none focus:border-brand transition-colors leading-relaxed"
                value={mockShots[activeShot].prompt}
                onChange={() => {}}
                placeholder="正在准备提示词缓冲区..."
              />
            </div>

            {/* Camera Controls */}
            <div className="space-y-4 pt-4 border-t border-border">
               <label className="text-[11px] font-bold text-text-3 block uppercase">镜头运动学</label>
               <div className="space-y-4">
                  {[
                    { id: 'ZM', label: '缩放', val: 0.8 },
                    { id: 'PN', label: '平移', val: 0.3 }
                  ].map(ctrl => (
                    <div key={ctrl.id} className="flex items-center gap-3">
                      <span className="text-[12px] w-6 text-text-3 font-mono">{ctrl.id}</span>
                      <div className="flex-1 h-1 bg-bg-3 rounded relative group">
                        <div 
                          className="absolute h-full bg-brand rounded" 
                          style={{ width: `${ctrl.val * 100}%` }}
                        />
                        <div 
                          className="absolute w-2.5 h-2.5 -top-0.5 bg-brand rounded-full border-2 border-bg-2 group-hover:scale-125 transition-transform"
                          style={{ left: `calc(${ctrl.val * 100}% - 4px)` }}
                        />
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
          <div className="p-4 bg-bg-1/50 border-t border-border space-y-4">
             <div className="p-3 bg-bg-2 border border-border rounded-lg shadow-sm">
                <div className="flex justify-between text-[12px] mb-1 font-bold">
                  <span className="text-text-3 uppercase tracking-widest">算力负载</span>
                  <span className="text-text-1 font-mono">420 Pts</span>
                </div>
                <div className="w-full h-1 bg-bg-3 rounded">
                  <div className="h-full bg-brand w-[60%] rounded" />
                </div>
             </div>
             <button 
              onClick={() => {
                setIsGenerating(true);
                setTimeout(() => setIsGenerating(false), 2000);
              }}
              className="arco-btn arco-btn-primary w-full h-10 gap-2"
              disabled={isGenerating}
            >
               {isGenerating ? <RotateCw className="animate-spin" size={14} /> : '提交元数据'}
             </button>
          </div>
        </section>

        {/* Right: Visual Generator (60%) */}
        <main className="flex-1 bg-bg-1 flex flex-col p-6 overflow-hidden">
          <div className="flex-1 bg-black rounded-lg border border-border shadow-md overflow-hidden flex flex-col relative group">
            {/* Stage Header */}
            <div className="h-10 bg-black/40 backdrop-blur px-4 flex items-center justify-between shrink-0 z-10">
               <div className="flex items-center gap-4">
                 <span className="text-[11px] text-white/70 font-mono tracking-tighter uppercase font-medium">
                   项目_集数03_分镜001_{activeShot + 1}_V2.MP4
                 </span>
                 <span className="bg-brand text-[10px] px-1.5 py-0.5 rounded font-bold text-white uppercase tracking-widest">实时输出</span>
               </div>
               <div className="flex items-center gap-3 text-white/50">
                  <div className="px-2 py-0.5 rounded border border-white/20 text-[10px] font-bold uppercase transition-colors hover:text-white cursor-pointer hover:bg-white/5">A/B 对比</div>
                  <Maximize2 size={14} className="hover:text-white cursor-pointer" />
               </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative bg-black">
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
                  <div className="w-16 h-16 rounded-full border-4 border-brand/20 border-t-brand animate-[spin_3s_linear_infinite] mx-auto" />
                  <div className="space-y-1">
                    <p className="text-white/50 text-sm font-medium">正在准备渲染序列 0{activeShot + 1}</p>
                    <p className="text-[11px] text-white/30 font-mono uppercase tracking-[0.2em]">引擎: 就绪</p>
                  </div>
                </div>
              )}
            </div>

            {/* Timeline Area */}
            <div className="h-24 bg-bg-2 border-t border-border p-4 flex flex-col gap-3">
               <div className="flex justify-between items-center text-[10px] font-mono text-text-3 uppercase">
                  <span>00:00:04:12</span>
                  <div className="flex gap-4">
                    <span>FRAME: 142</span>
                    <span>FPS: 24</span>
                  </div>
                  <span>00:00:15:00</span>
               </div>
               <div className="relative h-10 bg-bg-1 rounded border border-border flex items-center overflow-hidden">
                  {/* Keyframe Markers */}
                  <div className="absolute left-[20%] w-[1px] h-full bg-brand/20" />
                  <div className="absolute left-[55%] w-[1px] h-full bg-brand/20" />
                  <div className="absolute left-[85%] w-[1px] h-full bg-brand/20" />
                  
                  {/* Thumbstrip */}
                  <div className="flex-1 flex gap-1 h-6 opacity-30 px-1">
                    {[1,2,3,4,5,6,7,8,9,10,11,12].map(i => <div key={i} className="flex-1 bg-text-4 rounded-sm" />)}
                  </div>

                  {/* Playhead */}
                  <div className="absolute left-[40%] w-[1px] h-full bg-red-600 shadow-[0_0_8px_rgba(239,68,68,0.4)] z-10 transition-all">
                     <div className="absolute -top-1 -left-[3.5px] w-2 h-2 bg-red-600 rotate-45" />
                  </div>
               </div>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="h-16 mt-6 flex items-center justify-between shrink-0">
             <div className="flex gap-6">
                <button className="flex flex-col items-center gap-1 group">
                   <div className="w-10 h-10 rounded bg-bg-2 border border-border flex items-center justify-center group-hover:bg-bg-3 transition-all text-text-2">
                      <Play size={18} fill="currentColor" />
                   </div>
                   <span className="text-[11px] font-medium text-text-3 group-hover:text-text-1">实时预览</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                   <div className="w-10 h-10 rounded bg-brand flex items-center justify-center hover:bg-brand-hover transition-all shadow-lg shadow-brand/20 text-white">
                      <Zap size={18} />
                   </div>
                   <span className="text-[11px] font-medium text-text-3 group-hover:text-text-1">单帧生成</span>
                </button>
             </div>

             <div className="flex items-center gap-8">
                <div className="flex flex-col items-end">
                   <span className="text-[11px] font-medium text-text-3 uppercase mb-1">版本历史</span>
                   <div className="flex gap-1">
                      <button className="w-6 h-6 rounded bg-brand/10 text-brand border border-brand/20 text-[10px] font-bold">V2</button>
                      <button className="w-6 h-6 rounded bg-bg-3 text-text-3 border border-border text-[10px] font-bold hover:text-text-1 transition-colors">V1</button>
                   </div>
                </div>
                <div className="h-10 w-px bg-border" />
                <button 
                  onClick={() => navigate(`/project/${id}/video`)}
                  className="arco-btn arco-btn-secondary h-10 px-6 gap-2"
                >
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                   查看成片预览
                </button>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
};

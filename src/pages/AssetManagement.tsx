import React, { useState } from 'react';
import { 
  User, 
  Map as MapIcon, 
  Fingerprint, 
  Lock, 
  Unlock, 
  RotateCw, 
  CheckCircle2,
  Image as ImageIcon,
  ChevronRight,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface Asset {
  id: string;
  name: string;
  type: 'character' | 'scene';
  description: string;
  isLocked: boolean;
  fingerprint: string;
  images: string[];
}

export const AssetManagement = () => {
  const [activeType, setActiveType] = useState<'character' | 'scene'>('character');
  const [assets, setAssets] = useState<Asset[]>([
    { 
      id: 'CHR_001', 
      name: '李云凡 (Li Yunfan)', 
      type: 'character', 
      description: 'Protagonist, wearing a tattered trench coat, tech-visor, sharp jawline.',
      isLocked: true,
      fingerprint: 'HASH_8842_A9',
      images: ['https://images.unsplash.com/photo-1549490349-8643362247b5?w=200&q=80']
    },
    { 
      id: 'CHR_002', 
      name: '神秘女子 (Shadow)', 
      type: 'character', 
      description: 'Antagonist, sleek leather outfit, neon purple accents, obscured face.',
      isLocked: false,
      fingerprint: 'PENDING_VALIDATION',
      images: []
    },
    { 
      id: 'SCN_001', 
      name: '雨夜天台 (Rooftop Noir)', 
      type: 'scene', 
      description: 'Futuristic rooftop, heavy rain, volumetric neon signs, puddle reflections.',
      isLocked: false,
      fingerprint: 'GEN_REQUIRED',
      images: []
    }
  ]);

  const filteredAssets = assets.filter(a => a.type === activeType);

  const toggleLock = (id: string) => {
    setAssets(prev => prev.map(a => 
      a.id === id ? { ...a, isLocked: !a.isLocked, fingerprint: !a.isLocked ? `LOCKED_${Math.random().toString(36).substr(2, 6).toUpperCase()}` : 'RE-VALIDATING' } : a
    ));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1 uppercase tracking-tight">一致性资产管理</h2>
          <p className="text-xs text-slate-500 font-mono tracking-widest uppercase">库：生产环境就绪 / 完整性计分：极高</p>
        </div>
        <div className="flex gap-2 p-1 bg-[#12141a] border border-white/5 rounded-lg">
          <button 
            onClick={() => setActiveType('character')}
            className={cn(
              "px-4 py-1.5 rounded-md text-[12px] font-bold uppercase tracking-widest transition-all",
              activeType === 'character' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" : "text-slate-500 hover:text-slate-300"
            )}
          >
            角色库
          </button>
          <button 
            onClick={() => setActiveType('scene')}
            className={cn(
              "px-4 py-1.5 rounded-md text-[12px] font-bold uppercase tracking-widest transition-all",
              activeType === 'scene' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" : "text-slate-500 hover:text-slate-300"
            )}
          >
            场景库
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Asset List */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAssets.map((asset, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              key={asset.id}
              className={cn(
                "bg-[#12141a] border rounded-2xl p-5 flex flex-col gap-4 group transition-all",
                asset.isLocked ? "border-emerald-500/20" : "border-white/5 hover:border-blue-500/30"
              )}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded bg-black/40 border flex items-center justify-center font-bold text-[12px] uppercase",
                    asset.isLocked ? "border-emerald-500/30 text-emerald-400" : "border-white/10 text-slate-500"
                  )}>
                    {asset.type === 'character' ? <User size={16} /> : <MapIcon size={16} />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">{asset.name}</h3>
                    <p className="text-[12px] text-slate-600 font-mono tracking-tighter uppercase">{asset.id}</p>
                  </div>
                </div>
                {asset.isLocked && <CheckCircle2 size={16} className="text-emerald-500" />}
              </div>

              <div className="bg-black/20 rounded-xl aspect-[21/9] overflow-hidden border border-white/5 relative">
                {asset.images.length > 0 ? (
                  <img src={asset.images[0]} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" alt="" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-800">
                    <ImageIcon size={24} />
                  </div>
                )}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded text-[12px] font-mono text-slate-400 uppercase border border-white/10">
                  特征映射_V1.1
                </div>
              </div>

              <div className="space-y-4">
                <div>
                   <label className="text-[12px] uppercase font-bold text-slate-600 tracking-widest mb-1.5 block">一致性指纹 (Fingerprint)</label>
                   <div className="bg-black/40 border border-white/5 rounded p-2 text-[12px] font-mono text-blue-400 flex items-center gap-2">
                     <Fingerprint size={12} className="opacity-50" />
                     {asset.fingerprint}
                   </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => toggleLock(asset.id)}
                    className={cn(
                      "flex-1 items-center justify-center gap-2 py-2 rounded text-[12px] font-bold uppercase transition-all flex border",
                      asset.isLocked 
                        ? "bg-slate-800/50 border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10" 
                        : "bg-blue-600/10 border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white"
                    )}
                  >
                    {asset.isLocked ? <Lock size={12} /> : <Unlock size={12} />}
                    {asset.isLocked ? '编辑锁定中' : '锁定一致性'}
                  </button>
                  <button className="px-3 bg-slate-900 border border-white/5 rounded text-slate-500 hover:text-white transition-colors">
                    <RotateCw size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          <button className="border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center gap-3 p-10 hover:bg-white/[0.02] hover:border-white/10 transition-all group">
             <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-700 group-hover:text-slate-400 transition-colors">
               <RotateCw size={24} />
             </div>
             <p className="text-[12px] font-bold text-slate-600 uppercase tracking-widest">重扫描剧本元数据</p>
          </button>
        </div>

        {/* Inspector / Generation Panel */}
        <aside className="bg-[#12141a] border border-white/5 rounded-2xl p-6 shadow-2xl flex flex-col h-full sticky top-8">
           <div className="flex items-center gap-3 mb-8">
             <LayoutGrid size={18} className="text-blue-500" />
             <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">资产生成检视器</h3>
           </div>

           <div className="flex-1 space-y-8">
              <div className="space-y-4">
                 <div className="flex justify-between items-center">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest">视觉风格预设</label>
                    <span className="text-[12px] text-blue-500 font-mono">赛博_黑色电影_04</span>
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                    {['草图', '油画', '电影级', '原画'].map(p => (
                      <button key={p} className={cn(
                        "px-3 py-2 rounded text-[12px] font-bold uppercase transition-all border",
                        p === '电影级' ? "bg-blue-600/10 border-blue-500 shadow-sm text-white" : "bg-black/20 border-white/5 text-slate-600 hover:text-slate-400"
                      )}>{p}</button>
                    ))}
                 </div>
              </div>

              <div className="space-y-4 border-t border-white/5 pt-6">
                 <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">参考图生成 (三视图)</label>
                 <div className="grid grid-cols-3 gap-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="aspect-square bg-black/40 rounded-lg border border-white/5 flex items-center justify-center text-slate-800">
                         <ImageIcon size={16} />
                      </div>
                    ))}
                 </div>
                 <p className="text-[12px] text-slate-600 leading-relaxed uppercase tracking-wider">生成角色三视图将有助于在后续所有分镜中保持面部特征的归一化。</p>
              </div>
           </div>

           <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <div className="flex justify-between text-[12px] mb-2 font-bold uppercase tracking-widest">
                  <span className="text-slate-600">归一化算力成本</span>
                  <span className="text-emerald-400 font-mono">820 Pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded">
                  <div className="h-full bg-emerald-500 w-[85%] rounded shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                </div>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-bold py-3.5 rounded-lg uppercase tracking-[0.25em] shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-2">
                <Zap size={14} className="fill-current" />
                生成大师级资产
              </button>
           </div>
        </aside>
      </div>
    </div>
  );
};

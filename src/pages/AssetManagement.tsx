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
      description: '主角，身着深色大衣，佩戴战术护目镜。',
      isLocked: true,
      fingerprint: 'HASH_8842_A9',
      images: ['https://images.unsplash.com/photo-1549490349-8643362247b5?w=200&q=80']
    },
    { 
      id: 'CHR_002', 
      name: '神秘女子 (Shadow)', 
      type: 'character', 
      description: '反派，黑色皮质套装，紫色霓虹装饰。',
      isLocked: false,
      fingerprint: '等待验证',
      images: []
    },
    { 
      id: 'SCN_001', 
      name: '雨夜天台', 
      type: 'scene', 
      description: '未来的天台，大雨，霓虹灯。',
      isLocked: false,
      fingerprint: '需要生成',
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
          <h2 className="text-3xl font-bold text-text-1 mb-1 uppercase tracking-tight">一致性资产管理</h2>
          <p className="text-xs text-text-3 font-mono tracking-widest uppercase">库：生产环境就绪 / 完整性计分：极高</p>
        </div>
        <div className="flex gap-2 p-1 bg-bg-2 border border-border rounded-lg shadow-sm">
          <button 
            onClick={() => setActiveType('character')}
            className={cn(
              "px-4 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all",
              activeType === 'character' ? "bg-brand text-white shadow-md shadow-brand/20" : "text-text-3 hover:text-text-1"
            )}
          >
            角色库
          </button>
          <button 
            onClick={() => setActiveType('scene')}
            className={cn(
              "px-4 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all",
              activeType === 'scene' ? "bg-brand text-white shadow-md shadow-brand/20" : "text-text-3 hover:text-text-1"
            )}
          >
            场景库
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Asset List */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAssets.map((asset, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              key={asset.id}
              className={cn(
                "arco-card p-5 flex flex-col gap-4 group",
                asset.isLocked ? "border-green-600/30 ring-1 ring-green-600/10" : ""
              )}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded border flex items-center justify-center font-bold text-[11px] uppercase",
                    asset.isLocked ? "bg-green-600/5 border-green-600/20 text-green-600" : "bg-bg-1 border-border text-text-3"
                  )}>
                    {asset.type === 'character' ? <User size={16} /> : <MapIcon size={16} />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-1 uppercase tracking-tight">{asset.name}</h3>
                    <p className="text-[10px] text-text-3 font-mono tracking-tighter uppercase">{asset.id}</p>
                  </div>
                </div>
                {asset.isLocked && <CheckCircle2 size={16} className="text-green-600" />}
              </div>

              <div className="bg-bg-1 rounded-xl aspect-[21/9] overflow-hidden border border-border relative">
                {asset.images.length > 0 ? (
                  <img src={asset.images[0]} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" alt="" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-text-4">
                    <ImageIcon size={24} />
                  </div>
                )}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded text-[10px] font-mono text-white/80 uppercase border border-white/10">
                  特征映射_V1.1
                </div>
              </div>

              <div className="space-y-4">
                <div>
                   <label className="text-[11px] uppercase font-bold text-text-3 tracking-widest mb-1.5 block">一致性指纹</label>
                   <div className="bg-bg-1 border border-border rounded p-2 text-[11px] font-mono text-brand flex items-center gap-2">
                     <Fingerprint size={12} className="opacity-50" />
                     {asset.fingerprint}
                   </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => toggleLock(asset.id)}
                    className={cn(
                      "arco-btn flex-1 h-9 gap-2",
                      asset.isLocked 
                        ? "arco-btn-secondary border-green-600/20 text-green-600 hover:bg-green-600/5 transition-all" 
                        : "arco-btn-primary"
                    )}
                  >
                    {asset.isLocked ? <Lock size={12} /> : <Unlock size={12} />}
                    {asset.isLocked ? '已锁定' : '锁定资产'}
                  </button>
                  <button className="arco-btn-icon h-9 w-9 bg-bg-2 border border-border text-text-3 hover:text-text-1">
                    <RotateCw size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          <button className="border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-3 p-10 hover:bg-bg-2 hover:border-brand/40 transition-all group">
             <div className="w-12 h-12 rounded-full bg-bg-1 flex items-center justify-center text-text-4 group-hover:text-brand transition-colors">
               <RotateCw size={24} />
             </div>
             <p className="text-[11px] font-bold text-text-3 uppercase tracking-widest">扫描新剧本</p>
          </button>
        </div>

        {/* Inspector / Generation Panel */}
        <aside className="arco-card p-6 shadow-md flex flex-col h-full sticky top-8">
           <div className="flex items-center gap-3 mb-6">
             <LayoutGrid size={18} className="text-brand" />
             <h3 className="text-xs font-bold text-text-1 uppercase tracking-wider">资产生成检视器</h3>
           </div>

           <div className="flex-1 space-y-6">
              <div className="space-y-4">
                 <div className="flex justify-between items-center">
                    <label className="text-[11px] font-bold text-text-3 uppercase tracking-widest">风格预设</label>
                    <span className="text-[11px] text-brand font-mono">赛博_04</span>
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                    {['草图', '油画', '电影级', '原画'].map(p => (
                      <button key={p} className={cn(
                        "px-3 py-2 rounded text-[11px] font-bold uppercase transition-all border",
                        p === '电影级' ? "bg-brand/5 border-brand text-brand" : "bg-bg-1 border-border text-text-3 hover:border-text-4 hover:text-text-1"
                      )}>{p}</button>
                    ))}
                 </div>
              </div>

              <div className="space-y-4 border-t border-border pt-6">
                 <label className="text-[11px] font-bold text-text-3 uppercase tracking-widest block">三视图参考</label>
                 <div className="grid grid-cols-3 gap-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="aspect-square bg-bg-1 rounded-lg border border-border flex items-center justify-center text-text-4">
                         <ImageIcon size={16} />
                      </div>
                    ))}
                 </div>
                 <p className="text-[11px] text-text-3 leading-relaxed tracking-tight">生成三视图有助于保持面部特征一致性。</p>
              </div>
           </div>

           <div className="mt-auto space-y-4 pt-6 border-t border-border">
              <div className="p-3 bg-bg-1 rounded-xl border border-border shadow-sm">
                <div className="flex justify-between text-[11px] mb-2 font-bold uppercase tracking-widest">
                  <span className="text-text-3">预计一致性负载</span>
                  <span className="text-green-600 font-mono">820 Pts</span>
                </div>
                <div className="w-full h-1 bg-bg-3 rounded">
                  <div className="h-full bg-green-600 w-[85%] rounded" />
                </div>
              </div>
              <button className="arco-btn arco-btn-primary w-full h-12 gap-2 shadow-lg shadow-brand/20">
                <Zap size={14} />
                生成大师级资产
              </button>
           </div>
        </aside>
      </div>
    </div>

  );
};

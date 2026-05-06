import React, { useState } from 'react';
import { 
  FileText, 
  Users, 
  Globe, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  MapPin, 
  Zap, 
  Lock, 
  Unlock,
  ChevronRight,
  ChevronDown,
  BarChart3,
  Brain,
  Sparkles,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

// --- Mock Data ---
const EPISODE_GROUPS = [
  { 
    id: 'start', 
    label: '起 (1-15集)', 
    episodes: Array.from({ length: 15 }, (_, i) => ({ 
      id: i + 1, 
      title: `第 ${i + 1} 集：${i === 0 ? '豪门弃子回归' : '重逢初恋'}`, 
      status: i < 5 ? 'confirmed' : 'tweak' 
    })) 
  },
  { 
    id: 'development', 
    label: '承 (16-35集)', 
    episodes: Array.from({ length: 20 }, (_, i) => ({ 
      id: i + 16, 
      title: `第 ${i + 16} 集：真相初现`, 
      status: 'tweak' 
    })) 
  },
  { 
    id: 'climax', 
    label: '转 (36-50集)', 
    episodes: Array.from({ length: 15 }, (_, i) => ({ 
      id: i + 36, 
      title: `第 ${i + 36} 集：生死决战`, 
      status: 'pending' 
    })) 
  },
  { 
    id: 'end', 
    label: '合 (51-60集)', 
    episodes: Array.from({ length: 10 }, (_, i) => ({ 
      id: i + 51, 
      title: `第 ${i + 51} 集：大结局`, 
      status: 'pending' 
    })) 
  },
];

const CHARACTER_HIERARCHY = {
  protagonists: [
    { name: '叶辰', role: '主角', motive: '复仇与真相', trait: '冷酷、高智商', image: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=100&h=100&fit=crop' },
    { name: '林婉儿', role: '女主', motive: '守护家族', trait: '温柔、坚韧', image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=100&h=100&fit=crop' },
  ],
  supporting: [
    { name: '周博文', role: '反派', motive: '权力欲望', trait: '阴险', image: 'https://images.unsplash.com/photo-1560972550-aba3456b5564?w=100&h=100&fit=crop' },
  ],
  npc: [
    { name: '刘管家', role: 'NPC', motive: '效忠叶家', trait: '忠诚' },
  ]
};

const AUDIT_RADAR_DATA = [
  { subject: '逻辑性', A: 85, fullMark: 100 },
  { subject: '合理性', A: 70, fullMark: 100 },
  { subject: '节奏感', A: 95, fullMark: 100 },
  { subject: '勾子密度', A: 90, fullMark: 100 },
  { subject: '人设一致', A: 75, fullMark: 100 },
];

const RHYTHM_WAVE_DATA = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  heat: Math.sin(i / 2) * 20 + 70 + (Math.random() * 10),
}));

const AUDIT_ALERTS = [
  { type: 'error', category: '故事逻辑', content: '第20集提到的死者在45集剧本中突然出现，存在因果冲突。', resolve: '修正角色姓名或调整出场序列' },
  { type: 'warning', category: '合理性', content: '男主在第12集的决策过于软弱，与“冷酷总裁”人设不符。', resolve: '调整对话语气，增强决策果断性' },
  { type: 'info', category: '角色弧度', content: '女主目前缺乏独立动机，建议在25-30集增加个人成长戏。', resolve: '增加事业线冲突' },
];

export const ScriptParsing = () => {
  const [activeTab, setActiveTab] = useState<'outline' | 'characters' | 'episodes'>('outline');
  const [selectedEp, setSelectedEp] = useState(1);
  const [locked, setLocked] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['start']);

  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex bg-[#0c0d10] h-[calc(100vh-140px)] -m-8 relative">
      {/* 1. Middle Content Area (Now with no global left sidebar) */}
      <main className="flex-1 flex flex-col bg-[#0c0d10] overflow-hidden">
        {/* Top Tabs */}
        <div className="h-14 border-b border-white/5 flex items-center px-8 bg-black/20 gap-8 shrink-0">
          {[
            { id: 'outline', label: '全案大纲', icon: Layers },
            { id: 'characters', label: '角色图谱', icon: Users },
            { id: 'episodes', label: '分集详情', icon: FileText },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 h-full border-b-2 transition-all text-xs font-bold uppercase tracking-widest",
                activeTab === tab.id ? "border-blue-500 text-white" : "border-transparent text-slate-600 hover:text-slate-400"
              )}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
          
          <div className="ml-auto">
             <button 
               onClick={() => setLocked(!locked)}
               className={cn(
                 "flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                 locked ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30" : "bg-blue-600 text-white"
               )}
             >
               {locked ? <Lock size={12} /> : <Unlock size={12} />}
               {locked ? '已锁定元数据' : '确认并锁定'}
             </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative">
          <AnimatePresence mode="wait">
            {activeTab === 'outline' && (
              <motion.div
                key="outline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-6xl mx-auto space-y-8 p-12"
              >
                {/* Hero Section: Summary & Rhythm */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Global Summary: The Narrative Anchor */}
                  <div className="lg:col-span-12 xl:col-span-8 group">
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <FileText size={12} className="text-blue-500" />
                      核心叙事全案 (Master Narrative)
                    </h4>
                    <div className="bg-[#12141a] border border-white/5 rounded-[2rem] p-10 leading-[1.8] text-slate-300 text-xl font-serif shadow-2xl shadow-black/40 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full -mr-16 -mt-16" />
                      叶辰曾是顶级世家叶家的接班人，十五年前在一场蓄谋已久的浩劫中失去双亲并被驱逐。十五年后，他带着无尽的财富与惊天医术强势回归，却发现当年的仇敌已经渗透到了社会的各个角落。面对昔日爱人林婉儿的误解与新势力的挑战，他展开了一场跨越时空的复仇计划。
                    </div>
                  </div>

                  {/* High-Level Status: The Quick Look */}
                  <div className="lg:col-span-12 xl:col-span-4 grid grid-cols-2 gap-4">
                    <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-6 flex flex-col justify-center items-center text-center">
                       <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">推荐分级</span>
                       <span className="text-2xl font-black text-white">S+</span>
                    </div>
                    <div className="bg-purple-600/10 border border-purple-500/20 rounded-3xl p-6 flex flex-col justify-center items-center text-center">
                       <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">勾子密度</span>
                       <span className="text-2xl font-black text-white">92%</span>
                    </div>
                    <div className="col-span-2 bg-[#12141a] border border-white/5 rounded-3xl p-6 flex items-center justify-between">
                       <div className="text-left">
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">剧作字数</span>
                          <span className="text-sm font-bold text-white uppercase">450k Words</span>
                       </div>
                       <Sparkles size={20} className="text-white/20" />
                    </div>
                  </div>
                </div>

                {/* Secondary Section: World Rules & Rhythm */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Dramatic Curve: The Pulse */}
                  <div className="lg:col-span-2 space-y-4">
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] flex items-center gap-2">
                      <BarChart3 size={12} className="text-blue-500" />
                      全剧节奏脉冲 (Dramatic Pulse)
                    </h4>
                    <div className="h-72 bg-[#12141a]/30 rounded-[2rem] border border-white/5 p-8 relative shadow-inner group">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={RHYTHM_WAVE_DATA}>
                          <defs>
                            <linearGradient id="colorHeat" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#12141a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                            labelStyle={{ color: '#64748b', fontSize: '10px' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="heat" 
                            stroke="#3b82f6" 
                            fillOpacity={1} 
                            fill="url(#colorHeat)" 
                            strokeWidth={3}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                      <div className="flex justify-between mt-6 px-4 text-[10px] font-black text-slate-700 uppercase tracking-[0.3em]">
                         <span>EP 01: 觉醒</span>
                         <span>EP 45: 决裂</span>
                         <span>EP 60: 终焉</span>
                      </div>
                    </div>
                  </div>

                  {/* World Building: The Rules */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] flex items-center gap-2">
                       <Globe size={12} className="text-purple-500" />
                       基调与设定 (World Rules)
                    </h4>
                    <div className="space-y-4">
                       <div className="bg-[#12141a] p-6 rounded-3xl border border-white/5 space-y-4">
                          <div className="flex items-center gap-3">
                             <Zap size={14} className="text-blue-500" />
                             <span className="text-[10px] font-bold text-white uppercase tracking-widest">题材核心</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                             {['豪门逆袭', '都市战神', '隐婚甜宠'].map(tag => (
                               <span key={tag} className="px-3 py-1 rounded bg-black/40 text-slate-500 text-[10px] border border-white/5 shadow-sm">{tag}</span>
                             ))}
                          </div>
                       </div>
                       
                       <div className="bg-[#12141a] p-6 rounded-3xl border border-white/5 space-y-3">
                          <div className="flex items-center gap-3">
                             <MapPin size={14} className="text-emerald-500" />
                             <span className="text-[10px] font-bold text-white uppercase tracking-widest">关键地理</span>
                          </div>
                          <div className="space-y-2">
                             {['叶家老宅', '云端会所'].map(loc => (
                               <div key={loc} className="flex items-center gap-3 text-[10px] text-slate-400 group cursor-default">
                                  <div className="w-1 h-1 rounded-full bg-emerald-500 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)] transition-all" />
                                  {loc}
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'characters' && (
              <motion.div
                key="characters"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-12 p-12"
              >
                {/* Character Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em]">主角团 (Protagonists)</h4>
                      <div className="grid grid-cols-1 gap-4">
                        {CHARACTER_HIERARCHY.protagonists.map(p => (
                          <div key={p.name} className="bg-[#12141a] border border-white/5 rounded-2xl p-6 flex gap-6 group hover:border-blue-500/30 transition-all">
                             <div className="w-16 h-16 rounded-xl bg-slate-800 shrink-0 overflow-hidden">
                               <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                             </div>
                             <div className="space-y-1">
                               <h5 className="text-white font-bold">{p.name}</h5>
                               <p className="text-[10px] text-slate-500 uppercase font-mono">{p.trait} | {p.motive}</p>
                               <div className="flex gap-2 mt-2">
                                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-bold">主力性格</span>
                                  <span className="px-2 py-0.5 rounded bg-white/5 text-slate-500 text-[10px] font-bold">全案一致性: 98%</span>
                               </div>
                             </div>
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">反派与配角 (Antagonists)</h4>
                      <div className="grid grid-cols-1 gap-4">
                        {CHARACTER_HIERARCHY.supporting.map(p => (
                          <div key={p.name} className="bg-[#12141a] border border-white/5 rounded-2xl p-6 flex gap-6 group hover:border-orange-500/30 transition-all">
                             <div className="w-16 h-16 rounded-xl bg-slate-800 shrink-0 overflow-hidden">
                               <img src={p.image} className="w-full h-full object-cover grayscale" />
                             </div>
                             <div className="space-y-1">
                               <h5 className="text-white font-bold">{p.name}</h5>
                               <p className="text-[10px] text-slate-500 uppercase font-mono">{p.trait} | {p.motive}</p>
                               <div className="flex gap-2 mt-2">
                                  <span className="px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 text-[10px] font-bold">对抗性极强</span>
                               </div>
                             </div>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </motion.div>
            )}



            {activeTab === 'episodes' && (
              <motion.div
                key="episodes"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-full"
              >
                {/* Embedded Tree Sidebar */}
                <aside className="w-64 border-r border-white/5 flex flex-col bg-[#0f1115] shrink-0 sticky top-0 h-full">
                  <div className="p-6 border-b border-white/5">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">分集选择</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold text-xs">剧情解析索引</span>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto no-scrollbar py-2">
                    {EPISODE_GROUPS.map(group => (
                      <div key={group.id} className="mb-1">
                        <button 
                          onClick={() => toggleGroup(group.id)}
                          className="w-full px-5 py-2 flex items-center justify-between text-slate-400 hover:text-white transition-colors"
                        >
                          <div className="flex items-center gap-2">
                             {expandedGroups.includes(group.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                             <span className="text-[10px] font-bold uppercase tracking-tight">{group.label}</span>
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {expandedGroups.includes(group.id) && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              {group.episodes.map(ep => (
                                <button
                                  key={ep.id}
                                  onClick={() => setSelectedEp(ep.id)}
                                  className={cn(
                                    "w-full pl-10 pr-5 py-2 flex items-center justify-between group transition-all",
                                    selectedEp === ep.id ? "bg-blue-600/10 text-blue-400" : "text-slate-600 hover:text-slate-400"
                                  )}
                                >
                                  <span className="text-[10px] truncate">{ep.title}</span>
                                  {ep.status === 'confirmed' && <CheckCircle2 size={8} className="text-emerald-500" />}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </aside>

                {/* Episode Content */}
                <div className="flex-1 overflow-y-auto p-12 no-scrollbar">
                  <div className="bg-[#12141a] border border-white/5 rounded-3xl p-8">
                    <div className="flex justify-between items-start mb-8">
                       <div>
                          <h4 className="text-2xl font-bold text-white mb-2">第 {selectedEp} 集详情解析</h4>
                          <p className="text-xs text-slate-500 font-mono">STATUS: AI_PARSED_READY / TOKEN_USAGE: 420</p>
                       </div>
                       <button className="flex items-center gap-2 px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] font-bold text-white uppercase tracking-widest transition-all">
                          <RefreshCw size={12} className="text-blue-500" />
                          重新解析本集
                       </button>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                       <div className="space-y-8">
                          <div>
                             <h5 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">核心冲突 (Conflict)</h5>
                             <p className="text-sm text-slate-400 leading-relaxed">
                                叶辰在林家年年会中展示了太极龙戒，引起了顶级商会会长的注意。周博文挑拨失败，男主地位稳步上升。
                             </p>
                          </div>
                          <div>
                             <h5 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">情绪钩子 (Hook)</h5>
                             <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                                <p className="text-xs text-emerald-400 italic">“这枚戒指，曾让你林家飞黄腾达，现在，它将让你们跌入深渊。”</p>
                             </div>
                          </div>
                       </div>
                       
                       <div className="space-y-6">
                          <div className="flex gap-12">
                             <div>
                                <h5 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">登场角色</h5>
                                <div className="flex gap-2">
                                   <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-400">叶</div>
                                   <div className="w-8 h-8 rounded-full bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-[10px] font-bold text-pink-400">林</div>
                                   <div className="w-8 h-8 rounded-full bg-slate-700/50 flex items-center justify-center text-[10px] font-bold text-slate-400">+3</div>
                                </div>
                             </div>
                             <div>
                                <h5 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">关键道具</h5>
                                <div className="px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-lg text-[10px] text-orange-400 font-bold">太极龙戒</div>
                             </div>
                          </div>
                          <div>
                             <h5 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">视觉建议 (Prompt Presets)</h5>
                             <div className="p-4 bg-black/40 rounded-xl space-y-2 font-mono text-[10px] text-slate-500">
                                <p>Environment: Luxurious banquet hall, gold and white theme.</p>
                                <p>Lighting: Soft rim light, high-end cinematic feel.</p>
                                <p>Color Grade: Warm highlights, deep cool shadows.</p>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* 3. Right Sidebar: AI Audit Panel */}
      <aside className="w-80 border-l border-white/5 flex flex-col bg-[#0f1115] overflow-hidden text-slate-300">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/20">
           <div className="flex items-center gap-2">
              <Brain size={16} className="text-purple-500" />
              <h3 className="text-xs font-bold text-white uppercase tracking-widest">AI 智审面板</h3>
           </div>
           <div className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 text-[10px] font-bold">V4.2_PRO</div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
           {/* Radar Chart */}
           <div className="p-6">
              <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">多维度剧作评分 (Dramatic Scoring)</h4>
              <div className="h-48 flex items-center justify-center bg-black/20 rounded-2xl border border-white/5">
                <ResponsiveContainer width="100%" height="100%">
                   <RadarChart cx="50%" cy="50%" outerRadius="80%" data={AUDIT_RADAR_DATA}>
                      <PolarGrid stroke="#ffffff10" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 8 }} />
                      <Radar
                        name="Project Alpha"
                        dataKey="A"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.6}
                      />
                   </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex justify-between items-center px-2">
                 <span className="text-[10px] text-slate-500 uppercase">综合得分</span>
                 <span className="text-lg font-black text-blue-500 font-mono">82 <span className="text-[10px] text-slate-600">/ 100</span></span>
              </div>
           </div>

           {/* Alerts Section */}
           <div className="px-6 py-4 space-y-4">
              <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">逻辑与合理性判定 (Logic Check)</h4>
              {AUDIT_ALERTS.map((alert, i) => (
                <div key={i} className={cn(
                  "p-4 rounded-2xl border transition-all hover:scale-[1.02]",
                  alert.type === 'error' ? "bg-red-500/5 border-red-500/20" :
                  alert.type === 'warning' ? "bg-orange-500/5 border-orange-500/20" : "bg-blue-500/5 border-blue-500/20"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                     {alert.type === 'error' ? <AlertCircle size={14} className="text-red-500" /> : 
                      alert.type === 'warning' ? <AlertCircle size={14} className="text-orange-500" /> : <Info size={14} className="text-blue-500" />}
                     <span className={cn(
                       "text-[10px] font-bold uppercase tracking-widest",
                       alert.type === 'error' ? "text-red-500" : alert.type === 'warning' ? "text-orange-500" : "text-blue-500"
                     )}>{alert.category}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-3">{alert.content}</p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 bg-black/40 px-3 py-2 rounded-lg border border-white/5">
                     <Sparkles size={10} className="text-purple-500" />
                     <span>建议: {alert.resolve}</span>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Global Action */}
        <div className="p-6 border-t border-white/5 bg-black/20">
           <button className="w-full py-3 bg-white text-black rounded-xl text-[11px] font-black uppercase tracking-[0.2em] hover:scale-[0.98] transition-all shadow-xl shadow-blue-900/10">
              确认并锁定元数据
           </button>
        </div>
      </aside>
    </div>
  );
};

const RefreshCw = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);

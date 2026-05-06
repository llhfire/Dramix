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
    <div className="flex bg-bg-1 h-[calc(100vh-140px)] -m-8 relative border-t border-border">
      {/* 1. Middle Content Area */}
      <main className="flex-1 flex flex-col bg-bg-1 overflow-hidden">
        {/* Top Tabs */}
        <div className="h-12 border-b border-border flex items-center px-8 bg-bg-2 gap-8 shrink-0">
          {[
            { id: 'outline', label: '全案大纲', icon: Layers },
            { id: 'characters', label: '角色图谱', icon: Users },
            { id: 'episodes', label: '分集详情', icon: FileText },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 h-full border-b-2 transition-all text-sm font-medium",
                activeTab === tab.id ? "border-brand text-brand" : "border-transparent text-text-3 hover:text-text-1"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
          
          <div className="ml-auto">
             <button 
               onClick={() => setLocked(!locked)}
               className={cn(
                 "arco-btn h-8 gap-2",
                 locked ? "arco-btn-secondary text-green-500 border-green-500/20" : "arco-btn-primary"
               )}
             >
               {locked ? <Lock size={14} /> : <Unlock size={14} />}
               {locked ? '已锁定' : '锁定元数据'}
             </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative bg-bg-1">
          <AnimatePresence mode="wait">
            {activeTab === 'outline' && (
              <motion.div
                key="outline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-6xl mx-auto space-y-6 p-8"
              >
                {/* Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-12 xl:col-span-8">
                    <h4 className="text-xs font-semibold text-text-3 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <FileText size={14} />
                      全案故事梗概
                    </h4>
                    <div className="arco-card p-8 leading-relaxed text-text-1 text-lg border-l-4 border-l-brand">
                      叶辰曾是顶级世家叶家的接班人，十五年前在一场蓄谋已久的浩劫中失去双亲并被驱逐。十五年后，他带着无尽的财富与惊天医术强势回归，却发现当年的仇敌已经渗透到了社会的各个角落。面对昔日爱人林婉儿的误解与新势力的挑战，他展开了一场跨越时空的复仇计划。
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="lg:col-span-12 xl:col-span-4 grid grid-cols-2 gap-4">
                    <div className="arco-card p-6 flex flex-col justify-center items-center text-center bg-brand/5">
                       <span className="text-xs font-medium text-brand uppercase tracking-wider mb-1">推荐分级</span>
                       <span className="text-3xl font-bold text-text-1">S+</span>
                    </div>
                    <div className="arco-card p-6 flex flex-col justify-center items-center text-center bg-orange-500/5">
                       <span className="text-xs font-medium text-orange-500 uppercase tracking-wider mb-1">勾子密度</span>
                       <span className="text-3xl font-bold text-text-1">92%</span>
                    </div>
                    <div className="col-span-2 arco-card p-4 flex items-center justify-between">
                       <div>
                          <span className="text-xs text-text-3 uppercase block mb-1">剧作字数</span>
                          <span className="text-sm font-bold text-text-1 uppercase">450k Words</span>
                       </div>
                       <Sparkles size={20} className="text-text-4" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-3">
                    <h4 className="text-xs font-semibold text-text-3 uppercase tracking-wider flex items-center gap-2">
                      <BarChart3 size={14} />
                      全剧节奏脉冲
                    </h4>
                    <div className="h-64 arco-card p-6 relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={RHYTHM_WAVE_DATA}>
                          <defs>
                            <linearGradient id="colorHeat" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#165DFF" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#165DFF" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#232324', border: '1px solid #333335', borderRadius: '4px' }}
                            itemStyle={{ color: '#F5F5F5', fontSize: '12px' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="heat" 
                            stroke="#165DFF" 
                            fillOpacity={1} 
                            fill="url(#colorHeat)" 
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                      <div className="flex justify-between mt-4 px-2 text-[11px] font-medium text-text-4 uppercase">
                         <span>EP 01: 觉醒</span>
                         <span>EP 45: 决裂</span>
                         <span>EP 60: 终焉</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-text-3 uppercase tracking-wider flex items-center gap-2">
                       <Globe size={14} />
                       基调与设定
                    </h4>
                    <div className="space-y-4">
                       <div className="arco-card p-5 space-y-4">
                          <div className="flex items-center gap-2">
                             <Zap size={14} className="text-brand" />
                             <span className="text-xs font-bold text-text-1 uppercase">题材核心</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                             {['豪门逆袭', '都市战神', '隐婚甜宠'].map(tag => (
                               <span key={tag} className="arco-tag arco-tag-blue">{tag}</span>
                             ))}
                          </div>
                       </div>
                       
                       <div className="arco-card p-5 space-y-3">
                          <div className="flex items-center gap-2">
                             <MapPin size={14} className="text-green-500" />
                             <span className="text-xs font-bold text-text-1 uppercase">关键地点</span>
                          </div>
                          <div className="space-y-2">
                             {['叶家老宅', '云端会所', '神秘医馆'].map(loc => (
                               <div key={loc} className="flex items-center gap-3 text-xs text-text-2 group">
                                  <div className="w-1 h-1 rounded-full bg-green-500" />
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
                className="space-y-8 p-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-3">
                      <h4 className="text-xs font-bold text-brand uppercase tracking-wider">主角团</h4>
                      <div className="grid grid-cols-1 gap-3">
                        {CHARACTER_HIERARCHY.protagonists.map(p => (
                          <div key={p.name} className="arco-card p-4 flex gap-4 group hover:border-brand/40">
                             <div className="w-14 h-14 rounded bg-bg-3 shrink-0 overflow-hidden border border-border">
                               <img src={p.image} className="w-full h-full object-cover transition-all" />
                             </div>
                             <div className="space-y-1 py-0.5">
                               <h5 className="text-sm font-bold text-text-1">{p.name}</h5>
                               <p className="text-xs text-text-3">{p.trait}</p>
                               <div className="flex gap-2 mt-2">
                                  <span className="arco-tag arco-tag-blue">核心</span>
                                  <span className="text-[10px] text-text-4 uppercase font-mono">Consistency 98%</span>
                               </div>
                             </div>
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="space-y-3">
                      <h4 className="text-xs font-bold text-orange-500 uppercase tracking-wider">冲突方</h4>
                      <div className="grid grid-cols-1 gap-3">
                        {CHARACTER_HIERARCHY.supporting.map(p => (
                          <div key={p.name} className="arco-card p-4 flex gap-4 group hover:border-orange-500/40">
                             <div className="w-14 h-14 rounded bg-bg-3 shrink-0 overflow-hidden border border-border">
                               <img src={p.image} className="w-full h-full object-cover" />
                             </div>
                             <div className="space-y-1 py-0.5">
                               <h5 className="text-sm font-bold text-text-1">{p.name}</h5>
                               <p className="text-xs text-text-3">{p.role} · {p.trait}</p>
                               <div className="flex gap-2 mt-2">
                                  <span className="arco-tag arco-tag-orange">对抗性</span>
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
                <aside className="w-64 border-r border-border flex flex-col bg-bg-1 shrink-0 sticky top-0 h-full">
                  <div className="p-4 border-b border-border">
                    <h3 className="text-xs font-semibold text-text-3 uppercase tracking-wider mb-2">剧集导航</h3>
                  </div>
                  <div className="flex-1 overflow-y-auto no-scrollbar py-2">
                    {EPISODE_GROUPS.map(group => (
                      <div key={group.id} className="mb-1 px-2">
                        <button 
                          onClick={() => toggleGroup(group.id)}
                          className="w-full px-4 py-2 flex items-center justify-between text-text-3 hover:text-text-1 transition-colors rounded hover:bg-bg-3"
                        >
                          <div className="flex items-center gap-2">
                             {expandedGroups.includes(group.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                             <span className="text-xs font-bold uppercase tracking-tight">{group.label}</span>
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {expandedGroups.includes(group.id) && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden mt-1"
                            >
                              {group.episodes.map(ep => (
                                <button
                                  key={ep.id}
                                  onClick={() => setSelectedEp(ep.id)}
                                  className={cn(
                                    "w-full pl-10 pr-4 py-1.5 flex items-center justify-between group transition-all text-xs rounded mb-0.5",
                                    selectedEp === ep.id ? "bg-brand/10 text-brand font-medium" : "text-text-3 hover:bg-bg-3 hover:text-text-2"
                                  )}
                                >
                                  <span className="truncate">{ep.title}</span>
                                  {ep.status === 'confirmed' && <CheckCircle2 size={12} className="text-green-500" />}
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
                <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-bg-1">
                  <div className="arco-card p-8">
                    <div className="flex justify-between items-start mb-8">
                       <div>
                          <h4 className="text-xl font-bold text-text-1 mb-1">第 {selectedEp} 集详情</h4>
                          <p className="text-xs text-text-4 font-mono">STATUS: AI_PARSED_READY · TOKEN: 420</p>
                       </div>
                       <button className="arco-btn arco-btn-secondary h-8 gap-2">
                          <RefreshCw size={14} className="text-brand" />
                          重新解析
                       </button>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                       <div className="space-y-6">
                          <div>
                             <h5 className="text-xs font-bold text-text-3 uppercase tracking-wider mb-2">叙事冲突</h5>
                             <p className="text-sm text-text-2 leading-relaxed">
                                叶辰在林家年年会中展示了太极龙戒，引起了顶级商会会长的注意。周博文挑拨失败，男主地位稳步上升。
                             </p>
                          </div>
                          <div>
                             <h5 className="text-xs font-bold text-text-3 uppercase tracking-wider mb-2">情绪钩子</h5>
                             <div className="p-4 bg-green-500/5 border border-green-500/20 rounded">
                                <p className="text-xs text-green-500 italic">“这枚戒指，曾让你林家飞黄腾达，现在，它将让你们跌入深渊。”</p>
                             </div>
                          </div>
                       </div>
                       
                       <div className="space-y-6">
                          <div className="flex gap-8">
                             <div>
                                <h5 className="text-xs font-bold text-text-3 uppercase tracking-wider mb-2">主要角色</h5>
                                <div className="flex -space-x-2">
                                   <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-xs font-bold border border-bg-2">叶</div>
                                   <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-xs font-bold border border-bg-2">林</div>
                                   <div className="w-8 h-8 rounded-full bg-bg-3 text-text-3 flex items-center justify-center text-xs font-bold border border-bg-2">+3</div>
                                </div>
                             </div>
                             <div>
                                <h5 className="text-xs font-bold text-text-3 uppercase tracking-wider mb-2">核心道具</h5>
                                <span className="arco-tag arco-tag-orange">太极龙戒</span>
                             </div>
                          </div>
                          <div>
                             <h5 className="text-xs font-bold text-text-3 uppercase tracking-wider mb-2">视觉风格建议</h5>
                             <div className="p-4 bg-bg-3/50 border border-border rounded space-y-1.5 font-mono text-xs text-text-3">
                                <p>Environment: Luxurious banquet hall, high-key lighting.</p>
                                <p>Lighting: Soft rim light, cinematic shadows.</p>
                                <p>Grade: Modern high-end, neutral tones.</p>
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
      <aside className="w-72 border-l border-border flex flex-col bg-bg-1 overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-bg-3/20">
           <div className="flex items-center gap-2">
              <Brain size={16} className="text-brand" />
              <h3 className="text-sm font-bold text-text-1">AI 智审</h3>
           </div>
           <span className="px-2 py-0.5 rounded bg-brand/10 text-brand text-[10px] font-bold">V4.2</span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar py-4 px-5 space-y-6">
           {/* Radar Chart */}
           <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-text-4 uppercase tracking-wider">剧作多维评分</h4>
              <div className="h-44 flex items-center justify-center bg-bg-3/30 rounded-lg border border-border">
                <ResponsiveContainer width="100%" height="100%">
                   <RadarChart cx="50%" cy="50%" outerRadius="80%" data={AUDIT_RADAR_DATA}>
                      <PolarGrid stroke="#ffffff05" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#86909C', fontSize: 10 }} />
                      <Radar
                        name="Project Alpha"
                        dataKey="A"
                        stroke="#165DFF"
                        fill="#165DFF"
                        fillOpacity={0.4}
                      />
                   </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between items-center bg-brand/5 p-3 rounded-lg border border-brand/20">
                 <span className="text-xs text-brand font-medium">综合指数</span>
                 <span className="text-xl font-bold text-brand font-mono">82<span className="text-xs opacity-50 ml-1">/100</span></span>
              </div>
           </div>

           {/* Alerts Section */}
           <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-text-4 uppercase tracking-wider">逻辑检测提醒</h4>
              {AUDIT_ALERTS.map((alert, i) => (
                <div key={i} className={cn(
                  "p-4 rounded-lg border",
                  alert.type === 'error' ? "bg-red-500/5 border-red-500/20" :
                  alert.type === 'warning' ? "bg-orange-500/5 border-orange-500/20" : "bg-brand/5 border-brand/20"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                     {alert.type === 'error' ? <AlertCircle size={14} className="text-red-500" /> : 
                      alert.type === 'warning' ? <AlertCircle size={14} className="text-orange-500" /> : <Info size={14} className="text-brand" />}
                     <span className={cn(
                       "text-xs font-bold",
                       alert.type === 'error' ? "text-red-500" : alert.type === 'warning' ? "text-orange-500" : "text-brand"
                     )}>{alert.category}</span>
                  </div>
                  <p className="text-xs text-text-3 leading-relaxed mb-3">{alert.content}</p>
                  <div className="flex items-center gap-2 text-[10px] text-text-4 bg-bg-3 px-2 py-1.5 rounded">
                     <Sparkles size={10} className="text-brand" />
                     <span className="truncate">建议: {alert.resolve}</span>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="p-4 border-t border-border bg-bg-3/20">
           <button className="arco-btn arco-btn-primary w-full h-10">
              确认并同步资产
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

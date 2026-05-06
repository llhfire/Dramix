import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  Maximize,
  Users,
  Map,
  Box,
  Brain,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const EPISODES = [
  { id: 1, title: '第一集：重生之谜', duration: '02:45', status: 'ready' },
  { id: 2, title: '第二集：豪门恩怨', duration: '03:10', status: 'ready' },
  { id: 3, title: '第三集：暗流涌动', duration: '02:55', status: 'processing' },
  { id: 4, title: '第四集：真相大白', duration: '03:20', status: 'pending' },
];

const ASSETS = {
  roles: ['叶辰 (主角)', '林婉儿 (女主)', '周博文 (反派)'],
  scenes: ['豪门别墅-客厅', '深夜雨街', '高级办公室'],
  props: ['传家玉佩', '限量版跑车', '机密文件夹']
};

const SHOTS = [
  { id: 1, label: 'Shot 01', time: '00:00', roles: ['叶辰 (主角)'], scenes: ['豪门别墅-客厅'], props: ['传家玉佩'] },
  { id: 2, label: 'Shot 02', time: '00:15', roles: ['叶辰 (主角)', '林婉儿 (女主)'], scenes: ['豪门别墅-客厅'], props: [] },
  { id: 3, label: 'Shot 03', time: '00:42', roles: ['周博文 (反派)'], scenes: ['高级办公室'], props: ['机密文件夹'] },
  { id: 4, label: 'Shot 04', time: '01:10', roles: ['叶辰 (主角)'], scenes: ['深夜雨街'], props: ['限量版跑车'] },
  { id: 5, label: 'Shot 05', time: '01:45', roles: ['林婉儿 (女主)'], scenes: ['豪门别墅-客厅'], props: ['传家玉佩'] },
  { id: 6, label: 'Shot 06', time: '02:10', roles: ['叶辰 (主角)', '周博文 (反派)'], scenes: ['高级办公室'], props: ['限量版跑车'] },
];

const AI_REVIEWS = [
  { category: '资产一致性', type: 'success', content: '由于应用了全局Lora，叶辰在所有镜头中的面部特征保持了98%的一致性。' },
  { category: '剧情连续性', type: 'warning', content: '镜头34到35的雨势大小略有差异，建议在渲染设置中统一雨点密度。' },
  { category: '节奏感', type: 'info', content: '后半段打斗戏码动作帧率建议提升至30fps，以增强打击感。' },
  { category: '分集钩子', type: 'success', content: '片尾留白恰到好处，玉佩破碎的特写极大增强了用户的点击欲望。' }
];

export const VideoPreview = () => {
  const [currentEp, setCurrentEp] = useState(EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeShotId, setActiveShotId] = useState(3);

  const activeShot = SHOTS.find(s => s.id === activeShotId) || SHOTS[0];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side: Video Player & Assets */}
        <div className="lg:col-span-3 space-y-6">
          {/* Main Player */}
          <div className="bg-black rounded-3xl overflow-hidden aspect-video relative group shadow-2xl shadow-blue-900/20 border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {/* Mock Video Content */}
            <div className="w-full h-full flex items-center justify-center bg-[#12141a]">
               <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto border border-blue-500/30">
                    <Play size={32} className="text-blue-500 fill-current" />
                  </div>
                  <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
                    正在播放: {currentEp.title} | {activeShot.label}
                  </p>
               </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-6">
                <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-blue-400">
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
                  <span>{activeShot.time}</span>
                  <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 transition-all duration-500" 
                      style={{ width: `${(activeShotId / SHOTS.length) * 100}%` }} 
                    />
                  </div>
                  <span>{currentEp.duration}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white/70">
                <Volume2 size={20} />
                <Maximize size={20} />
              </div>
            </div>
          </div>

          {/* Shots Timeline */}
          <div className="bg-[#12141a]/50 p-1 rounded-2xl border border-white/5 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {SHOTS.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveShotId(s.id)}
                className={cn(
                  "px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border mt-1 mb-1 first:ml-1 last:mr-1",
                  activeShotId === s.id 
                    ? "bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20" 
                    : "bg-black/20 border-white/5 text-slate-500 hover:border-white/20 hover:text-slate-300"
                )}
              >
                {s.label} <span className="ml-2 font-mono opacity-50">{s.time}</span>
              </button>
            ))}
          </div>

          {/* Asset Tracking Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: '角色 (Roles)', icon: Users, data: activeShot.roles, color: 'text-blue-400' },
              { label: '场景 (Scenes)', icon: Map, data: activeShot.scenes, color: 'text-purple-400' },
              { label: '道具 (Props)', icon: Box, data: activeShot.props, color: 'text-orange-400' }
            ].map(col => (
              <div key={col.label} className="bg-[#12141a] border border-white/5 rounded-3xl p-6 shadow-lg shadow-black/20">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-5 flex items-center gap-2">
                  <col.icon size={14} className={col.color} />
                  {col.label}
                </h4>
                <div className="space-y-2">
                  {col.data.length > 0 ? col.data.map(item => (
                    <div key={item} className="group relative overflow-hidden text-xs text-white bg-white/5 px-4 py-3 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all">
                      <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-all" />
                      <span className="relative z-10">{item}</span>
                    </div>
                  )) : (
                    <div className="text-[10px] text-slate-700 italic px-4 py-3 border border-dashed border-white/5 rounded-xl">
                      暂无相关资产
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: AI Review & Episode List */}
        <div className="space-y-6">
          {/* Episode Selector */}
          <div className="bg-[#12141a] border border-white/5 rounded-3xl p-6 shadow-xl">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Play size={14} className="text-blue-500" />
              剧集成片列表
            </h3>
            <div className="space-y-2">
              {EPISODES.map(ep => (
                <button
                  key={ep.id}
                  onClick={() => setCurrentEp(ep)}
                  className={cn(
                    "w-full p-4 rounded-xl border flex items-center justify-between transition-all text-left",
                    currentEp.id === ep.id 
                      ? "bg-blue-600/10 border-blue-500/50" 
                      : "bg-black/20 border-white/5 hover:border-white/10"
                  )}
                >
                  <div className="space-y-1">
                    <p className={cn("text-xs font-bold uppercase", currentEp.id === ep.id ? "text-white" : "text-slate-400")}>
                      {ep.title}
                    </p>
                    <p className="text-[10px] font-mono text-slate-600 tracking-tighter">{ep.duration} | 1080P</p>
                  </div>
                  {ep.status === 'ready' ? (
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  ) : (
                    <Sparkles size={16} className="text-purple-500 animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* AI Review Panel */}
          <div className="bg-[#12141a] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-purple-600/10 transition-all" />
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Brain size={16} className="text-purple-500" />
              AI 智能审阅汇报
            </h3>
            <div className="space-y-4">
              {AI_REVIEWS.map((review, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{review.category}</span>
                    {review.type === 'success' ? <CheckCircle2 size={12} className="text-emerald-500" /> : <AlertCircle size={12} className="text-orange-500" />}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 py-3 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20">
               按审阅意见优化 (Auto-Fix)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

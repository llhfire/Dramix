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
          <div className="bg-black rounded-2xl overflow-hidden aspect-video relative group shadow-lg border border-border">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {/* Mock Video Content */}
            <div className="w-full h-full flex items-center justify-center bg-black">
               <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-brand/20 rounded-full flex items-center justify-center mx-auto border border-brand/30">
                    <Play size={32} className="text-brand fill-current" />
                  </div>
                  <p className="text-white/50 font-mono text-xs uppercase tracking-widest">
                    正在播放: {currentEp.title} | {activeShot.label}
                  </p>
               </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity z-10 backdrop-blur-sm bg-black/20">
              <div className="flex items-center gap-6">
                <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-brand">
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <div className="flex items-center gap-4 text-[11px] font-mono text-white/70">
                  <span>{activeShot.time}</span>
                  <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand transition-all duration-500" 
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
          <div className="bg-bg-2 p-1 rounded-xl border border-border flex items-center gap-1 overflow-x-auto no-scrollbar shadow-sm">
            {SHOTS.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveShotId(s.id)}
                className={cn(
                  "px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap border my-1 first:ml-1 last:mr-1",
                  activeShotId === s.id 
                    ? "bg-brand border-brand text-white shadow-md shadow-brand/20 font-bold" 
                    : "bg-bg-1 border-border text-text-3 hover:border-text-4 hover:text-text-1"
                )}
              >
                {s.label} <span className={cn("ml-2 font-mono opacity-50", activeShotId === s.id ? "text-white" : "")}>{s.time}</span>
              </button>
            ))}
          </div>

          {/* Asset Tracking Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: '角色', icon: Users, data: activeShot.roles, color: 'text-brand', bgColor: 'bg-brand/5' },
              { label: '场景', icon: Map, data: activeShot.scenes, color: 'text-purple-600', bgColor: 'bg-purple-600/5' },
              { label: '道具', icon: Box, data: activeShot.props, color: 'text-orange-600', bgColor: 'bg-orange-600/5' }
            ].map(col => (
              <div key={col.label} className="arco-card p-6">
                <h4 className="text-[11px] font-bold text-text-3 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <div className={cn("w-6 h-6 rounded flex items-center justify-center", col.bgColor, col.color)}>
                    <col.icon size={14} />
                  </div>
                  {col.label}
                </h4>
                <div className="space-y-2">
                  {col.data.length > 0 ? col.data.map(item => (
                    <div key={item} className="group relative overflow-hidden text-xs text-text-1 bg-bg-1 px-4 py-3 rounded-lg border border-border hover:border-brand/30 transition-all">
                      <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/5 transition-all" />
                      <span className="relative z-10">{item}</span>
                    </div>
                  )) : (
                    <div className="text-[11px] text-text-4 italic px-4 py-3 border border-dashed border-border rounded-lg">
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
          <div className="arco-card p-6 shadow-md">
            <h3 className="text-xs font-bold text-text-1 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Play size={14} className="text-brand" />
              剧集成片列表
            </h3>
            <div className="space-y-2">
              {EPISODES.map(ep => (
                <button
                  key={ep.id}
                  onClick={() => setCurrentEp(ep)}
                  className={cn(
                    "w-full p-4 rounded-lg border flex items-center justify-between transition-all text-left",
                    currentEp.id === ep.id 
                      ? "bg-brand/5 border-brand shadow-sm" 
                      : "bg-bg-1 border-border hover:border-text-4"
                  )}
                >
                  <div className="space-y-1">
                    <p className={cn("text-xs font-bold uppercase", currentEp.id === ep.id ? "text-text-1" : "text-text-3")}>
                      {ep.title}
                    </p>
                    <p className="text-[10px] font-mono text-text-4 tracking-tighter">{ep.duration} | 1080P</p>
                  </div>
                  {ep.status === 'ready' ? (
                    <CheckCircle2 size={16} className="text-green-600" />
                  ) : (
                    <Sparkles size={16} className="text-purple-500 animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* AI Review Panel */}
          <div className="arco-card p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16 blur-2xl transition-all" />
            <h3 className="text-xs font-bold text-text-1 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Brain size={16} className="text-purple-600" />
              AI 智能审阅汇报
            </h3>
            <div className="space-y-4">
              {AI_REVIEWS.map((review, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-text-3 uppercase tracking-widest">{review.category}</span>
                    {review.type === 'success' ? <CheckCircle2 size={12} className="text-green-600" /> : <AlertCircle size={12} className="text-orange-500" />}
                  </div>
                  <p className="text-xs text-text-2 leading-relaxed bg-bg-1 p-3 rounded-lg border border-border">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
            
            <button className="arco-btn arco-btn-primary w-full h-11 mt-6 text-[11px] font-bold uppercase tracking-wider shadow-md shadow-brand/20">
               按审阅意见优化 (Auto-Fix)
            </button>
          </div>
        </div>
      </div>
    </div>

  );
};

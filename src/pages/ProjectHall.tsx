import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Play, Clock, Zap, Box, Film, Upload, FileText, X, ChevronRight } from 'lucide-react';
import { MOCK_PROJECTS } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

import { useNavigate } from 'react-router-dom';

export const ProjectHall = () => {
  const navigate = useNavigate();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-tight">项目大厅</h2>
          <p className="text-sm text-slate-500 font-mono">工作区：活跃中 / 活跃节点：14</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase transition-all shadow-lg shadow-blue-600/20 active:scale-95 tracking-widest"
        >
          <Plus size={18} />
          新建生产项目
        </button>
      </header>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '活跃管线', value: '12', icon: Play, color: 'text-blue-400' },
          { label: '累计渲染', value: '1.4k', icon: Zap, color: 'text-emerald-400' },
          { label: '算力消耗', value: '28.5k', icon: Clock, color: 'text-purple-400' },
          { label: '在线节点', value: '08', icon: Box, color: 'text-blue-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#12141a] border border-white/5 p-5 rounded-xl shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500" />
            <p className="text-[12px] font-bold text-slate-600 uppercase tracking-widest mb-2 relative z-10">{stat.label}</p>
            <div className="flex items-center justify-between relative z-10">
              <span className="text-2xl font-mono font-bold text-white">{stat.value}</span>
              <stat.icon className={stat.color} size={18} />
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal Overlay */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#12141a] border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center text-blue-500 border border-blue-500/20">
                    <Upload size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">上传剧本元数据</h3>
                    <p className="text-[12px] text-slate-500 font-mono uppercase">支持 PDF / DOCX / TXT / JSON</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowUploadModal(false)}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-10">
                <div 
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      setUploadedFile(e.dataTransfer.files[0]);
                    }
                  }}
                  className={cn(
                    "border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group",
                    dragging ? "border-blue-500 bg-blue-500/5" : "border-white/5 bg-black/20 hover:border-white/20 hover:bg-white/[0.02]",
                    uploadedFile ? "border-emerald-500/50 bg-emerald-500/[0.02]" : ""
                  )}
                  onClick={() => {
                    // Trigger hidden file input or just simulate for this demo
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.onchange = (e: any) => {
                      if (e.target.files[0]) setUploadedFile(e.target.files[0]);
                    };
                    input.click();
                  }}
                >
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center transition-all",
                    uploadedFile ? "bg-emerald-600 text-white" : dragging ? "bg-blue-600 text-white scale-110" : "bg-white/5 text-slate-600 group-hover:text-slate-400 group-hover:scale-110"
                  )}>
                    <FileText size={32} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-white mb-1 uppercase tracking-tight">
                      {uploadedFile ? uploadedFile.name : "点击或拖拽文件至此"}
                    </p>
                    <p className="text-[12px] text-slate-500 uppercase tracking-widest leading-relaxed">
                      {uploadedFile ? "剧本元数据已锁定，请确认配置" : "上传后系统将自动解析场景、角色与道具元数据"}
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                   <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col gap-2">
                     <span className="text-[12px] font-bold text-slate-600 uppercase tracking-[0.2em]">解析引擎</span>
                     <span className="text-[12px] font-bold text-blue-500 font-mono uppercase">Dramix GPT-4o Agent</span>
                   </div>
                   <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col gap-2">
                     <span className="text-[12px] font-bold text-slate-600 uppercase tracking-[0.2em]">隐私协议</span>
                     <span className="text-[12px] font-bold text-emerald-500 font-mono uppercase">AES-256 加密存储</span>
                   </div>
                </div>

                <button 
                  disabled={!uploadedFile}
                  onClick={() => navigate('/project/NEW_PROJ/config')}
                  className={cn(
                    "w-full mt-8 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-2",
                    uploadedFile 
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-600/20" 
                      : "bg-white/5 text-slate-700 cursor-not-allowed"
                  )}
                >
                  确认解析 (Start Analysis)
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-[#12141a] p-1.5 rounded-xl border border-white/5 shadow-inner">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={16} />
          <input 
            type="text" 
            placeholder="筛选项目 / 输入搜索指令..." 
            className="w-full bg-transparent border-none focus:ring-0 pl-11 pr-4 py-2.5 text-[12px] text-slate-400 font-mono uppercase tracking-widest"
          />
        </div>
        <div className="h-6 w-px bg-white/5" />
        <button className="flex items-center gap-2 px-6 py-2 text-[12px] uppercase font-bold text-slate-500 hover:text-white transition-colors tracking-widest">
          <Filter size={14} />
          高级筛选
        </button>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_PROJECTS.map((project, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={project.id}
            onClick={() => navigate(`/project/${project.id}/workbench`)}
            className="group bg-[#12141a] border border-white/5 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all cursor-pointer relative shadow-lg hover:shadow-emerald-500/5"
          >
            <div className="aspect-[21/9] relative overflow-hidden">
              {project.thumbnail ? (
                <img src={project.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.5] group-hover:grayscale-0" alt={project.name} />
              ) : (
                <div className="w-full h-full bg-[#1a1c23] flex items-center justify-center">
                  <Film size={24} className="text-slate-800" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#12141a] to-transparent" />
              <div className="absolute top-4 left-4">
                <span className={cn(
                  "px-2.5 py-0.5 rounded text-[12px] font-bold uppercase tracking-[0.1em] border backdrop-blur-md",
                  project.status === 'production' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]" :
                  project.status === 'asset_setup' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                  "bg-orange-500/10 text-orange-400 border-orange-500/20"
                )}>
                  {project.status === 'production' ? '制片中' : 
                   project.status === 'asset_setup' ? '资产配置' : '剧本解析'}
                </span>
              </div>
            </div>

            <div className="p-6 relative">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors uppercase tracking-wider truncate mb-1">{project.name}</h3>
                  <p className="text-[12px] text-slate-600 font-mono">最后修改: {project.lastModified}</p>
                </div>
                <button className="text-slate-700 hover:text-white transition-colors ml-4">
                  <MoreVertical size={16} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[12px] uppercase font-bold mb-2 tracking-widest">
                    <span className="text-slate-500">制作管线负载</span>
                    <span className="text-slate-300 font-mono">{project.progress}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-1000 shadow-[0_0_8px_rgba(16,185,129,0.3)]" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <Zap size={12} className="text-emerald-500" />
                    <span className="text-[12px] text-slate-500 font-bold uppercase tracking-tighter">成本: <span className="text-white font-mono">{project.computeUsage} pts</span></span>
                  </div>
                  <button className="text-[12px] font-bold text-blue-500 hover:text-white uppercase tracking-[0.2em] px-4 py-1.5 bg-blue-500/5 hover:bg-blue-600 rounded-lg transition-all border border-blue-500/20">
                    进入工作流
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

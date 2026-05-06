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
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-1 mb-1 tracking-tight">项目大厅</h2>
          <div className="flex items-center gap-2 text-sm text-text-3">
             <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-brand" /> 活跃工作区</span>
             <span className="text-text-4">|</span>
             <span>节点在线: 14</span>
          </div>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="arco-btn arco-btn-primary gap-2"
        >
          <Plus size={16} />
          新建生产项目
        </button>
      </header>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '活跃管线', value: '12', icon: Play, color: 'text-brand', bgColor: 'bg-brand/5' },
          { label: '累计渲染', value: '1.4k', icon: Zap, color: 'text-green-600', bgColor: 'bg-green-600/5' },
          { label: '算力消耗', value: '28.5k', icon: Clock, color: 'text-orange-600', bgColor: 'bg-orange-600/5' },
          { label: '在线节点', value: '08', icon: Box, color: 'text-brand', bgColor: 'bg-brand/5' },
        ].map((stat, i) => (
          <div key={i} className="arco-card p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-text-3 font-medium mb-1 uppercase tracking-wider">{stat.label}</p>
              <div className="text-2xl font-mono font-bold text-text-1">{stat.value}</div>
            </div>
            <div className={cn("w-10 h-10 rounded flex items-center justify-center", stat.bgColor, stat.color)}>
              <stat.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal Overlay */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-bg-2 border border-border w-full max-w-lg rounded-lg overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-bg-3/30">
                <div className="flex items-center gap-3">
                  <Upload size={18} className="text-brand" />
                  <h3 className="text-base font-bold text-text-1">新建项目</h3>
                </div>
                <button 
                  onClick={() => setShowUploadModal(false)}
                  className="arco-btn-icon"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-8">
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
                    "border-2 border-dashed rounded-lg p-10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer",
                    dragging ? "border-brand bg-brand/5" : "border-border bg-bg-1 hover:border-text-4 hover:bg-bg-3/20",
                    uploadedFile ? "border-green-500/50 bg-green-500/5" : ""
                  )}
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.onchange = (e: any) => {
                      if (e.target.files[0]) setUploadedFile(e.target.files[0]);
                    };
                    input.click();
                  }}
                >
                  <div className={cn(
                    "w-12 h-12 rounded flex items-center justify-center transition-all",
                    uploadedFile ? "bg-green-500 text-white" : dragging ? "bg-brand text-white" : "bg-bg-3 text-text-3"
                  )}>
                    <FileText size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-text-1 mb-1">
                      {uploadedFile ? uploadedFile.name : "点击或拖拽剧本文件"}
                    </p>
                    <p className="text-xs text-text-4">
                      {uploadedFile ? "已准备就绪，点击下方按钮开始" : "支持 PDF, DOCX, TXT 格式"}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                   <div className="flex items-center justify-between text-xs px-2">
                     <span className="text-text-3 uppercase tracking-wider">解析引擎</span>
                     <span className="text-brand font-medium">Dramix GPT-4o Agent</span>
                   </div>
                   <div className="flex items-center justify-between text-xs px-2">
                     <span className="text-text-3 uppercase tracking-wider">安全协议</span>
                     <span className="text-green-500 font-medium font-mono">TLS 1.3 + AES-256</span>
                   </div>
                </div>

                <button 
                  disabled={!uploadedFile}
                  onClick={() => navigate('/project/NEW_PROJ/config')}
                  className="arco-btn arco-btn-primary w-full mt-8 h-10 gap-2"
                >
                  开始解析
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-bg-2 px-3 py-1.5 rounded-lg border border-border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-4" size={14} />
          <input 
            type="text" 
            placeholder="搜索项目名称或 ID..." 
            className="w-full bg-transparent border-none focus:ring-0 pl-9 pr-4 py-2 text-sm text-text-1 placeholder:text-text-4"
          />
        </div>
        <div className="h-6 w-px bg-border" />
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-2 hover:text-text-1 transition-colors">
          <Filter size={14} />
          筛选器
        </button>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PROJECTS.map((project, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={project.id}
            onClick={() => navigate(`/project/${project.id}/workbench`)}
            className="arco-card group overflow-hidden cursor-pointer flex flex-col"
          >
            <div className="aspect-video relative overflow-hidden bg-bg-3">
              {project.thumbnail ? (
                <img src={project.thumbnail} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={project.name} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Film size={32} className="text-text-4/20" />
                </div>
              )}
              <div className="absolute top-3 left-3">
                <span className={cn(
                  "arco-tag",
                  project.status === 'production' ? "arco-tag-green" :
                  project.status === 'asset_setup' ? "arco-tag-blue" :
                  "arco-tag-orange"
                )}>
                  {project.status === 'production' ? '制片中' : 
                   project.status === 'asset_setup' ? '资产配置' : '剧本解析'}
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-text-1 truncate group-hover:text-brand transition-colors">{project.name}</h3>
                  <p className="text-xs text-text-4 mt-1">更新于 {project.lastModified}</p>
                </div>
                <button className="arco-btn-icon -mr-2">
                  <MoreVertical size={16} />
                </button>
              </div>

              <div className="mt-auto pt-4 space-y-4 border-t border-border/50">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-text-3">制作管线负载</span>
                    <span className="text-text-1 font-mono">{project.progress}%</span>
                  </div>
                  <div className="h-1 w-full bg-bg-3 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand transition-all duration-1000" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Zap size={14} className="text-text-3" />
                    <span className="text-xs text-text-3">算力消耗: <span className="text-text-1 font-mono">{project.computeUsage}</span></span>
                  </div>
                  <button className="arco-btn arco-btn-outline h-7 px-3 text-xs">
                    进入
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

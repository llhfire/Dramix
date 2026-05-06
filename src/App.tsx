import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProjectHall } from './pages/ProjectHall';
import { ProjectConfig } from './pages/ProjectConfig';
import { Workbench } from './pages/Workbench';
import { Resources } from './pages/Resources';
import { ScriptParsing } from './pages/ScriptParsing';
import { AssetManagement } from './pages/AssetManagement';
import { Team } from './pages/Team';
import { VideoPreview } from './pages/VideoPreview';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ProjectHall />} />
          <Route path="/project/:id/config" element={<ProjectConfig />} />
          <Route path="/project/:id/parsing" element={<ScriptParsing />} />
          <Route path="/project/:id/assets" element={<AssetManagement />} />
          <Route path="/project/:id/workbench" element={<Workbench />} />
          <Route path="/project/:id/video" element={<VideoPreview />} />
          <Route path="/admin/team" element={<Team />} />
          <Route path="/admin/resources" element={<Resources />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

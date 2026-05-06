import { Project, ResourceUsage } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: '都市战神：归来',
    status: 'production',
    progress: 65,
    computeUsage: 4500,
    lastModified: '2024-03-20',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 'p2',
    name: '重生之我是豪门继承人',
    status: 'asset_setup',
    progress: 20,
    computeUsage: 1200,
    lastModified: '2024-03-19',
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 'p3',
    name: '落魄赘婿的秘密',
    status: 'parsing',
    progress: 10,
    computeUsage: 300,
    lastModified: '2024-03-18',
  }
];

export const MOCK_USAGE: ResourceUsage[] = [
  { date: '03-14', video: 400, script: 120, asset: 80 },
  { date: '03-15', video: 300, script: 150, asset: 100 },
  { date: '03-16', video: 600, script: 200, asset: 120 },
  { date: '03-17', video: 800, script: 180, asset: 250 },
  { date: '03-18', video: 450, script: 140, asset: 180 },
  { date: '03-19', video: 900, script: 300, asset: 400 },
  { date: '03-20', video: 1200, script: 250, asset: 500 },
];

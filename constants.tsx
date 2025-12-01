import React from 'react';
import { ExperimentOption } from './types';

export const EXPERIMENT_OPTIONS: ExperimentOption[] = [
  { id: 'oxygen_kmno4', title: '高锰酸钾制取氧气', difficulty: '中等', color: 'bg-blue-500' },
  { id: 'co2_lab', title: '实验室制取二氧化碳', difficulty: '简单', color: 'bg-green-500' },
  { id: 'hydrogen_zinc', title: '锌与稀硫酸反应制取氢气', difficulty: '中等', color: 'bg-indigo-500' },
  { id: 'iron_oxygen', title: '铁丝在氧气中燃烧', difficulty: '简单', color: 'bg-orange-500' },
  { id: 'neutralization', title: '酸碱中和反应', difficulty: '简单', color: 'bg-pink-500' },
  { id: 'copper_sulfate', title: '硫酸铜晶体的结晶', difficulty: '困难', color: 'bg-teal-500' },
];

export const ICONS = {
  BackArrow: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6"/>
    </svg>
  ),
  Beaker: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/>
    </svg>
  ),
  Check: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Info: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
    </svg>
  ),
  Science: (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.8 9.2A5.5 5.5 0 0 1 12 18.5"/><path d="M9.2 14.8A5.5 5.5 0 0 1 12 5.5"/><path d="M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z"/><path d="m21 8-6 4"/><path d="m3 8 6 4"/><path d="m12 3 0 6"/><path d="m12 21 0-6"/>
    </svg>
  )
};
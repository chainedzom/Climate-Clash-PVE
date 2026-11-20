import type { LevelConfig, LocalizedText } from "../types";
import { level01 } from "./level01";

export interface LevelEntry {
  id: number;
  title: LocalizedText;
  description: LocalizedText;
  implemented: boolean;
  gameplay?: LevelConfig;
}

export const levels: readonly LevelEntry[] = [
  {
    id: 1,
    title: { en: "Campus", "zh-CN": "校园环境" },
    description: {
      en: "Level 1 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 1 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: true,
    gameplay: level01,
  },
  {
    id: 2,
    title: { en: "Placeholder 2", "zh-CN": "占位主题 2" },
    description: {
      en: "Level 2 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 2 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: false,
  },
  {
    id: 3,
    title: { en: "Placeholder 3", "zh-CN": "占位主题 3" },
    description: {
      en: "Level 3 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 3 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: false,
  },
  {
    id: 4,
    title: { en: "Placeholder 4", "zh-CN": "占位主题 4" },
    description: {
      en: "Level 4 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 4 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: false,
  },
  {
    id: 5,
    title: { en: "Placeholder 5", "zh-CN": "占位主题 5" },
    description: {
      en: "Level 5 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 5 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: false,
  },
];

export function findLevel(id: number): LevelEntry | undefined {
  return levels.find((level) => level.id === id);
}

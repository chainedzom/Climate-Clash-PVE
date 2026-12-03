import type { LevelConfig, LocalizedText } from "../types";
import { level01 } from "./level01";
import { level02 } from "./level02";
import { level03 } from "./level03";

export interface LevelEntry {
  id: number;
  title: LocalizedText;
  description: LocalizedText;
  illustration: string;
  implemented: boolean;
  hidden?: boolean;
  showPostSurvey?: boolean;
  gameplay?: LevelConfig;
}

export const levels: readonly LevelEntry[] = [
  {
    id: 1,
    illustration: "levels/Level_01.jpg",
    title: { en: "Campus", "zh-CN": "校园" },
    description: {
      en: `The bell rings, and a new day begins on campus. However, behind this seemingly peaceful daily routine,
           the environment is quietly paying the price—hot water runs continuously in dormitory bathrooms; 
           exhaust fumes from solo commuters blend into the morning mist; 
           delivery stations are piled high with "fast fashion" packages in single-use packaging; 
           leftover food piles up on cafeteria trays; recycling signs by trash bins are ignored; 
           and air conditioners and fans in classrooms run all night long without anyone paying attention… 
           These small, everyday habits—which we've come to take for granted—
           are gradually depleting the campus's energy and resources.`,
      "zh-CN": `铃声响起，新的一天在校园里开始。然而，看似平静的日常背后，环境正在悄悄付出代价——
              宿舍浴室里热水长流不歇，通勤路上单人驾车的尾气汇入晨雾，快递站堆满了一次性包装的“快时尚”包裹，
              食堂餐盘里剩饭越堆越高，垃圾桶前的分类标牌形同虚设，教室的空调和风扇彻夜运转无人问津……
              这些习以为常的小事，正在一点点消耗着校园的能源与资源。`,
    },
    implemented: true,
    gameplay: level01,
  },
  {
    id: 2,
    illustration: "levels/Level_02.jpg",
    title: { en: "City", "zh-CN": "城市" },
    description: {
      en: "Level 2 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 2 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: true,
    gameplay: level02,
  },
  {
    id: 3,
    illustration: "levels/Level_03.png",
    title: { en: "Ocean", "zh-CN": "海洋" },
    description: {
      en: "Level 3 description placeholder. Theme details and educational context will be added here.",
      "zh-CN": "关卡 3 介绍占位文字。主题详情与教育背景将在此补充。",
    },
    implemented: true,
    gameplay: level03,
  },
  {
    id: 4,
    illustration: "levels/Level_04.png",
    title: { en: "Level under development...", "zh-CN": "关卡待开发..." },
    showPostSurvey: true,
    description: {
      en: "More levels are still under development… Thank you for playing! If you completed the pre-survey before playing, please take a few minutes to click the link below and complete the post-survey. Thank you so much for your support!",
      "zh-CN": "后续关卡尚未开发……感谢您的游玩！如您在游玩前填写了pre-survey，请花几分钟的时间点击以下链接以继续完成post-survey。万分感谢您的支持！",
    },
    implemented: false,
  },
  {
    id: 5,
    hidden: true,
    illustration: "levels/Level_05.png",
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

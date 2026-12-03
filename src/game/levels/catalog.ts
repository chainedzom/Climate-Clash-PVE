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
      en: `Beyond campus, the city comes to life. Yet everyday convenience comes with hidden costs: idling cars, discarded food, sprinklers watering sidewalks, 
        disposable packaging, and air conditioning running in empty homes. Rain washes oil and litter from the streets into rivers and the ocean. 
        Each wasteful habit adds to the pressure on the environment. Through carpooling, rescuing surplus food, improving public transport, and building rain gardens, 
        you must make sustainable choices part of city life and stop pollution from spreading.`,
      "zh-CN": `走出校园，城市的街道逐渐热闹起来。然而，便利的生活背后，浪费与污染也在不断累积——
          等人时仍在运转的汽车、商店里被丢弃的食物、喷向人行道的洒水器、用完即扔的包装，以及空屋里持续运行的空调，都在消耗资源。
          雨水冲过街道，还将油污和垃圾带向河流与海洋。从拼车出行、分享余粮，到改善公交和建设雨水花园，你需要让环保行动走进城市的日常，阻止污染继续扩散。`,
    },
    implemented: true,
    gameplay: level02,
  },
  {
    id: 3,
    illustration: "levels/Level_03.jpg",
    title: { en: "Ocean", "zh-CN": "海洋" },
    description: {
      en: `Sea breezes sweep across the La Jolla coast as small creatures shelter in its tide pools. But clear water can hide growing threats. 
        Urban runoff carries oil and litter into the bay, plastic breaks into smaller fragments, and some sunscreen ingredients wash into the sea. 
        Along the shore, careless footsteps and wildlife collection disturb fragile tide-pool habitats. Protecting the ocean begins on land: reduce plastic waste, 
        intercept polluted runoff, and leave marine animals in their natural homes. Every choice you make helps shape the future of this coast.`,
      "zh-CN": `海风吹过拉霍亚海岸，浪花之间，潮池里的小生命正等待退潮。然而，清澈的海水并不意味着没有威胁——城市径流将油污和垃圾带入海湾，塑料在海浪中碎裂，部分防晒成分也随水进入海中。
        岸边，游客不经意的踩踏和随手带走的海洋动物，正在扰动脆弱的潮池生态。保护海洋，需要从岸上开始：减少塑料垃圾、拦截污染径流，并让潮池生物留在原本的家园。
        你的每一次选择，都关系着这片海岸的未来`,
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

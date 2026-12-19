// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"chonchon","name":"寶藏蒼蠅","monsterId":"my_chonchon","sprite":"chonchon","sourceMonster":"chonchon","copySource":false,"level":1,"hp":30,"speed":115,"damage":4,"exp":844,"radius":12,"scale":100,"gearChance":100,"drops":[{"id":1234,"rate":2000},{"id":2511,"rate":2000},{"id":2410,"rate":2000},{"id":2629,"rate":2000},{"id":5038,"rate":2000},{"id":2286,"rate":2000},{"id":2268,"rate":2000}],"waves":[{"stage":"prontera","wave":1},{"stage":"prontera","wave":2}]}
export const myLoot = {
  id: "my-loot",
  apiVersion: 1,
  monsters: [
    {
      id: "my_chonchon",
      sprite: "chonchon",
      name: "寶藏蒼蠅",
      level: 1,
      hp: 30,
      speed: 115,
      damage: 4,
      exp: 844,
      radius: 12,
      gearRollChance: 1,
    },
  ],
  gearDrops: {
    my_chonchon: [
      { id: 1234, rate: 2000 }, // 月靈短劍
      { id: 2511, rate: 2000 }, // 邪骸戰士的斗篷
      { id: 2410, rate: 2000 }, // 史雷普尼爾之靴
      { id: 2629, rate: 2000 }, // 雷神腰帶
      { id: 5038, rate: 2000 }, // 小惡魔帽
      { id: 2286, rate: 2000 }, // 妖精長耳朵飾
      { id: 2268, rate: 2000 }, // 煙斗
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_chonchon" },
    { stage: "prontera", wave: 1, monster: "my_chonchon" },
  ],
};

// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"chonchon","name":"寶藏蒼蠅","monsterId":"my_chonchon","sprite":"chonchon","sourceMonster":"chonchon","copySource":false,"level":1,"hp":30,"speed":115,"damage":4,"exp":844,"radius":12,"scale":100,"gearChance":100,"drops":[{"id":1234,"rate":2000}],"waves":[{"stage":"prontera","wave":1},{"stage":"prontera","wave":2}]}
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
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_chonchon" },
    { stage: "prontera", wave: 1, monster: "my_chonchon" },
  ],
};

// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"fabre","name":"寶藏綠棉蟲","monsterId":"my_fabre","sprite":"fabre","sourceMonster":"fabre","copySource":false,"level":2,"hp":35,"speed":60,"damage":4,"exp":919,"radius":13,"scale":100,"gearChance":0,"drops":[{"id":1502,"rate":80}],"waves":[{"stage":"prontera","wave":1}]}
export const myLoot = {
  id: "my-loot",
  apiVersion: 1,
  monsters: [
    {
      id: "my_fabre",
      sprite: "fabre",
      name: "寶藏綠棉蟲",
      level: 2,
      hp: 35,
      speed: 60,
      damage: 4,
      exp: 919,
      radius: 13,
    },
  ],
  gearDrops: {
    my_fabre: [
      { id: 1502, rate: 80 }, // 木錘
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_fabre" },
  ],
};

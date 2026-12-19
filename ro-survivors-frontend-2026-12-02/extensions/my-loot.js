// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"poring","name":"寶藏波利","monsterId":"my_poring","sprite":"poring","sourceMonster":"poring","copySource":false,"level":1,"hp":30,"speed":70,"damage":3,"exp":1,"radius":14,"scale":100,"gearChance":0,"bossMode":false,"lootRolls":1,"allWaves":false,"starterEnabled":false,"starterGearId":1234,"starterQuality":5,"drops":[{"id":1202,"rate":100,"quality":-1},{"id":2102,"rate":2,"quality":-1},{"id":1803,"rate":500,"quality":-1}],"waves":[{"stage":"prontera","wave":1}]}
export const myLoot = {
  id: "my-loot",
  apiVersion: 1,
  monsters: [
    {
      id: "my_poring",
      sprite: "poring",
      name: "寶藏波利",
      level: 1,
      hp: 30,
      speed: 70,
      damage: 3,
      exp: 1,
      radius: 14,
    },
  ],
  gearDrops: {
    my_poring: [
      { id: 1202, rate: 100 }, // 短劍
      { id: 2102, rate: 2 }, // 鐵盾
      { id: 1803, rate: 500 }, // 鋼鐵拳套
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_poring" },
  ],
};

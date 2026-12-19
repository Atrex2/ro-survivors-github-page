// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"poring","name":"黃金波利","monsterId":"my_poring","sprite":"poring","sourceMonster":"poring","copySource":false,"level":1,"hp":30,"speed":70,"damage":3,"exp":2000,"radius":14,"scale":120,"gearChance":100,"bossMode":true,"lootRolls":1,"allWaves":false,"drops":[{"id":2102,"rate":2},{"id":1234,"rate":2000},{"id":2629,"rate":2000}],"waves":[{"stage":"prontera","wave":1}]}
export const myLoot = {
  id: "my-loot",
  apiVersion: 1,
  monsters: [
    {
      id: "my_poring",
      sprite: "poring",
      name: "黃金波利",
      level: 1,
      hp: 30,
      speed: 70,
      damage: 3,
      exp: 2000,
      radius: 14,
      gearRollChance: 1,
      lootRolls: 1,
      scale: 1.2,
    },
  ],
  gearDrops: {
    my_poring: [
      { id: 2102, rate: 2 }, // 鐵盾
      { id: 1234, rate: 2000 }, // 月靈短劍
      { id: 2629, rate: 2000 }, // 雷神腰帶
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_poring" },
  ],
  hooks: {
    battle: function () {
      var mob = myLoot.monsters[0];
      mob.boss = "mvp";
      return function () { delete mob.boss; };
    },
  },
};

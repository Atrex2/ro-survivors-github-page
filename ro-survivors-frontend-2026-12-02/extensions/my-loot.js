// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"lunatic","name":"寶藏瘋兔","monsterId":"my_lunatic","sprite":"lunatic","sourceMonster":"lunatic","copySource":false,"level":1,"hp":25,"speed":85,"damage":3,"exp":1,"radius":12,"scale":100,"gearChance":100,"bossMode":true,"lootRolls":20,"allWaves":true,"starterEnabled":true,"starterGearId":2337,"starterQuality":5,"drops":[{"id":2337,"rate":2000,"quality":5}],"waves":[{"stage":"prontera","wave":1},{"stage":"prontera","wave":2},{"stage":"prontera","wave":3},{"stage":"prontera","wave":4},{"stage":"prontera","wave":5},{"stage":"prontera","wave":6},{"stage":"prontera","wave":7},{"stage":"sewer","wave":1},{"stage":"sewer","wave":2},{"stage":"sewer","wave":3},{"stage":"sewer","wave":4},{"stage":"sewer","wave":5},{"stage":"sunken","wave":1},{"stage":"sunken","wave":2},{"stage":"sunken","wave":3},{"stage":"sunken","wave":4},{"stage":"sunken","wave":5},{"stage":"byalan","wave":1},{"stage":"byalan","wave":2},{"stage":"byalan","wave":3},{"stage":"byalan","wave":4},{"stage":"byalan","wave":5},{"stage":"byalan","wave":6},{"stage":"payon","wave":1},{"stage":"payon","wave":2},{"stage":"payon","wave":3},{"stage":"payon","wave":4},{"stage":"payon","wave":5},{"stage":"payon","wave":6},{"stage":"payon","wave":7},{"stage":"payon_cave","wave":1},{"stage":"payon_cave","wave":2},{"stage":"payon_cave","wave":3},{"stage":"payon_cave","wave":4},{"stage":"payon_cave","wave":5},{"stage":"payon_cave","wave":6},{"stage":"louyang","wave":1},{"stage":"louyang","wave":2},{"stage":"louyang","wave":3},{"stage":"louyang","wave":4},{"stage":"louyang","wave":5},{"stage":"louyang","wave":6},{"stage":"geffen","wave":1},{"stage":"geffen","wave":2},{"stage":"geffen","wave":3},{"stage":"geffen","wave":4},{"stage":"geffen","wave":5},{"stage":"geffen","wave":6},{"stage":"goblin_camp","wave":1},{"stage":"goblin_camp","wave":2},{"stage":"goblin_camp","wave":3},{"stage":"goblin_camp","wave":4},{"stage":"goblin_camp","wave":5},{"stage":"goblin_camp","wave":6},{"stage":"goblin_throne","wave":1},{"stage":"goblin_throne","wave":2},{"stage":"goblin_throne","wave":3},{"stage":"goblin_throne","wave":4},{"stage":"pyramid","wave":1},{"stage":"pyramid","wave":2},{"stage":"pyramid","wave":3},{"stage":"pyramid","wave":4},{"stage":"pyramid","wave":5},{"stage":"pyramid","wave":6},{"stage":"pyramid","wave":7},{"stage":"orc_village","wave":1},{"stage":"orc_village","wave":2},{"stage":"orc_village","wave":3},{"stage":"orc_village","wave":4},{"stage":"orc_village","wave":5},{"stage":"orc_village","wave":6},{"stage":"orc_village","wave":7},{"stage":"labyrinth","wave":1},{"stage":"labyrinth","wave":2},{"stage":"labyrinth","wave":3},{"stage":"labyrinth","wave":4},{"stage":"labyrinth","wave":5},{"stage":"labyrinth","wave":6},{"stage":"labyrinth","wave":7},{"stage":"glast_heim","wave":1},{"stage":"glast_heim","wave":2},{"stage":"glast_heim","wave":3},{"stage":"glast_heim","wave":4},{"stage":"glast_heim","wave":5},{"stage":"glast_heim","wave":6},{"stage":"glast_heim","wave":7},{"stage":"geffen_dungeon","wave":1},{"stage":"geffen_dungeon","wave":2},{"stage":"geffen_dungeon","wave":3},{"stage":"geffen_dungeon","wave":4},{"stage":"geffen_dungeon","wave":5},{"stage":"clock_tower","wave":1},{"stage":"clock_tower","wave":2},{"stage":"clock_tower","wave":3},{"stage":"clock_tower","wave":4},{"stage":"clock_tower","wave":5},{"stage":"biolab_b1","wave":1},{"stage":"biolab_b1","wave":2},{"stage":"biolab_b1","wave":3},{"stage":"biolab_b1","wave":4},{"stage":"biolab_b1","wave":5},{"stage":"biolab_b1","wave":6},{"stage":"xmas","wave":1},{"stage":"xmas","wave":2},{"stage":"xmas","wave":3},{"stage":"xmas","wave":4},{"stage":"xmas","wave":5},{"stage":"xmas","wave":6},{"stage":"xmas","wave":7}]}
const QUALITY_BY_GEAR = {"2337":5};
const STARTER = {"gearId":2337,"quality":5,"slot":"armor"};
const MONSTER_ID = "my_lunatic";
function grantPoll() {
  try {
    const CHAR_KEY = "ro-survivors.characters.v1";
    const ACCT_KEY = "ro-survivors.account.v1";
    const MARK_KEY = "my-loot-starter-grants-v1";
    let marks = {};
    try { marks = JSON.parse(localStorage.getItem(MARK_KEY) || "{}") || {}; } catch (e) { marks = {}; }
    let marksChanged = false;
    const now = Date.now();
    for (const key of Object.keys(localStorage)) {
      if (!key.endsWith(CHAR_KEY)) continue;
      const prefix = key.slice(0, key.length - CHAR_KEY.length);
      let characters, account;
      try { characters = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { continue; }
      try { account = JSON.parse(localStorage.getItem(prefix + ACCT_KEY) || "null"); } catch (e) { continue; }
      if (!Array.isArray(characters) || !account || !Array.isArray(account.inventory)) continue;
      let acctChanged = false, charChanged = false;
      for (const item of account.inventory) {
        if (!item || item.src !== MONSTER_ID) continue;
        const q = QUALITY_BY_GEAR[item.itemId];
        if (q === undefined) continue;
        if (item.quality !== q || item.ilvl !== 72 || item.tier !== 4) {
          item.quality = q; item.ilvl = 72; delete item.tier; item.affixes = [];
          if (!Array.isArray(item.cards)) item.cards = [];
          acctChanged = true;
        }
      }
      if (STARTER) {
        for (const ch of characters) {
          if (!ch || !ch.id) continue;
          const uid = "myloot-" + ch.id + "-" + STARTER.gearId + "-q" + STARTER.quality;
          const markId = prefix + ch.id + ":" + STARTER.gearId + ":" + STARTER.quality;
          const existing = account.inventory.find(it => it && it.uid === uid);
          if (existing) {
            if (existing.quality !== STARTER.quality || existing.ilvl !== 72 || existing.tier !== 4) {
              existing.quality = STARTER.quality; existing.ilvl = 72; delete existing.tier; existing.affixes = [];
              if (!Array.isArray(existing.cards)) existing.cards = [];
              acctChanged = true;
            }
            if (!marks[markId]) { marks[markId] = now; marksChanged = true; }
            continue;
          }
          if (marks[markId] && now - marks[markId] > 5 * 60 * 1000) continue;
          account.inventory.push({ uid, itemId: STARTER.gearId, quality: STARTER.quality, ilvl: 72, cards: [], affixes: [], owner: ch.id, isNew: true });
          ch.equipped = ch.equipped || {};
          const slot = STARTER.slot === "acc" ? (ch.equipped.acc1 ? "acc2" : "acc1") : STARTER.slot;
          if (slot) ch.equipped[slot] = uid;
          if (!marks[markId]) { marks[markId] = now; marksChanged = true; }
          acctChanged = true; charChanged = true;
        }
      }
      if (acctChanged) localStorage.setItem(prefix + ACCT_KEY, JSON.stringify(account));
      if (charChanged) localStorage.setItem(key, JSON.stringify(characters));
    }
    if (marksChanged) localStorage.setItem(MARK_KEY, JSON.stringify(marks));
  } catch (e) { /* never break the game for loot granting */ }
}
function startGrantPoll() {
  grantPoll();
  const timer = setInterval(grantPoll, 1000);
  return () => clearInterval(timer);
}
export const myLoot = {
  id: "my-loot",
  apiVersion: 1,
  monsters: [
    {
      id: "my_lunatic",
      sprite: "lunatic",
      name: "寶藏瘋兔",
      level: 1,
      hp: 25,
      speed: 85,
      damage: 3,
      exp: 1,
      radius: 12,
      gearRollChance: 1,
      lootRolls: 20,
    },
  ],
  gearDrops: {
    my_lunatic: [
      { id: 2337, rate: 2000, quality: 5 }, // 忍服 血櫻（聖物）
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_lunatic" },
    { stage: "prontera", wave: 1, monster: "my_lunatic" },
    { stage: "prontera", wave: 2, monster: "my_lunatic" },
    { stage: "prontera", wave: 3, monster: "my_lunatic" },
    { stage: "prontera", wave: 4, monster: "my_lunatic" },
    { stage: "prontera", wave: 5, monster: "my_lunatic" },
    { stage: "prontera", wave: 6, monster: "my_lunatic" },
    { stage: "sewer", wave: 0, monster: "my_lunatic" },
    { stage: "sewer", wave: 1, monster: "my_lunatic" },
    { stage: "sewer", wave: 2, monster: "my_lunatic" },
    { stage: "sewer", wave: 3, monster: "my_lunatic" },
    { stage: "sewer", wave: 4, monster: "my_lunatic" },
    { stage: "sunken", wave: 0, monster: "my_lunatic" },
    { stage: "sunken", wave: 1, monster: "my_lunatic" },
    { stage: "sunken", wave: 2, monster: "my_lunatic" },
    { stage: "sunken", wave: 3, monster: "my_lunatic" },
    { stage: "sunken", wave: 4, monster: "my_lunatic" },
    { stage: "byalan", wave: 0, monster: "my_lunatic" },
    { stage: "byalan", wave: 1, monster: "my_lunatic" },
    { stage: "byalan", wave: 2, monster: "my_lunatic" },
    { stage: "byalan", wave: 3, monster: "my_lunatic" },
    { stage: "byalan", wave: 4, monster: "my_lunatic" },
    { stage: "byalan", wave: 5, monster: "my_lunatic" },
    { stage: "payon", wave: 0, monster: "my_lunatic" },
    { stage: "payon", wave: 1, monster: "my_lunatic" },
    { stage: "payon", wave: 2, monster: "my_lunatic" },
    { stage: "payon", wave: 3, monster: "my_lunatic" },
    { stage: "payon", wave: 4, monster: "my_lunatic" },
    { stage: "payon", wave: 5, monster: "my_lunatic" },
    { stage: "payon", wave: 6, monster: "my_lunatic" },
    { stage: "payon_cave", wave: 0, monster: "my_lunatic" },
    { stage: "payon_cave", wave: 1, monster: "my_lunatic" },
    { stage: "payon_cave", wave: 2, monster: "my_lunatic" },
    { stage: "payon_cave", wave: 3, monster: "my_lunatic" },
    { stage: "payon_cave", wave: 4, monster: "my_lunatic" },
    { stage: "payon_cave", wave: 5, monster: "my_lunatic" },
    { stage: "louyang", wave: 0, monster: "my_lunatic" },
    { stage: "louyang", wave: 1, monster: "my_lunatic" },
    { stage: "louyang", wave: 2, monster: "my_lunatic" },
    { stage: "louyang", wave: 3, monster: "my_lunatic" },
    { stage: "louyang", wave: 4, monster: "my_lunatic" },
    { stage: "louyang", wave: 5, monster: "my_lunatic" },
    { stage: "geffen", wave: 0, monster: "my_lunatic" },
    { stage: "geffen", wave: 1, monster: "my_lunatic" },
    { stage: "geffen", wave: 2, monster: "my_lunatic" },
    { stage: "geffen", wave: 3, monster: "my_lunatic" },
    { stage: "geffen", wave: 4, monster: "my_lunatic" },
    { stage: "geffen", wave: 5, monster: "my_lunatic" },
    { stage: "goblin_camp", wave: 0, monster: "my_lunatic" },
    { stage: "goblin_camp", wave: 1, monster: "my_lunatic" },
    { stage: "goblin_camp", wave: 2, monster: "my_lunatic" },
    { stage: "goblin_camp", wave: 3, monster: "my_lunatic" },
    { stage: "goblin_camp", wave: 4, monster: "my_lunatic" },
    { stage: "goblin_camp", wave: 5, monster: "my_lunatic" },
    { stage: "goblin_throne", wave: 0, monster: "my_lunatic" },
    { stage: "goblin_throne", wave: 1, monster: "my_lunatic" },
    { stage: "goblin_throne", wave: 2, monster: "my_lunatic" },
    { stage: "goblin_throne", wave: 3, monster: "my_lunatic" },
    { stage: "pyramid", wave: 0, monster: "my_lunatic" },
    { stage: "pyramid", wave: 1, monster: "my_lunatic" },
    { stage: "pyramid", wave: 2, monster: "my_lunatic" },
    { stage: "pyramid", wave: 3, monster: "my_lunatic" },
    { stage: "pyramid", wave: 4, monster: "my_lunatic" },
    { stage: "pyramid", wave: 5, monster: "my_lunatic" },
    { stage: "pyramid", wave: 6, monster: "my_lunatic" },
    { stage: "orc_village", wave: 0, monster: "my_lunatic" },
    { stage: "orc_village", wave: 1, monster: "my_lunatic" },
    { stage: "orc_village", wave: 2, monster: "my_lunatic" },
    { stage: "orc_village", wave: 3, monster: "my_lunatic" },
    { stage: "orc_village", wave: 4, monster: "my_lunatic" },
    { stage: "orc_village", wave: 5, monster: "my_lunatic" },
    { stage: "orc_village", wave: 6, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 0, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 1, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 2, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 3, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 4, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 5, monster: "my_lunatic" },
    { stage: "labyrinth", wave: 6, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 0, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 1, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 2, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 3, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 4, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 5, monster: "my_lunatic" },
    { stage: "glast_heim", wave: 6, monster: "my_lunatic" },
    { stage: "geffen_dungeon", wave: 0, monster: "my_lunatic" },
    { stage: "geffen_dungeon", wave: 1, monster: "my_lunatic" },
    { stage: "geffen_dungeon", wave: 2, monster: "my_lunatic" },
    { stage: "geffen_dungeon", wave: 3, monster: "my_lunatic" },
    { stage: "geffen_dungeon", wave: 4, monster: "my_lunatic" },
    { stage: "clock_tower", wave: 0, monster: "my_lunatic" },
    { stage: "clock_tower", wave: 1, monster: "my_lunatic" },
    { stage: "clock_tower", wave: 2, monster: "my_lunatic" },
    { stage: "clock_tower", wave: 3, monster: "my_lunatic" },
    { stage: "clock_tower", wave: 4, monster: "my_lunatic" },
    { stage: "biolab_b1", wave: 0, monster: "my_lunatic" },
    { stage: "biolab_b1", wave: 1, monster: "my_lunatic" },
    { stage: "biolab_b1", wave: 2, monster: "my_lunatic" },
    { stage: "biolab_b1", wave: 3, monster: "my_lunatic" },
    { stage: "biolab_b1", wave: 4, monster: "my_lunatic" },
    { stage: "biolab_b1", wave: 5, monster: "my_lunatic" },
    { stage: "xmas", wave: 0, monster: "my_lunatic" },
    { stage: "xmas", wave: 1, monster: "my_lunatic" },
    { stage: "xmas", wave: 2, monster: "my_lunatic" },
    { stage: "xmas", wave: 3, monster: "my_lunatic" },
    { stage: "xmas", wave: 4, monster: "my_lunatic" },
    { stage: "xmas", wave: 5, monster: "my_lunatic" },
    { stage: "xmas", wave: 6, monster: "my_lunatic" },
  ],
  hooks: {
    ready: function () { return startGrantPoll(); },
    town: function () { return startGrantPoll(); },
    battle: function () {
      var mob = myLoot.monsters[0];
      mob.boss = "mvp";
      var stop = startGrantPoll();
      return function () {
        stop(); grantPoll();
        delete mob.boss;
      };
    },
  },
};

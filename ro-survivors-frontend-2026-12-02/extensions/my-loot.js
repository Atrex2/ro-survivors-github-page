// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// RO_SURVIVOR_EDITOR_CONFIG: {"baseMonster":"poring","name":"寶藏波利","monsterId":"my_poring","sprite":"poring","sourceMonster":"poring","copySource":false,"level":1,"hp":30,"speed":70,"damage":3,"exp":2000,"radius":14,"scale":100,"gearChance":0,"bossMode":false,"lootRolls":1,"allWaves":false,"starterEnabled":false,"starterGearId":1234,"starterQuality":5,"starterItems":[{"id":1234,"quality":5}],"protectAutoSell":true,"drops":[{"id":2337,"rate":2000,"quality":5}],"cards":[],"waves":[{"stage":"prontera","wave":1}]}
const QUALITY_BY_GEAR = {"2337":5};
const QUALITY_WEIGHTS = {};
const CARD_DROPS = [];
const STARTERS = [];
const PROTECT_AUTO_SELL = true;
const MONSTER_ID = "my_poring";
function rollQuality(weights) {
  const total = weights.reduce((a, b) => a + (Number(b) || 0), 0);
  if (!(total > 0)) return 5;
  let r = Math.random() * total;
  for (let q = 0; q < weights.length; q++) { r -= Number(weights[q]) || 0; if (r < 0) return q; }
  return weights.length - 1;
}
function grantPoll() {
  try {
    if (PROTECT_AUTO_SELL) { try { localStorage.removeItem("ro-survivors:battle-auto-sell"); } catch (e) {} }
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
      if (!account.cards || typeof account.cards !== "object") account.cards = {};
      let acctChanged = false, charChanged = false;
      const baselineKey = "card-baseline:" + prefix + MONSTER_ID;
      const hasBaseline = !!marks[baselineKey];
      for (const item of account.inventory) {
        if (!item || item.src !== MONSTER_ID) continue;
        const lootKey = "loot:" + prefix + item.uid;
        const seen = marks[lootKey];
        let chosen = QUALITY_BY_GEAR[item.itemId];
        if (chosen === undefined && QUALITY_WEIGHTS[item.itemId]) {
          if (seen && Number.isInteger(seen.q)) chosen = seen.q;
          else { chosen = rollQuality(QUALITY_WEIGHTS[item.itemId]); marks[lootKey] = { q: chosen, at: now }; marksChanged = true; }
        }
        if (chosen !== undefined && (item.quality !== chosen || item.ilvl !== 72 || item.tier !== 4)) {
          item.quality = chosen; item.ilvl = 72; delete item.tier; item.affixes = []; item.isNew = true;
          if (!Array.isArray(item.cards)) item.cards = [];
          acctChanged = true;
        }
        if (!seen) {
          if (!marks[lootKey]) { marks[lootKey] = { q: Number.isInteger(chosen) ? chosen : null, at: now }; marksChanged = true; }
          if (hasBaseline && CARD_DROPS.length) {
            for (const card of CARD_DROPS) {
              if (Math.random() * 100 < card.chance) {
                account.cards[card.id] = (account.cards[card.id] || 0) + card.count;
                acctChanged = true;
              }
            }
          }
        }
      }
      if (!hasBaseline) { marks[baselineKey] = now; marksChanged = true; }
      for (const starter of STARTERS) {
        for (const ch of characters) {
          if (!ch || !ch.id) continue;
          const uid = "myloot-" + ch.id + "-" + starter.gearId + "-q" + starter.quality;
          const markId = prefix + ch.id + ":" + starter.gearId + ":" + starter.quality;
          const existing = account.inventory.find(it => it && it.uid === uid);
          if (existing) {
            if (existing.quality !== starter.quality || existing.ilvl !== 72 || existing.tier !== 4) {
              existing.quality = starter.quality; existing.ilvl = 72; delete existing.tier; existing.affixes = []; existing.isNew = true;
              if (!Array.isArray(existing.cards)) existing.cards = [];
              acctChanged = true;
            }
            if (!marks[markId]) { marks[markId] = now; marksChanged = true; }
            continue;
          }
          if (marks[markId] && now - marks[markId] > 5 * 60 * 1000) continue;
          account.inventory.push({ uid, itemId: starter.gearId, quality: starter.quality, ilvl: 72, cards: [], affixes: [], owner: ch.id, isNew: true });
          ch.equipped = ch.equipped || {};
          const slot = starter.slot === "acc" ? (ch.equipped.acc1 ? "acc2" : "acc1") : starter.slot;
          if (slot && !ch.equipped[slot]) ch.equipped[slot] = uid;
          if (!marks[markId]) { marks[markId] = now; marksChanged = true; }
          acctChanged = true; charChanged = true;
        }
      }
      if (acctChanged) localStorage.setItem(prefix + ACCT_KEY, JSON.stringify(account));
      if (charChanged) localStorage.setItem(key, JSON.stringify(characters));
    }
    const markKeys = Object.keys(marks);
    if (markKeys.length > 4000) {
      markKeys.filter(k => k.startsWith("loot:")).slice(0, markKeys.length - 4000).forEach(k => { delete marks[k]; });
      marksChanged = true;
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
      id: "my_poring",
      sprite: "poring",
      name: "寶藏波利",
      level: 1,
      hp: 30,
      speed: 70,
      damage: 3,
      exp: 2000,
      radius: 14,
    },
  ],
  gearDrops: {
    my_poring: [
      { id: 2337, rate: 2000, quality: 5 }, // 忍服 血櫻（聖物）
    ],
  },
  soloWaves: [
    { stage: "prontera", wave: 0, monster: "my_poring" },
  ],
  hooks: {
    ready: function () { return startGrantPoll(); },
    town: function () { return startGrantPoll(); },
    battle: function () {
      var stop = startGrantPoll();
      return function () {
        stop(); grantPoll();
      };
    },
  },
};

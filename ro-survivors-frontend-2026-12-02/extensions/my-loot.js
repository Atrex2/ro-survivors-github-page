// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// 每隻怪物一份獨立設定：monsterOverrides 覆寫該怪物本身的掉落表與素質，
// 需要 extensions/registry.js 的 RO-EDITOR-OVERRIDES 修補（編輯器套用時一併寫入）。
// RO_SURVIVOR_EDITOR_CONFIG: {"version":2,"baseMonster":"lunatic","profiles":{"lunatic":{"level":1,"hp":25,"speed":85,"damage":3,"exp":2000,"radius":12,"scale":100,"gearChance":100,"bossMode":true,"lootRolls":20,"drops":[{"id":2337,"rate":2000,"quality":5},{"id":5038,"rate":2000,"quality":5},{"id":2268,"rate":1000,"quality":5}],"cards":[{"id":4147,"chance":100,"count":1},{"id":4524,"chance":100,"count":1},{"id":4324,"chance":100,"count":1},{"id":300297,"chance":100,"count":1},{"id":4525,"chance":100,"count":1},{"id":4318,"chance":100,"count":1},{"id":4128,"chance":100,"count":1},{"id":4146,"chance":100,"count":1},{"id":4243,"chance":100,"count":1}]},"poring":{"level":1,"hp":30,"speed":0,"damage":3,"exp":2000,"radius":14,"scale":100,"gearChance":100,"bossMode":true,"lootRolls":20,"drops":[{"id":2629,"rate":1000,"quality":5},{"id":2620,"rate":1000,"quality":5},{"id":2410,"rate":1000,"quality":5},{"id":2406,"rate":1000,"quality":5}],"cards":[{"id":4137,"chance":100,"count":1}]}},"starterEnabled":true,"starterItems":[{"id":1222,"quality":5,"count":20},{"id":2410,"quality":5,"count":20},{"id":2406,"quality":5,"count":20},{"id":2511,"quality":5,"count":20},{"id":2509,"quality":5,"count":20},{"id":2505,"quality":5,"count":20},{"id":2268,"quality":5,"count":20},{"id":2115,"quality":5,"count":20},{"id":2124,"quality":5,"count":20},{"id":2107,"quality":5,"count":20},{"id":5038,"quality":5,"count":20},{"id":2629,"quality":5,"count":20},{"id":2630,"quality":5,"count":20},{"id":2620,"quality":5,"count":20},{"id":13303,"quality":5,"count":20},{"id":13301,"quality":5,"count":20},{"id":13160,"quality":5,"count":20},{"id":13156,"quality":5,"count":20},{"id":13151,"quality":5,"count":20},{"id":13150,"quality":5,"count":20},{"id":13104,"quality":5,"count":20},{"id":13101,"quality":5,"count":20},{"id":2357,"quality":5,"count":20},{"id":2367,"quality":5,"count":20},{"id":2316,"quality":5,"count":20},{"id":1265,"quality":5,"count":20},{"id":1262,"quality":5,"count":20},{"id":1261,"quality":5,"count":20},{"id":1258,"quality":5,"count":20},{"id":1256,"quality":5,"count":20},{"id":1254,"quality":5,"count":20},{"id":13011,"quality":5,"count":20},{"id":13007,"quality":5,"count":20},{"id":13046,"quality":5,"count":20},{"id":13006,"quality":5,"count":20},{"id":13001,"quality":5,"count":20},{"id":1234,"quality":5,"count":20},{"id":1228,"quality":5,"count":20}],"starterCards":[{"id":4147,"count":20},{"id":4524,"count":20},{"id":4324,"count":20},{"id":300297,"count":20},{"id":4525,"count":20},{"id":4318,"count":20},{"id":4128,"count":20},{"id":4146,"count":20},{"id":4243,"count":20},{"id":4054,"count":20},{"id":4047,"count":20},{"id":4166,"count":20},{"id":4417,"count":20},{"id":4229,"count":20},{"id":4372,"count":20},{"id":4330,"count":20},{"id":4217,"count":20},{"id":4123,"count":20},{"id":4131,"count":20},{"id":4168,"count":20},{"id":4290,"count":20},{"id":4221,"count":20},{"id":4129,"count":20},{"id":4174,"count":20},{"id":4159,"count":20},{"id":4314,"count":20},{"id":4322,"count":20},{"id":95102,"count":20},{"id":4299,"count":20},{"id":4259,"count":20}],"protectAutoSell":false,"monsterExpMult":1,"charExpMult":1}
const QUALITY_BY_SRC = {"lunatic":{"2268":5,"2337":5,"5038":5},"poring":{"2406":5,"2410":5,"2620":5,"2629":5}};
const QUALITY_WEIGHTS_BY_SRC = {};
const CARD_DROPS_BY_SRC = {"lunatic":[{"id":4147,"chance":100,"count":1},{"id":4524,"chance":100,"count":1},{"id":4324,"chance":100,"count":1},{"id":300297,"chance":100,"count":1},{"id":4525,"chance":100,"count":1},{"id":4318,"chance":100,"count":1},{"id":4128,"chance":100,"count":1},{"id":4146,"chance":100,"count":1},{"id":4243,"chance":100,"count":1}],"poring":[{"id":4137,"chance":100,"count":1}]};
const STARTERS = [{"gearId":1222,"quality":5,"slot":"weapon","count":20},{"gearId":2410,"quality":5,"slot":"shoes","count":20},{"gearId":2406,"quality":5,"slot":"shoes","count":20},{"gearId":2511,"quality":5,"slot":"garment","count":20},{"gearId":2509,"quality":5,"slot":"garment","count":20},{"gearId":2505,"quality":5,"slot":"garment","count":20},{"gearId":2268,"quality":5,"slot":"head_low","count":20},{"gearId":2115,"quality":5,"slot":"shield","count":20},{"gearId":2124,"quality":5,"slot":"shield","count":20},{"gearId":2107,"quality":5,"slot":"shield","count":20},{"gearId":5038,"quality":5,"slot":"head_top","count":20},{"gearId":2629,"quality":5,"slot":"acc","count":20},{"gearId":2630,"quality":5,"slot":"acc","count":20},{"gearId":2620,"quality":5,"slot":"acc","count":20},{"gearId":13303,"quality":5,"slot":"weapon","count":20},{"gearId":13301,"quality":5,"slot":"weapon","count":20},{"gearId":13160,"quality":5,"slot":"weapon","count":20},{"gearId":13156,"quality":5,"slot":"weapon","count":20},{"gearId":13151,"quality":5,"slot":"weapon","count":20},{"gearId":13150,"quality":5,"slot":"weapon","count":20},{"gearId":13104,"quality":5,"slot":"weapon","count":20},{"gearId":13101,"quality":5,"slot":"weapon","count":20},{"gearId":2357,"quality":5,"slot":"armor","count":20},{"gearId":2367,"quality":5,"slot":"armor","count":20},{"gearId":2316,"quality":5,"slot":"armor","count":20},{"gearId":1265,"quality":5,"slot":"weapon","count":20},{"gearId":1262,"quality":5,"slot":"weapon","count":20},{"gearId":1261,"quality":5,"slot":"weapon","count":20},{"gearId":1258,"quality":5,"slot":"weapon","count":20},{"gearId":1256,"quality":5,"slot":"weapon","count":20},{"gearId":1254,"quality":5,"slot":"weapon","count":20},{"gearId":13011,"quality":5,"slot":"weapon","count":20},{"gearId":13007,"quality":5,"slot":"weapon","count":20},{"gearId":13046,"quality":5,"slot":"weapon","count":20},{"gearId":13006,"quality":5,"slot":"weapon","count":20},{"gearId":13001,"quality":5,"slot":"weapon","count":20},{"gearId":1234,"quality":5,"slot":"weapon","count":20},{"gearId":1228,"quality":5,"slot":"weapon","count":20}];
const STARTER_CARDS = [{"cardId":4147,"count":20},{"cardId":4524,"count":20},{"cardId":4324,"count":20},{"cardId":300297,"count":20},{"cardId":4525,"count":20},{"cardId":4318,"count":20},{"cardId":4128,"count":20},{"cardId":4146,"count":20},{"cardId":4243,"count":20},{"cardId":4054,"count":20},{"cardId":4047,"count":20},{"cardId":4166,"count":20},{"cardId":4417,"count":20},{"cardId":4229,"count":20},{"cardId":4372,"count":20},{"cardId":4330,"count":20},{"cardId":4217,"count":20},{"cardId":4123,"count":20},{"cardId":4131,"count":20},{"cardId":4168,"count":20},{"cardId":4290,"count":20},{"cardId":4221,"count":20},{"cardId":4129,"count":20},{"cardId":4174,"count":20},{"cardId":4159,"count":20},{"cardId":4314,"count":20},{"cardId":4322,"count":20},{"cardId":95102,"count":20},{"cardId":4299,"count":20},{"cardId":4259,"count":20}];
const PROTECT_AUTO_SELL = false;
function rollQuality(weights) {
  const total = weights.reduce((a, b) => a + (Number(b) || 0), 0);
  if (!(total > 0)) return 5;
  let r = Math.random() * total;
  for (let q = 0; q < weights.length; q++) { r -= Number(weights[q]) || 0; if (r < 0) return q; }
  return weights.length - 1;
}
function grantPoll() {
  try {
    const cc = document.getElementById("charcreate");
    if (cc && !cc.classList.contains("hidden")) return;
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
      const baselineFor = {};
      for (const item of account.inventory) {
        if (!item || !item.src) continue;
        const src = item.src;
        const qMap = QUALITY_BY_SRC[src];
        const wMap = QUALITY_WEIGHTS_BY_SRC[src];
        const cardList = CARD_DROPS_BY_SRC[src];
        if (!qMap && !wMap && !cardList) continue;
        if (!(src in baselineFor)) baselineFor[src] = !!marks["card-baseline:" + prefix + src];
        const lootKey = "loot:" + prefix + item.uid;
        const seen = marks[lootKey];
        let chosen = qMap ? qMap[item.itemId] : undefined;
        if (chosen === undefined && wMap && wMap[item.itemId]) {
          if (seen && Number.isInteger(seen.q)) chosen = seen.q;
          else { chosen = rollQuality(wMap[item.itemId]); marks[lootKey] = { q: chosen, at: now }; marksChanged = true; }
        }
        if (chosen !== undefined && (item.quality !== chosen || item.ilvl !== 72 || (item.tier !== undefined && item.tier !== 4))) {
          item.quality = chosen; item.ilvl = 72; delete item.tier; item.affixes = []; item.isNew = true;
          if (!Array.isArray(item.cards)) item.cards = [];
          acctChanged = true;
        }
        if (!seen) {
          if (!marks[lootKey]) { marks[lootKey] = { q: Number.isInteger(chosen) ? chosen : null, at: now }; marksChanged = true; }
          if (baselineFor[src] && cardList && cardList.length) {
            for (const card of cardList) {
              if (Math.random() * 100 < card.chance) {
                account.cards[card.id] = (account.cards[card.id] || 0) + card.count;
                acctChanged = true;
              }
            }
          }
        }
      }
      for (const src of Object.keys(baselineFor)) {
        const baselineKey = "card-baseline:" + prefix + src;
        if (!marks[baselineKey]) { marks[baselineKey] = now; marksChanged = true; }
      }
      for (const starter of STARTERS) {
        const total = Math.max(1, Math.min(99, starter.count || 20));
        for (const ch of characters) {
          if (!ch || !ch.id) continue;
          for (let n = 1; n <= total; n++) {
            const uid = "myloot-" + ch.id + "-" + starter.gearId + "-q" + starter.quality + (n > 1 ? "-" + n : "");
            const markId = prefix + ch.id + ":" + starter.gearId + ":" + starter.quality + (n > 1 ? ":" + n : "");
            const existing = account.inventory.find(it => it && it.uid === uid);
            if (existing) {
              if (existing.quality !== starter.quality || existing.ilvl !== 72 || (existing.tier !== undefined && existing.tier !== 4)) {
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
      }
      for (const starterCard of STARTER_CARDS) {
        const total = Math.max(1, Math.min(99, starterCard.count || 20));
        for (const ch of characters) {
          if (!ch || !ch.id) continue;
          const markId = prefix + ch.id + ":card:" + starterCard.cardId;
          const prev = marks[markId];
          const granted = prev && typeof prev === "object" ? Math.max(0, prev.count || 0) : 0;
          if (granted >= total) continue;
          account.cards[starterCard.cardId] = (account.cards[starterCard.cardId] || 0) + (total - granted);
          marks[markId] = { count: total, at: now };
          marksChanged = true; acctChanged = true;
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
  monsterOverrides: {
    // 瘋兔：必掉判定 100%×20 次，裝備 忍服 血櫻（聖物）、小惡魔帽（聖物）、煙斗（聖物），卡片 巴風特卡片 100%、大腳龍蝦卡片 100%、卡崙卡片 100%、哥布靈王卡片 100%、魔鬼大烏賊卡片 100%、冰暴騎士卡片 100%、黃金蟲卡片 100%、蟻后卡片 100%、安東尼奧卡片 100%
    "lunatic": {"drops":[{"id":2337,"rate":2000},{"id":5038,"rate":2000},{"id":2268,"rate":1000}],"patch":{"exp":2000,"boss":"mini","gearRollChance":1,"lootRolls":20}},
    // 波利：必掉判定 100%×20 次，裝備 雷神腰帶（聖物）、怪盜戒指（聖物）、史雷普尼爾之靴（聖物）、戰士長靴（聖物），卡片 海盜之王卡片 100%
    "poring": {"drops":[{"id":2629,"rate":1000},{"id":2620,"rate":1000},{"id":2410,"rate":1000},{"id":2406,"rate":1000}],"patch":{"speed":0,"exp":2000,"boss":"mini","gearRollChance":1,"lootRolls":20}},
  },
  hooks: {
    ready: function () { return startGrantPoll(); },
    town: function () { return startGrantPoll(); },
    battle: function () { var stop = startGrantPoll(); return function () { stop(); grantPoll(); }; },
  },
};

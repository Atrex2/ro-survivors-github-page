// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// 經驗倍率：怪物 ×1000 × 角色升級 ×1000 = 合計 ×1,000,000，套用到全部怪物經驗（基本與職業等級一起加速），每隻實際經驗封頂 10,000，不會再爆到 1 億卡在選技能。
// 每隻怪物一份獨立設定：monsterOverrides 覆寫該怪物本身的掉落表與素質，
// 需要 extensions/registry.js 的 RO-EDITOR-OVERRIDES 修補（編輯器套用時一併寫入）。
// RO_SURVIVOR_EDITOR_CONFIG: {"version":2,"baseMonster":"sohee","profiles":{"lunatic":{"level":1,"hp":25,"speed":85,"damage":3,"exp":2000,"radius":12,"scale":100,"gearChance":100,"bossMode":true,"lootRolls":20,"drops":[{"id":2337,"rate":2000,"quality":5},{"id":5038,"rate":2000,"quality":5},{"id":2268,"rate":1000,"quality":5}],"cards":[{"id":4147,"chance":100,"count":1},{"id":4524,"chance":100,"count":1},{"id":4324,"chance":100,"count":1},{"id":300297,"chance":100,"count":1},{"id":4525,"chance":100,"count":1},{"id":4318,"chance":100,"count":1},{"id":4128,"chance":100,"count":1},{"id":4146,"chance":100,"count":1},{"id":4243,"chance":100,"count":1}]},"poring":{"level":1,"hp":30,"speed":0,"damage":3,"exp":1,"radius":14,"scale":120,"gearChance":100,"bossMode":true,"lootRolls":1,"drops":[{"id":2629,"rate":1000,"quality":5},{"id":2620,"rate":1000,"quality":5},{"id":2410,"rate":1000,"quality":5},{"id":2406,"rate":1000,"quality":5}],"cards":[{"id":4137,"chance":100,"count":1}]},"vadon":{"level":16,"hp":820,"speed":70,"damage":12,"exp":6,"radius":15,"scale":100,"gearChance":0,"bossMode":false,"lootRolls":1,"drops":[{"id":2201,"rate":2000,"quality":6,"qualityWeights":[0,0,0,20,30,50]},{"id":22847,"rate":1000,"quality":6,"qualityWeights":[0,0,0,20,30,50]}],"cards":[]},"nine_tail":{"level":25,"hp":2100,"speed":125,"damage":27,"exp":2000,"radius":18,"scale":100,"gearChance":0,"bossMode":false,"lootRolls":1,"drops":[{"id":2505,"rate":50,"quality":-1},{"id":2605,"rate":30,"quality":-1},{"id":1711,"rate":40,"quality":-1}],"cards":[]},"skel_soldier":{"level":27,"hp":3385,"speed":100,"damage":31,"exp":2000,"radius":17,"scale":100,"gearChance":0,"bossMode":false,"lootRolls":1,"drops":[{"id":1216,"rate":50,"quality":-1},{"id":1214,"rate":12,"quality":-1}],"cards":[]},"sohee":{"level":29,"hp":3775,"speed":95,"damage":34,"exp":2000,"radius":16,"scale":100,"gearChance":0,"bossMode":false,"lootRolls":1,"drops":[{"id":2504,"rate":5,"quality":-1},{"id":2277,"rate":1,"quality":-1}],"cards":[]}},"starterEnabled":true,"starterUniformCount":100,"starterItems":[{"id":1222,"quality":5,"count":100},{"id":2410,"quality":5,"count":100},{"id":2406,"quality":5,"count":100},{"id":2511,"quality":5,"count":100},{"id":2509,"quality":5,"count":100},{"id":2505,"quality":5,"count":100},{"id":2268,"quality":5,"count":100},{"id":2115,"quality":5,"count":100},{"id":2124,"quality":5,"count":100},{"id":2107,"quality":5,"count":100},{"id":5038,"quality":5,"count":100},{"id":2629,"quality":5,"count":100},{"id":2630,"quality":5,"count":100},{"id":2620,"quality":5,"count":100},{"id":13303,"quality":5,"count":100},{"id":13301,"quality":5,"count":100},{"id":13160,"quality":5,"count":100},{"id":13156,"quality":5,"count":100},{"id":13151,"quality":5,"count":100},{"id":13150,"quality":5,"count":100},{"id":13104,"quality":5,"count":100},{"id":13101,"quality":5,"count":100},{"id":2357,"quality":5,"count":100},{"id":2367,"quality":5,"count":100},{"id":2316,"quality":5,"count":100},{"id":1262,"quality":5,"count":100},{"id":13011,"quality":5,"count":100},{"id":13007,"quality":5,"count":100},{"id":1234,"quality":5,"count":100},{"id":1228,"quality":5,"count":100},{"id":1189,"quality":5,"count":100},{"id":1163,"quality":5,"count":100},{"id":1138,"quality":5,"count":100},{"id":1135,"quality":5,"count":100},{"id":2286,"quality":5,"count":100},{"id":2291,"quality":5,"count":100},{"id":2296,"quality":5,"count":100},{"id":2276,"quality":5,"count":100},{"id":2263,"quality":5,"count":100},{"id":2260,"quality":5,"count":100},{"id":2201,"quality":5,"count":100},{"id":2205,"quality":5,"count":100},{"id":2256,"quality":5,"count":100},{"id":5017,"quality":5,"count":100},{"id":5019,"quality":5,"count":100},{"id":2254,"quality":5,"count":100},{"id":2255,"quality":5,"count":100},{"id":22847,"quality":5,"count":100},{"id":2678,"quality":5,"count":100},{"id":2679,"quality":5,"count":100},{"id":2619,"quality":5,"count":100},{"id":2616,"quality":5,"count":100},{"id":2614,"quality":5,"count":100},{"id":2353,"quality":5,"count":100},{"id":1648,"quality":5,"count":100},{"id":1734,"quality":5,"count":100},{"id":1722,"quality":5,"count":100},{"id":1718,"quality":5,"count":100},{"id":1528,"quality":5,"count":100},{"id":1530,"quality":5,"count":100},{"id":1377,"quality":5,"count":100},{"id":1370,"quality":5,"count":100},{"id":1913,"quality":5,"count":100},{"id":1964,"quality":5,"count":100}],"starterCards":[{"id":4147,"count":100},{"id":4524,"count":100},{"id":4324,"count":100},{"id":300297,"count":100},{"id":4525,"count":100},{"id":4318,"count":100},{"id":4128,"count":100},{"id":4146,"count":100},{"id":4243,"count":100},{"id":4054,"count":100},{"id":4047,"count":100},{"id":4166,"count":100},{"id":4417,"count":100},{"id":4229,"count":100},{"id":4372,"count":100},{"id":4330,"count":100},{"id":4217,"count":100},{"id":4123,"count":100},{"id":4131,"count":100},{"id":4168,"count":100},{"id":4290,"count":100},{"id":4221,"count":100},{"id":4129,"count":100},{"id":4174,"count":100},{"id":4159,"count":100},{"id":4314,"count":100},{"id":4322,"count":100},{"id":95102,"count":100},{"id":4299,"count":100},{"id":4259,"count":100}],"protectAutoSell":false,"monsterExpMult":1000,"charExpMult":1000,"expCap":10000}
const QUALITY_BY_SRC = {"lunatic":{"2268":5,"2337":5,"5038":5},"poring":{"2406":5,"2410":5,"2620":5,"2629":5}};
const QUALITY_WEIGHTS_BY_SRC = {"vadon":{"2201":[0,0,0,20,30,50],"22847":[0,0,0,20,30,50]}};
const CARD_DROPS_BY_SRC = {"lunatic":[{"id":4147,"chance":100,"count":1},{"id":4524,"chance":100,"count":1},{"id":4324,"chance":100,"count":1},{"id":300297,"chance":100,"count":1},{"id":4525,"chance":100,"count":1},{"id":4318,"chance":100,"count":1},{"id":4128,"chance":100,"count":1},{"id":4146,"chance":100,"count":1},{"id":4243,"chance":100,"count":1}],"poring":[{"id":4137,"chance":100,"count":1}]};
const STARTERS = [{"gearId":1222,"quality":5,"slot":"weapon","count":100},{"gearId":2410,"quality":5,"slot":"shoes","count":100},{"gearId":2406,"quality":5,"slot":"shoes","count":100},{"gearId":2511,"quality":5,"slot":"garment","count":100},{"gearId":2509,"quality":5,"slot":"garment","count":100},{"gearId":2505,"quality":5,"slot":"garment","count":100},{"gearId":2268,"quality":5,"slot":"head_low","count":100},{"gearId":2115,"quality":5,"slot":"shield","count":100},{"gearId":2124,"quality":5,"slot":"shield","count":100},{"gearId":2107,"quality":5,"slot":"shield","count":100},{"gearId":5038,"quality":5,"slot":"head_top","count":100},{"gearId":2629,"quality":5,"slot":"acc","count":100},{"gearId":2630,"quality":5,"slot":"acc","count":100},{"gearId":2620,"quality":5,"slot":"acc","count":100},{"gearId":13303,"quality":5,"slot":"weapon","count":100},{"gearId":13301,"quality":5,"slot":"weapon","count":100},{"gearId":13160,"quality":5,"slot":"weapon","count":100},{"gearId":13156,"quality":5,"slot":"weapon","count":100},{"gearId":13151,"quality":5,"slot":"weapon","count":100},{"gearId":13150,"quality":5,"slot":"weapon","count":100},{"gearId":13104,"quality":5,"slot":"weapon","count":100},{"gearId":13101,"quality":5,"slot":"weapon","count":100},{"gearId":2357,"quality":5,"slot":"armor","count":100},{"gearId":2367,"quality":5,"slot":"armor","count":100},{"gearId":2316,"quality":5,"slot":"armor","count":100},{"gearId":1262,"quality":5,"slot":"weapon","count":100},{"gearId":13011,"quality":5,"slot":"weapon","count":100},{"gearId":13007,"quality":5,"slot":"weapon","count":100},{"gearId":1234,"quality":5,"slot":"weapon","count":100},{"gearId":1228,"quality":5,"slot":"weapon","count":100},{"gearId":1189,"quality":5,"slot":"weapon","count":100},{"gearId":1163,"quality":5,"slot":"weapon","count":100},{"gearId":1138,"quality":5,"slot":"weapon","count":100},{"gearId":1135,"quality":5,"slot":"weapon","count":100},{"gearId":2286,"quality":5,"slot":"head_mid","count":100},{"gearId":2291,"quality":5,"slot":"head_mid","count":100},{"gearId":2296,"quality":5,"slot":"head_mid","count":100},{"gearId":2276,"quality":5,"slot":"head_mid","count":100},{"gearId":2263,"quality":5,"slot":"head_mid","count":100},{"gearId":2260,"quality":5,"slot":"head_mid","count":100},{"gearId":2201,"quality":5,"slot":"head_mid","count":100},{"gearId":2205,"quality":5,"slot":"head_mid","count":100},{"gearId":2256,"quality":5,"slot":"head_top","count":100},{"gearId":5017,"quality":5,"slot":"head_top","count":100},{"gearId":5019,"quality":5,"slot":"head_top","count":100},{"gearId":2254,"quality":5,"slot":"head_top","count":100},{"gearId":2255,"quality":5,"slot":"head_top","count":100},{"gearId":22847,"quality":5,"slot":"acc","count":100},{"gearId":2678,"quality":5,"slot":"acc","count":100},{"gearId":2679,"quality":5,"slot":"acc","count":100},{"gearId":2619,"quality":5,"slot":"acc","count":100},{"gearId":2616,"quality":5,"slot":"acc","count":100},{"gearId":2614,"quality":5,"slot":"acc","count":100},{"gearId":2353,"quality":5,"slot":"armor","count":100},{"gearId":1648,"quality":5,"slot":"weapon","count":100},{"gearId":1734,"quality":5,"slot":"weapon","count":100},{"gearId":1722,"quality":5,"slot":"weapon","count":100},{"gearId":1718,"quality":5,"slot":"weapon","count":100},{"gearId":1528,"quality":5,"slot":"weapon","count":100},{"gearId":1530,"quality":5,"slot":"weapon","count":100},{"gearId":1377,"quality":5,"slot":"weapon","count":100},{"gearId":1370,"quality":5,"slot":"weapon","count":100},{"gearId":1913,"quality":5,"slot":"weapon","count":100},{"gearId":1964,"quality":5,"slot":"weapon","count":100}];
const STARTER_CARDS = [{"cardId":4147,"count":100},{"cardId":4524,"count":100},{"cardId":4324,"count":100},{"cardId":300297,"count":100},{"cardId":4525,"count":100},{"cardId":4318,"count":100},{"cardId":4128,"count":100},{"cardId":4146,"count":100},{"cardId":4243,"count":100},{"cardId":4054,"count":100},{"cardId":4047,"count":100},{"cardId":4166,"count":100},{"cardId":4417,"count":100},{"cardId":4229,"count":100},{"cardId":4372,"count":100},{"cardId":4330,"count":100},{"cardId":4217,"count":100},{"cardId":4123,"count":100},{"cardId":4131,"count":100},{"cardId":4168,"count":100},{"cardId":4290,"count":100},{"cardId":4221,"count":100},{"cardId":4129,"count":100},{"cardId":4174,"count":100},{"cardId":4159,"count":100},{"cardId":4314,"count":100},{"cardId":4322,"count":100},{"cardId":95102,"count":100},{"cardId":4299,"count":100},{"cardId":4259,"count":100}];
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
      const invByUid = new Map();
      for (const invItem of account.inventory) { if (invItem && invItem.uid) invByUid.set(invItem.uid, invItem); }
      for (const starter of STARTERS) {
        const total = Math.max(1, Math.min(999, starter.count || 100));
        for (const ch of characters) {
          if (!ch || !ch.id) continue;
          for (let n = 1; n <= total; n++) {
            const uid = "myloot-" + ch.id + "-" + starter.gearId + "-q" + starter.quality + (n > 1 ? "-" + n : "");
            const markId = prefix + ch.id + ":" + starter.gearId + ":" + starter.quality + (n > 1 ? ":" + n : "");
            const existing = invByUid.get(uid);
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
            const grantedItem = { uid, itemId: starter.gearId, quality: starter.quality, ilvl: 72, cards: [], affixes: [], owner: ch.id, isNew: true };
            account.inventory.push(grantedItem); invByUid.set(uid, grantedItem);
            ch.equipped = ch.equipped || {};
            const slot = starter.slot === "acc" ? (ch.equipped.acc1 ? "acc2" : "acc1") : starter.slot;
            if (slot && !ch.equipped[slot]) ch.equipped[slot] = uid;
            if (!marks[markId]) { marks[markId] = now; marksChanged = true; }
            acctChanged = true; charChanged = true;
          }
        }
      }
      for (const starterCard of STARTER_CARDS) {
        const total = Math.max(1, Math.min(999, starterCard.count || 100));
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
    const lootMarkKeys = Object.keys(marks).filter(k => k.startsWith("loot:"));
    if (lootMarkKeys.length > 4000) {
      lootMarkKeys.slice(0, lootMarkKeys.length - 4000).forEach(k => { delete marks[k]; });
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
    "lunatic": {"drops":[{"id":2337,"rate":2000},{"id":5038,"rate":2000},{"id":2268,"rate":1000}],"patch":{"exp":10000,"boss":"mini","gearRollChance":1,"lootRolls":20}},
    // 波利：必掉判定 100%×1 次，裝備 雷神腰帶（聖物）、怪盜戒指（聖物）、史雷普尼爾之靴（聖物）、戰士長靴（聖物），卡片 海盜之王卡片 100%
    "poring": {"drops":[{"id":2629,"rate":1000},{"id":2620,"rate":1000},{"id":2410,"rate":1000},{"id":2406,"rate":1000}],"patch":{"speed":0,"exp":10000,"scale":1.2,"boss":"mini","gearRollChance":1,"lootRolls":1}},
    // 螃蟹：原版判定，裝備 太陽眼鏡（依機率（聖物 50%））、普隆德拉卷軸（依機率（聖物 50%））
    "vadon": {"drops":[{"id":2201,"rate":2000},{"id":22847,"rate":1000}],"patch":{"exp":10000}},
    // 九尾狐：原版判定，裝備 斗篷（原版隨機）、敏捷別針（原版隨機）、十字弓（原版隨機）
    "nine_tail": {"drops":[{"id":2505,"rate":50},{"id":2605,"rate":30},{"id":1711,"rate":40}],"patch":{"exp":10000}},
    // 邪骸士兵：原版判定，裝備 雙刃短劍（原版隨機）、大駒短劍（原版隨機）
    "skel_soldier": {"drops":[{"id":1216,"rate":50},{"id":1214,"rate":12}],"patch":{"exp":10000}},
    // 鬼女：原版判定，裝備 披肩（原版隨機）、護士帽（原版隨機）
    "sohee": {"drops":[{"id":2504,"rate":5},{"id":2277,"rate":1}],"patch":{"exp":10000}},
    // 蒼蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "chonchon": {"patch":{"exp":10000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin": {"patch":{"exp":10000}},
    // 綠棉蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "fabre": {"patch":{"exp":10000}},
    // 土波利：經驗倍率 ×1,000,000（原版掉落不動）
    "drops": {"patch":{"exp":10000}},
    // 蟲蛹：經驗倍率 ×1,000,000（原版掉落不動）
    "pupa": {"patch":{"exp":10000}},
    // 小雞：經驗倍率 ×1,000,000（原版掉落不動）
    "picky": {"patch":{"exp":10000}},
    // 羅達蛙：經驗倍率 ×1,000,000（原版掉落不動）
    "roda_frog": {"patch":{"exp":10000}},
    // 大嘴鳥蛋：經驗倍率 ×1,000,000（原版掉落不動）
    "peco_egg": {"patch":{"exp":10000}},
    // 藍瘋兔：經驗倍率 ×1,000,000（原版掉落不動）
    "eclipse": {"patch":{"exp":10000}},
    // 禿鷹：經驗倍率 ×1,000,000（原版掉落不動）
    "condor": {"patch":{"exp":10000}},
    // 小野豬：經驗倍率 ×1,000,000（原版掉落不動）
    "savage_babe": {"patch":{"exp":10000}},
    // 蛙王：經驗倍率 ×1,000,000（原版掉落不動）
    "toad": {"patch":{"exp":10000}},
    // 蜂兵：經驗倍率 ×1,000,000（原版掉落不動）
    "hornet": {"patch":{"exp":10000}},
    // 克瑞米：經驗倍率 ×1,000,000（原版掉落不動）
    "creamy": {"patch":{"exp":10000}},
    // 龍蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "dragon_fly": {"patch":{"exp":10000}},
    // 沙漠幼狼：經驗倍率 ×1,000,000（原版掉落不動）
    "baby_desert_wolf": {"patch":{"exp":10000}},
    // 黑狐：經驗倍率 ×1,000,000（原版掉落不動）
    "matyr": {"patch":{"exp":10000}},
    // 蝗蟲之王：經驗倍率 ×1,000,000（原版掉落不動）
    "vocal": {"patch":{"exp":10000}},
    // 搖滾蝗蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "rocker": {"patch":{"exp":10000}},
    // 波利之王：經驗倍率 ×1,000,000（原版掉落不動）
    "mastering": {"patch":{"exp":10000}},
    // 吸血蝙蝠：經驗倍率 ×1,000,000（原版掉落不動）
    "familiar": {"patch":{"exp":10000}},
    // 盜蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "thief_bug": {"patch":{"exp":10000}},
    // 白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou": {"patch":{"exp":10000}},
    // 漂浮蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "plankton": {"patch":{"exp":10000}},
    // 啃咬白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou_bite": {"patch":{"exp":10000}},
    // 瘟疫白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou_plague": {"patch":{"exp":10000}},
    // 鑽地白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou_burrow": {"patch":{"exp":10000}},
    // 紅蝙蝠：經驗倍率 ×1,000,000（原版掉落不動）
    "drainliar": {"patch":{"exp":10000}},
    // 母盜蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "thief_bug_female": {"patch":{"exp":10000}},
    // 藍鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "cramp": {"patch":{"exp":10000}},
    // 黃金蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "golden_thief_bug": {"patch":{"exp":10000}},
    // 庫克雷：經驗倍率 ×1,000,000（原版掉落不動）
    "kukre": {"patch":{"exp":10000}},
    // 水母：經驗倍率 ×1,000,000（原版掉落不動）
    "marina": {"patch":{"exp":10000}},
    // 幽靈波利：經驗倍率 ×1,000,000（原版掉落不動）
    "ghostring": {"patch":{"exp":10000}},
    // 白幽靈：經驗倍率 ×1,000,000（原版掉落不動）
    "whisper": {"patch":{"exp":10000}},
    // 異變魚：經驗倍率 ×1,000,000（原版掉落不動）
    "sword_fish": {"patch":{"exp":10000}},
    // 邪骸海盜：經驗倍率 ×1,000,000（原版掉落不動）
    "pirate_skel": {"patch":{"exp":10000}},
    // 海盜之王：經驗倍率 ×1,000,000（原版掉落不動）
    "drake": {"patch":{"exp":10000}},
    // 卡那多斯：經驗倍率 ×1,000,000（原版掉落不動）
    "cornutus": {"patch":{"exp":10000}},
    // 烏賊：經驗倍率 ×1,000,000（原版掉落不動）
    "marse": {"patch":{"exp":10000}},
    // 狄奧斯：經驗倍率 ×1,000,000（原版掉落不動）
    "deviace": {"patch":{"exp":10000}},
    // 劍魚：經驗倍率 ×1,000,000（原版掉落不動）
    "phen": {"patch":{"exp":10000}},
    // 人魚：經驗倍率 ×1,000,000（原版掉落不動）
    "obeaune": {"patch":{"exp":10000}},
    // 海神：經驗倍率 ×1,000,000（原版掉落不動）
    "strouf": {"patch":{"exp":10000}},
    // 人魚士兵：經驗倍率 ×1,000,000（原版掉落不動）
    "merman": {"patch":{"exp":10000}},
    // 大腳龍蝦：經驗倍率 ×1,000,000（原版掉落不動）
    "king_dramoh": {"patch":{"exp":10000}},
    // 魔鬼大烏賊：經驗倍率 ×1,000,000（原版掉落不動）
    "kraken": {"patch":{"exp":10000}},
    // 魔菇：經驗倍率 ×1,000,000（原版掉落不動）
    "spore": {"patch":{"exp":10000}},
    // 波波利：經驗倍率 ×1,000,000（原版掉落不動）
    "poporing": {"patch":{"exp":10000}},
    // 樹精：經驗倍率 ×1,000,000（原版掉落不動）
    "willow": {"patch":{"exp":10000}},
    // 青蛇：經驗倍率 ×1,000,000（原版掉落不動）
    "snake": {"patch":{"exp":10000}},
    // 森靈：經驗倍率 ×1,000,000（原版掉落不動）
    "worm_tail": {"patch":{"exp":10000}},
    // 毒魔菇：經驗倍率 ×1,000,000（原版掉落不動）
    "poison_spore": {"patch":{"exp":10000}},
    // 天使波利：經驗倍率 ×1,000,000（原版掉落不動）
    "angeling": {"patch":{"exp":10000}},
    // 狸貓：經驗倍率 ×1,000,000（原版掉落不動）
    "smokie": {"patch":{"exp":10000}},
    // 狼：經驗倍率 ×1,000,000（原版掉落不動）
    "wolf": {"patch":{"exp":10000}},
    // 長老樹精：經驗倍率 ×1,000,000（原版掉落不動）
    "elder_willow": {"patch":{"exp":10000}},
    // 灰森靈：經驗倍率 ×1,000,000（原版掉落不動）
    "stem_worm": {"patch":{"exp":10000}},
    // 惡魔波利：經驗倍率 ×1,000,000（原版掉落不動）
    "deviling": {"patch":{"exp":10000}},
    // 刺尾蜻蜓：經驗倍率 ×1,000,000（原版掉落不動）
    "dragon_tail": {"patch":{"exp":10000}},
    // 大腳熊：經驗倍率 ×1,000,000（原版掉落不動）
    "bigfoot": {"patch":{"exp":10000}},
    // 流浪之狼：經驗倍率 ×1,000,000（原版掉落不動）
    "vagabond_wolf": {"patch":{"exp":10000}},
    // 土人：經驗倍率 ×1,000,000（原版掉落不動）
    "dokebi": {"patch":{"exp":10000}},
    // 黑蛇：經驗倍率 ×1,000,000（原版掉落不動）
    "side_winder": {"patch":{"exp":10000}},
    // 虎王：經驗倍率 ×1,000,000（原版掉落不動）
    "eddga": {"patch":{"exp":10000}},
    // 群葉貓：經驗倍率 ×1,000,000（原版掉落不動）
    "leaf_cat": {"patch":{"exp":10000}},
    // 紙妖：經驗倍率 ×1,000,000（原版掉落不動）
    "the_paper": {"patch":{"exp":10000}},
    // 螳螂：經驗倍率 ×1,000,000（原版掉落不動）
    "mantis": {"patch":{"exp":10000}},
    // 邪骸戰士：經驗倍率 ×1,000,000（原版掉落不動）
    "skeleton": {"patch":{"exp":10000}},
    // 腐屍：經驗倍率 ×1,000,000（原版掉落不動）
    "zombie": {"patch":{"exp":10000}},
    // 木乃伊：經驗倍率 ×1,000,000（原版掉落不動）
    "mummy": {"patch":{"exp":10000}},
    // 寶箱怪：經驗倍率 ×1,000,000（原版掉落不動）
    "mimic": {"patch":{"exp":10000}},
    // 釣魚河童：經驗倍率 ×1,000,000（原版掉落不動）
    "kapha": {"patch":{"exp":10000}},
    // 邪惡木乃伊：經驗倍率 ×1,000,000（原版掉落不動）
    "ancient_mummy": {"patch":{"exp":10000}},
    // 邪骸戰士長：經驗倍率 ×1,000,000（原版掉落不動）
    "skeleton_general": {"patch":{"exp":10000}},
    // 舞獅：經驗倍率 ×1,000,000（原版掉落不動）
    "dancing_dragon": {"patch":{"exp":10000}},
    // 妖道：經驗倍率 ×1,000,000（原版掉落不動）
    "bon_gun": {"patch":{"exp":10000}},
    // 小青：經驗倍率 ×1,000,000（原版掉落不動）
    "chung_e": {"patch":{"exp":10000}},
    // 殭屍：經驗倍率 ×1,000,000（原版掉落不動）
    "munak": {"patch":{"exp":10000}},
    // 邪骸獸人：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_skeleton": {"patch":{"exp":10000}},
    // 蛇女：經驗倍率 ×1,000,000（原版掉落不動）
    "isis": {"patch":{"exp":10000}},
    // 狂暴月夜貓：經驗倍率 ×1,000,000（原版掉落不動）
    "cat_o_nine_tail": {"patch":{"exp":10000}},
    // 猴桃木：經驗倍率 ×1,000,000（原版掉落不動）
    "live_peach_tree": {"patch":{"exp":10000}},
    // 狂暴螳螂：經驗倍率 ×1,000,000（原版掉落不動）
    "killer_mantis": {"patch":{"exp":10000}},
    // 妖君：經驗倍率 ×1,000,000（原版掉落不動）
    "hyegun": {"patch":{"exp":10000}},
    // 邪骸浪人：經驗倍率 ×1,000,000（原版掉落不動）
    "wanderer": {"patch":{"exp":10000}},
    // 鬼火：經驗倍率 ×1,000,000（原版掉落不動）
    "horong": {"patch":{"exp":10000}},
    // 赤蒼蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "hunter_fly": {"patch":{"exp":10000}},
    // 鐵蠍：經驗倍率 ×1,000,000（原版掉落不動）
    "iron_fist": {"patch":{"exp":10000}},
    // 墨蛇：經驗倍率 ×1,000,000（原版掉落不動）
    "ink_serpent": {"patch":{"exp":10000}},
    // 機木人：經驗倍率 ×1,000,000（原版掉落不動）
    "wooden_golem": {"patch":{"exp":10000}},
    // 元宵童子：經驗倍率 ×1,000,000（原版掉落不動）
    "rice_cake_boy": {"patch":{"exp":10000}},
    // 彈簧兔：經驗倍率 ×1,000,000（原版掉落不動）
    "spring_rabbit": {"patch":{"exp":10000}},
    // 月夜貓：經驗倍率 ×1,000,000（原版掉落不動）
    "moonlight": {"patch":{"exp":10000}},
    // 白素貞：經驗倍率 ×1,000,000（原版掉落不動）
    "bacsojin": {"patch":{"exp":10000}},
    // 蛇王：經驗倍率 ×1,000,000（原版掉落不動）
    "dark_snake_lord": {"patch":{"exp":10000}},
    // 獸人戰士：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_warrior": {"patch":{"exp":10000}},
    // 小龍：經驗倍率 ×1,000,000（原版掉落不動）
    "petite": {"patch":{"exp":10000}},
    // 獸人女戰士：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_lady": {"patch":{"exp":10000}},
    // 小龍：經驗倍率 ×1,000,000（原版掉落不動）
    "petite_sky": {"patch":{"exp":10000}},
    // 毒蜘蛛：經驗倍率 ×1,000,000（原版掉落不動）
    "argos": {"patch":{"exp":10000}},
    // 龍蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "gef_dragon_fly": {"patch":{"exp":10000}},
    // Argiope Egg Sac：經驗倍率 ×1,000,000（原版掉落不動）
    "argiope_egg": {"patch":{"exp":0}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold": {"patch":{"exp":10000}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_2": {"patch":{"exp":10000}},
    // 巨蜈蚣：經驗倍率 ×1,000,000（原版掉落不動）
    "gef_argiope": {"patch":{"exp":10000}},
    // 大斧犬妖頭目：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_axe": {"patch":{"exp":10000}},
    // 鐵鎚犬妖頭目：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_hammer": {"patch":{"exp":10000}},
    // 狼牙棒犬妖頭目：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_mace": {"patch":{"exp":10000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_1": {"patch":{"exp":10000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_2": {"patch":{"exp":10000}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_runner": {"patch":{"exp":0}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_3": {"patch":{"exp":10000}},
    // 獸人寶寶：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_baby": {"patch":{"exp":10000}},
    // 巨蜈蚣：經驗倍率 ×1,000,000（原版掉落不動）
    "argiope": {"patch":{"exp":10000}},
    // 巨蜈蚣：經驗倍率 ×1,000,000（原版掉落不動）
    "argiope_spawn": {"patch":{"exp":10000}},
    // 犬妖戰旗：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_banner": {"patch":{"exp":0}},
    // 犬妖首領：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_leader": {"patch":{"exp":10000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_3": {"patch":{"exp":10000}},
    // 蒸汽哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_steam": {"patch":{"exp":10000}},
    // 獸人弓箭手：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_archer": {"patch":{"exp":10000}},
    // 獸人戰士長：經驗倍率 ×1,000,000（原版掉落不動）
    "high_orc": {"patch":{"exp":10000}},
    // 蒸汽哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_steamrider": {"patch":{"exp":10000}},
    // 薩滿圖騰：經驗倍率 ×1,000,000（原版掉落不動）
    "t3_totem": {"patch":{"exp":10000}},
    // 薩滿施法者：經驗倍率 ×1,000,000（原版掉落不動）
    "t3_caster": {"patch":{"exp":10000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_4": {"patch":{"exp":10000}},
    // 哥布靈首領：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_leader": {"patch":{"exp":10000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_5": {"patch":{"exp":10000}},
    // 哥布靈王：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_king_t": {"patch":{"exp":10000}},
    // 蟻卵：經驗倍率 ×1,000,000（原版掉落不動）
    "ant_egg": {"patch":{"exp":10000}},
    // 工蟻：經驗倍率 ×1,000,000（原版掉落不動）
    "andre": {"patch":{"exp":10000}},
    // 俄塞里斯：經驗倍率 ×1,000,000（原版掉落不動）
    "osiris": {"patch":{"exp":10000}},
    // 皮爾：經驗倍率 ×1,000,000（原版掉落不動）
    "piere": {"patch":{"exp":10000}},
    // 迪尼羅：經驗倍率 ×1,000,000（原版掉落不動）
    "deniro": {"patch":{"exp":10000}},
    // 維塔塔：經驗倍率 ×1,000,000（原版掉落不動）
    "vitata": {"patch":{"exp":10000}},
    // 吉爾斯：經驗倍率 ×1,000,000（原版掉落不動）
    "giearth": {"patch":{"exp":10000}},
    // 兵蟻：經驗倍率 ×1,000,000（原版掉落不動）
    "soldier_andre": {"patch":{"exp":10000}},
    // 獸人英雄：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_hero": {"patch":{"exp":10000}},
    // 小巴風特：經驗倍率 ×1,000,000（原版掉落不動）
    "baphomet_jr": {"patch":{"exp":10000}},
    // 蟻后：經驗倍率 ×1,000,000（原版掉落不動）
    "maya": {"patch":{"exp":10000}},
    // 食屍鬼：經驗倍率 ×1,000,000（原版掉落不動）
    "ghoul": {"patch":{"exp":10000}},
    // 巴風特：經驗倍率 ×1,000,000（原版掉落不動）
    "baphomet": {"patch":{"exp":10000}},
    // 惡靈：經驗倍率 ×1,000,000（原版掉落不動）
    "wraith": {"patch":{"exp":10000}},
    // 卡利茲堡：經驗倍率 ×1,000,000（原版掉落不動）
    "khalitzburg": {"patch":{"exp":10000}},
    // 深淵騎士：經驗倍率 ×1,000,000（原版掉落不動）
    "abysmal_knight": {"patch":{"exp":10000}},
    // 白幽靈：經驗倍率 ×1,000,000（原版掉落不動）
    "geffen_whisper": {"patch":{"exp":10000}},
    // 黑暗之王：經驗倍率 ×1,000,000（原版掉落不動）
    "dark_lord": {"patch":{"exp":10000}},
    // 赤蒼蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "geffen_hunter_fly": {"patch":{"exp":10000}},
    // 綠腐屍：經驗倍率 ×1,000,000（原版掉落不動）
    "geffen_ghoul": {"patch":{"exp":10000}},
    // 夢魘：經驗倍率 ×1,000,000（原版掉落不動）
    "nightmare": {"patch":{"exp":10000}},
    // 夢魘領主：經驗倍率 ×1,000,000（原版掉落不動）
    "nightmare_lord": {"patch":{"exp":10000}},
    // 傀儡娃娃：經驗倍率 ×1,000,000（原版掉落不動）
    "marionette": {"patch":{"exp":10000}},
    // 雄壯小惡魔：經驗倍率 ×1,000,000（原版掉落不動）
    "mighty_deviruchi": {"patch":{"exp":10000}},
    // 朽魔：經驗倍率 ×1,000,000（原版掉落不動）
    "punk": {"patch":{"exp":10000}},
    // 小惡魔：經驗倍率 ×1,000,000（原版掉落不動）
    "deviruchi": {"patch":{"exp":10000}},
    // 死靈：經驗倍率 ×1,000,000（原版掉落不動）
    "doppelganger": {"patch":{"exp":10000}},
    // 飛行魔書：經驗倍率 ×1,000,000（原版掉落不動）
    "rideword": {"patch":{"exp":10000}},
    // 古鐘魔：經驗倍率 ×1,000,000（原版掉落不動）
    "clock": {"patch":{"exp":10000}},
    // 憤怒古鐘魔：經驗倍率 ×1,000,000（原版掉落不動）
    "angry_clock": {"patch":{"exp":10000}},
    // 鐘怪：經驗倍率 ×1,000,000（原版掉落不動）
    "alarm": {"patch":{"exp":10000}},
    // 鐘塔守護者：經驗倍率 ×1,000,000（原版掉落不動）
    "c_tower_manager": {"patch":{"exp":10000}},
    // 闇●盜賊：經驗倍率 ×1,000,000（原版掉落不動）
    "whikebain": {"patch":{"exp":10000}},
    // 邪靈魔導士：經驗倍率 ×1,000,000（原版掉落不動）
    "elder": {"patch":{"exp":10000}},
    // 闇●劍士：經驗倍率 ×1,000,000（原版掉落不動）
    "ygnizem": {"patch":{"exp":10000}},
    // 時間支配者：經驗倍率 ×1,000,000（原版掉落不動）
    "timeholder": {"patch":{"exp":10000}},
    // 闇●弓箭手：經驗倍率 ×1,000,000（原版掉落不動）
    "kavac": {"patch":{"exp":10000}},
    // 闇●服事：經驗倍率 ×1,000,000（原版掉落不動）
    "erend": {"patch":{"exp":10000}},
    // 闇●商人：經驗倍率 ×1,000,000（原版掉落不動）
    "armaia": {"patch":{"exp":10000}},
    // 闇●巫師：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_wizard": {"patch":{"exp":10000}},
    // 闇●刺客：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_assassin": {"patch":{"exp":10000}},
    // 闇●鐵匠：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_blacksmith": {"patch":{"exp":10000}},
    // 闇●魔法師：經驗倍率 ×1,000,000（原版掉落不動）
    "rawrel": {"patch":{"exp":10000}},
    // 闇●祭司：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_priest": {"patch":{"exp":10000}},
    // 闇●騎士：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_knight": {"patch":{"exp":10000}},
    // 甜餅人：經驗倍率 ×1,000,000（原版掉落不動）
    "cookie_xmas": {"patch":{"exp":10000}},
    // 冰波利：經驗倍率 ×1,000,000（原版掉落不動）
    "marin": {"patch":{"exp":10000}},
    // 闇●獵人：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_hunter": {"patch":{"exp":10000}},
    // 卡崙寶寶：經驗倍率 ×1,000,000（原版掉落不動）
    "garm_baby": {"patch":{"exp":10000}},
    // 綠餅人：經驗倍率 ×1,000,000（原版掉落不動）
    "cookie": {"patch":{"exp":10000}},
    // 聖誕南瓜先生：經驗倍率 ×1,000,000（原版掉落不動）
    "xmas_jakk": {"patch":{"exp":10000}},
    // 冰巨人：經驗倍率 ×1,000,000（原版掉落不動）
    "ice_titan": {"patch":{"exp":10000}},
    // 玩具士兵：經驗倍率 ×1,000,000（原版掉落不動）
    "cruiser": {"patch":{"exp":10000}},
    // 雪獸：經驗倍率 ×1,000,000（原版掉落不動）
    "snowier": {"patch":{"exp":10000}},
    // 安東尼奧：經驗倍率 ×1,000,000（原版掉落不動）
    "antonio": {"patch":{"exp":10000}},
    // 邪惡禮盒：經驗倍率 ×1,000,000（原版掉落不動）
    "mystcase": {"patch":{"exp":10000}},
    // 聖誕哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "xmas_goblin": {"patch":{"exp":10000}},
    // 聖誕獸人：經驗倍率 ×1,000,000（原版掉落不動）
    "xmas_orc": {"patch":{"exp":10000}},
    // 卡崙：經驗倍率 ×1,000,000（原版掉落不動）
    "garm": {"patch":{"exp":10000}},
  },
  hooks: {
    ready: function () { return startGrantPoll(); },
    town: function () { return startGrantPoll(); },
    battle: function () { var stop = startGrantPoll(); return function () { stop(); grantPoll(); }; },
  },
};

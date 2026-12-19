// 由 RO 倖存者參數編輯器產生；再次套用會更新這個檔案。
// 經驗倍率：怪物 ×1000 × 角色升級 ×1000 = 合計 ×1,000,000，套用到全部怪物經驗（基本與職業等級一起加速）。
// 每隻怪物一份獨立設定：monsterOverrides 覆寫該怪物本身的掉落表與素質，
// 需要 extensions/registry.js 的 RO-EDITOR-OVERRIDES 修補（編輯器套用時一併寫入）。
// RO_SURVIVOR_EDITOR_CONFIG: {"version":2,"baseMonster":"lunatic","profiles":{"lunatic":{"level":1,"hp":25,"speed":85,"damage":3,"exp":2000,"radius":12,"scale":100,"gearChance":100,"bossMode":true,"lootRolls":20,"drops":[{"id":2337,"rate":2000,"quality":5},{"id":5038,"rate":2000,"quality":5},{"id":2268,"rate":1000,"quality":5}],"cards":[{"id":4147,"chance":100,"count":1},{"id":4524,"chance":100,"count":1},{"id":4324,"chance":100,"count":1},{"id":300297,"chance":100,"count":1},{"id":4525,"chance":100,"count":1},{"id":4318,"chance":100,"count":1},{"id":4128,"chance":100,"count":1},{"id":4146,"chance":100,"count":1},{"id":4243,"chance":100,"count":1}]},"poring":{"level":1,"hp":30,"speed":0,"damage":3,"exp":2000,"radius":14,"scale":100,"gearChance":100,"bossMode":true,"lootRolls":20,"drops":[{"id":2629,"rate":1000,"quality":5},{"id":2620,"rate":1000,"quality":5},{"id":2410,"rate":1000,"quality":5},{"id":2406,"rate":1000,"quality":5}],"cards":[{"id":4137,"chance":100,"count":1}]}},"starterEnabled":true,"starterItems":[{"id":1222,"quality":5,"count":20},{"id":2410,"quality":5,"count":20},{"id":2406,"quality":5,"count":20},{"id":2511,"quality":5,"count":20},{"id":2509,"quality":5,"count":20},{"id":2505,"quality":5,"count":20},{"id":2268,"quality":5,"count":20},{"id":2115,"quality":5,"count":20},{"id":2124,"quality":5,"count":20},{"id":2107,"quality":5,"count":20},{"id":5038,"quality":5,"count":20},{"id":2629,"quality":5,"count":20},{"id":2630,"quality":5,"count":20},{"id":2620,"quality":5,"count":20},{"id":13303,"quality":5,"count":20},{"id":13301,"quality":5,"count":20},{"id":13160,"quality":5,"count":20},{"id":13156,"quality":5,"count":20},{"id":13151,"quality":5,"count":20},{"id":13150,"quality":5,"count":20},{"id":13104,"quality":5,"count":20},{"id":13101,"quality":5,"count":20},{"id":2357,"quality":5,"count":20},{"id":2367,"quality":5,"count":20},{"id":2316,"quality":5,"count":20},{"id":1265,"quality":5,"count":20},{"id":1262,"quality":5,"count":20},{"id":1261,"quality":5,"count":20},{"id":1258,"quality":5,"count":20},{"id":1256,"quality":5,"count":20},{"id":1254,"quality":5,"count":20},{"id":13011,"quality":5,"count":20},{"id":13007,"quality":5,"count":20},{"id":13046,"quality":5,"count":20},{"id":13006,"quality":5,"count":20},{"id":13001,"quality":5,"count":20},{"id":1234,"quality":5,"count":20},{"id":1228,"quality":5,"count":20},{"id":1189,"quality":5,"count":20},{"id":1163,"quality":5,"count":20},{"id":1138,"quality":5,"count":20},{"id":1135,"quality":5,"count":20},{"id":2286,"quality":5,"count":20},{"id":2291,"quality":5,"count":20},{"id":2296,"quality":5,"count":20},{"id":2276,"quality":5,"count":20},{"id":2263,"quality":5,"count":20},{"id":2260,"quality":5,"count":20},{"id":2201,"quality":5,"count":20},{"id":2205,"quality":5,"count":20},{"id":2212,"quality":5,"count":20},{"id":2256,"quality":5,"count":20},{"id":5017,"quality":5,"count":20},{"id":5019,"quality":5,"count":20},{"id":2254,"quality":5,"count":20},{"id":2255,"quality":5,"count":20},{"id":22847,"quality":5,"count":20},{"id":2678,"quality":5,"count":20},{"id":2679,"quality":5,"count":20},{"id":2619,"quality":5,"count":20},{"id":2616,"quality":5,"count":20},{"id":2614,"quality":5,"count":20},{"id":2353,"quality":5,"count":20}],"starterCards":[{"id":4147,"count":20},{"id":4524,"count":20},{"id":4324,"count":20},{"id":300297,"count":20},{"id":4525,"count":20},{"id":4318,"count":20},{"id":4128,"count":20},{"id":4146,"count":20},{"id":4243,"count":20},{"id":4054,"count":20},{"id":4047,"count":20},{"id":4166,"count":20},{"id":4417,"count":20},{"id":4229,"count":20},{"id":4372,"count":20},{"id":4330,"count":20},{"id":4217,"count":20},{"id":4123,"count":20},{"id":4131,"count":20},{"id":4168,"count":20},{"id":4290,"count":20},{"id":4221,"count":20},{"id":4129,"count":20},{"id":4174,"count":20},{"id":4159,"count":20},{"id":4314,"count":20},{"id":4322,"count":20},{"id":95102,"count":20},{"id":4299,"count":20},{"id":4259,"count":20}],"protectAutoSell":false,"monsterExpMult":1000,"charExpMult":1000}
const QUALITY_BY_SRC = {"lunatic":{"2268":5,"2337":5,"5038":5},"poring":{"2406":5,"2410":5,"2620":5,"2629":5}};
const QUALITY_WEIGHTS_BY_SRC = {};
const CARD_DROPS_BY_SRC = {"lunatic":[{"id":4147,"chance":100,"count":1},{"id":4524,"chance":100,"count":1},{"id":4324,"chance":100,"count":1},{"id":300297,"chance":100,"count":1},{"id":4525,"chance":100,"count":1},{"id":4318,"chance":100,"count":1},{"id":4128,"chance":100,"count":1},{"id":4146,"chance":100,"count":1},{"id":4243,"chance":100,"count":1}],"poring":[{"id":4137,"chance":100,"count":1}]};
const STARTERS = [{"gearId":1222,"quality":5,"slot":"weapon","count":20},{"gearId":2410,"quality":5,"slot":"shoes","count":20},{"gearId":2406,"quality":5,"slot":"shoes","count":20},{"gearId":2511,"quality":5,"slot":"garment","count":20},{"gearId":2509,"quality":5,"slot":"garment","count":20},{"gearId":2505,"quality":5,"slot":"garment","count":20},{"gearId":2268,"quality":5,"slot":"head_low","count":20},{"gearId":2115,"quality":5,"slot":"shield","count":20},{"gearId":2124,"quality":5,"slot":"shield","count":20},{"gearId":2107,"quality":5,"slot":"shield","count":20},{"gearId":5038,"quality":5,"slot":"head_top","count":20},{"gearId":2629,"quality":5,"slot":"acc","count":20},{"gearId":2630,"quality":5,"slot":"acc","count":20},{"gearId":2620,"quality":5,"slot":"acc","count":20},{"gearId":13303,"quality":5,"slot":"weapon","count":20},{"gearId":13301,"quality":5,"slot":"weapon","count":20},{"gearId":13160,"quality":5,"slot":"weapon","count":20},{"gearId":13156,"quality":5,"slot":"weapon","count":20},{"gearId":13151,"quality":5,"slot":"weapon","count":20},{"gearId":13150,"quality":5,"slot":"weapon","count":20},{"gearId":13104,"quality":5,"slot":"weapon","count":20},{"gearId":13101,"quality":5,"slot":"weapon","count":20},{"gearId":2357,"quality":5,"slot":"armor","count":20},{"gearId":2367,"quality":5,"slot":"armor","count":20},{"gearId":2316,"quality":5,"slot":"armor","count":20},{"gearId":1265,"quality":5,"slot":"weapon","count":20},{"gearId":1262,"quality":5,"slot":"weapon","count":20},{"gearId":1261,"quality":5,"slot":"weapon","count":20},{"gearId":1258,"quality":5,"slot":"weapon","count":20},{"gearId":1256,"quality":5,"slot":"weapon","count":20},{"gearId":1254,"quality":5,"slot":"weapon","count":20},{"gearId":13011,"quality":5,"slot":"weapon","count":20},{"gearId":13007,"quality":5,"slot":"weapon","count":20},{"gearId":13046,"quality":5,"slot":"weapon","count":20},{"gearId":13006,"quality":5,"slot":"weapon","count":20},{"gearId":13001,"quality":5,"slot":"weapon","count":20},{"gearId":1234,"quality":5,"slot":"weapon","count":20},{"gearId":1228,"quality":5,"slot":"weapon","count":20},{"gearId":1189,"quality":5,"slot":"weapon","count":20},{"gearId":1163,"quality":5,"slot":"weapon","count":20},{"gearId":1138,"quality":5,"slot":"weapon","count":20},{"gearId":1135,"quality":5,"slot":"weapon","count":20},{"gearId":2286,"quality":5,"slot":"head_mid","count":20},{"gearId":2291,"quality":5,"slot":"head_mid","count":20},{"gearId":2296,"quality":5,"slot":"head_mid","count":20},{"gearId":2276,"quality":5,"slot":"head_mid","count":20},{"gearId":2263,"quality":5,"slot":"head_mid","count":20},{"gearId":2260,"quality":5,"slot":"head_mid","count":20},{"gearId":2201,"quality":5,"slot":"head_mid","count":20},{"gearId":2205,"quality":5,"slot":"head_mid","count":20},{"gearId":2212,"quality":5,"slot":"head_mid","count":20},{"gearId":2256,"quality":5,"slot":"head_top","count":20},{"gearId":5017,"quality":5,"slot":"head_top","count":20},{"gearId":5019,"quality":5,"slot":"head_top","count":20},{"gearId":2254,"quality":5,"slot":"head_top","count":20},{"gearId":2255,"quality":5,"slot":"head_top","count":20},{"gearId":22847,"quality":5,"slot":"acc","count":20},{"gearId":2678,"quality":5,"slot":"acc","count":20},{"gearId":2679,"quality":5,"slot":"acc","count":20},{"gearId":2619,"quality":5,"slot":"acc","count":20},{"gearId":2616,"quality":5,"slot":"acc","count":20},{"gearId":2614,"quality":5,"slot":"acc","count":20},{"gearId":2353,"quality":5,"slot":"armor","count":20}];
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
    "lunatic": {"drops":[{"id":2337,"rate":2000},{"id":5038,"rate":2000},{"id":2268,"rate":1000}],"patch":{"exp":100000000,"boss":"mini","gearRollChance":1,"lootRolls":20}},
    // 波利：必掉判定 100%×20 次，裝備 雷神腰帶（聖物）、怪盜戒指（聖物）、史雷普尼爾之靴（聖物）、戰士長靴（聖物），卡片 海盜之王卡片 100%
    "poring": {"drops":[{"id":2629,"rate":1000},{"id":2620,"rate":1000},{"id":2410,"rate":1000},{"id":2406,"rate":1000}],"patch":{"speed":0,"exp":100000000,"boss":"mini","gearRollChance":1,"lootRolls":20}},
    // 蒼蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "chonchon": {"patch":{"exp":2000000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin": {"patch":{"exp":5000000}},
    // 綠棉蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "fabre": {"patch":{"exp":1000000}},
    // 土波利：經驗倍率 ×1,000,000（原版掉落不動）
    "drops": {"patch":{"exp":2000000}},
    // 蟲蛹：經驗倍率 ×1,000,000（原版掉落不動）
    "pupa": {"patch":{"exp":2000000}},
    // 小雞：經驗倍率 ×1,000,000（原版掉落不動）
    "picky": {"patch":{"exp":2000000}},
    // 羅達蛙：經驗倍率 ×1,000,000（原版掉落不動）
    "roda_frog": {"patch":{"exp":2000000}},
    // 大嘴鳥蛋：經驗倍率 ×1,000,000（原版掉落不動）
    "peco_egg": {"patch":{"exp":3000000}},
    // 藍瘋兔：經驗倍率 ×1,000,000（原版掉落不動）
    "eclipse": {"patch":{"exp":100000000}},
    // 禿鷹：經驗倍率 ×1,000,000（原版掉落不動）
    "condor": {"patch":{"exp":3000000}},
    // 小野豬：經驗倍率 ×1,000,000（原版掉落不動）
    "savage_babe": {"patch":{"exp":3000000}},
    // 蛙王：經驗倍率 ×1,000,000（原版掉落不動）
    "toad": {"patch":{"exp":100000000}},
    // 蜂兵：經驗倍率 ×1,000,000（原版掉落不動）
    "hornet": {"patch":{"exp":3000000}},
    // 克瑞米：經驗倍率 ×1,000,000（原版掉落不動）
    "creamy": {"patch":{"exp":3000000}},
    // 龍蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "dragon_fly": {"patch":{"exp":100000000}},
    // 沙漠幼狼：經驗倍率 ×1,000,000（原版掉落不動）
    "baby_desert_wolf": {"patch":{"exp":5000000}},
    // 黑狐：經驗倍率 ×1,000,000（原版掉落不動）
    "matyr": {"patch":{"exp":5000000}},
    // 蝗蟲之王：經驗倍率 ×1,000,000（原版掉落不動）
    "vocal": {"patch":{"exp":100000000}},
    // 搖滾蝗蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "rocker": {"patch":{"exp":6000000}},
    // 波利之王：經驗倍率 ×1,000,000（原版掉落不動）
    "mastering": {"patch":{"exp":100000000}},
    // 吸血蝙蝠：經驗倍率 ×1,000,000（原版掉落不動）
    "familiar": {"patch":{"exp":4000000}},
    // 盜蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "thief_bug": {"patch":{"exp":4000000}},
    // 白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou": {"patch":{"exp":5000000}},
    // 漂浮蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "plankton": {"patch":{"exp":5000000}},
    // 啃咬白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou_bite": {"patch":{"exp":100000000}},
    // 瘟疫白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou_plague": {"patch":{"exp":100000000}},
    // 鑽地白鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "tarou_burrow": {"patch":{"exp":100000000}},
    // 紅蝙蝠：經驗倍率 ×1,000,000（原版掉落不動）
    "drainliar": {"patch":{"exp":6000000}},
    // 母盜蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "thief_bug_female": {"patch":{"exp":6000000}},
    // 藍鼠：經驗倍率 ×1,000,000（原版掉落不動）
    "cramp": {"patch":{"exp":7000000}},
    // 黃金蟲：經驗倍率 ×1,000,000（原版掉落不動）
    "golden_thief_bug": {"patch":{"exp":100000000}},
    // 庫克雷：經驗倍率 ×1,000,000（原版掉落不動）
    "kukre": {"patch":{"exp":4000000}},
    // 水母：經驗倍率 ×1,000,000（原版掉落不動）
    "marina": {"patch":{"exp":4000000}},
    // 幽靈波利：經驗倍率 ×1,000,000（原版掉落不動）
    "ghostring": {"patch":{"exp":100000000}},
    // 白幽靈：經驗倍率 ×1,000,000（原版掉落不動）
    "whisper": {"patch":{"exp":6000000}},
    // 異變魚：經驗倍率 ×1,000,000（原版掉落不動）
    "sword_fish": {"patch":{"exp":8000000}},
    // 邪骸海盜：經驗倍率 ×1,000,000（原版掉落不動）
    "pirate_skel": {"patch":{"exp":9000000}},
    // 海盜之王：經驗倍率 ×1,000,000（原版掉落不動）
    "drake": {"patch":{"exp":100000000}},
    // 螃蟹：經驗倍率 ×1,000,000（原版掉落不動）
    "vadon": {"patch":{"exp":6000000}},
    // 卡那多斯：經驗倍率 ×1,000,000（原版掉落不動）
    "cornutus": {"patch":{"exp":6000000}},
    // 烏賊：經驗倍率 ×1,000,000（原版掉落不動）
    "marse": {"patch":{"exp":6000000}},
    // 狄奧斯：經驗倍率 ×1,000,000（原版掉落不動）
    "deviace": {"patch":{"exp":100000000}},
    // 劍魚：經驗倍率 ×1,000,000（原版掉落不動）
    "phen": {"patch":{"exp":7000000}},
    // 人魚：經驗倍率 ×1,000,000（原版掉落不動）
    "obeaune": {"patch":{"exp":7000000}},
    // 海神：經驗倍率 ×1,000,000（原版掉落不動）
    "strouf": {"patch":{"exp":100000000}},
    // 人魚士兵：經驗倍率 ×1,000,000（原版掉落不動）
    "merman": {"patch":{"exp":9000000}},
    // 大腳龍蝦：經驗倍率 ×1,000,000（原版掉落不動）
    "king_dramoh": {"patch":{"exp":100000000}},
    // 魔鬼大烏賊：經驗倍率 ×1,000,000（原版掉落不動）
    "kraken": {"patch":{"exp":100000000}},
    // 魔菇：經驗倍率 ×1,000,000（原版掉落不動）
    "spore": {"patch":{"exp":6000000}},
    // 波波利：經驗倍率 ×1,000,000（原版掉落不動）
    "poporing": {"patch":{"exp":6000000}},
    // 樹精：經驗倍率 ×1,000,000（原版掉落不動）
    "willow": {"patch":{"exp":6000000}},
    // 青蛇：經驗倍率 ×1,000,000（原版掉落不動）
    "snake": {"patch":{"exp":7000000}},
    // 森靈：經驗倍率 ×1,000,000（原版掉落不動）
    "worm_tail": {"patch":{"exp":7000000}},
    // 毒魔菇：經驗倍率 ×1,000,000（原版掉落不動）
    "poison_spore": {"patch":{"exp":8000000}},
    // 天使波利：經驗倍率 ×1,000,000（原版掉落不動）
    "angeling": {"patch":{"exp":100000000}},
    // 狸貓：經驗倍率 ×1,000,000（原版掉落不動）
    "smokie": {"patch":{"exp":8000000}},
    // 狼：經驗倍率 ×1,000,000（原版掉落不動）
    "wolf": {"patch":{"exp":9000000}},
    // 長老樹精：經驗倍率 ×1,000,000（原版掉落不動）
    "elder_willow": {"patch":{"exp":10000000}},
    // 灰森靈：經驗倍率 ×1,000,000（原版掉落不動）
    "stem_worm": {"patch":{"exp":10000000}},
    // 惡魔波利：經驗倍率 ×1,000,000（原版掉落不動）
    "deviling": {"patch":{"exp":100000000}},
    // 刺尾蜻蜓：經驗倍率 ×1,000,000（原版掉落不動）
    "dragon_tail": {"patch":{"exp":10000000}},
    // 大腳熊：經驗倍率 ×1,000,000（原版掉落不動）
    "bigfoot": {"patch":{"exp":12000000}},
    // 流浪之狼：經驗倍率 ×1,000,000（原版掉落不動）
    "vagabond_wolf": {"patch":{"exp":100000000}},
    // 土人：經驗倍率 ×1,000,000（原版掉落不動）
    "dokebi": {"patch":{"exp":13000000}},
    // 九尾狐：經驗倍率 ×1,000,000（原版掉落不動）
    "nine_tail": {"patch":{"exp":14000000}},
    // 黑蛇：經驗倍率 ×1,000,000（原版掉落不動）
    "side_winder": {"patch":{"exp":14000000}},
    // 虎王：經驗倍率 ×1,000,000（原版掉落不動）
    "eddga": {"patch":{"exp":100000000}},
    // 群葉貓：經驗倍率 ×1,000,000（原版掉落不動）
    "leaf_cat": {"patch":{"exp":15000000}},
    // 紙妖：經驗倍率 ×1,000,000（原版掉落不動）
    "the_paper": {"patch":{"exp":15000000}},
    // 螳螂：經驗倍率 ×1,000,000（原版掉落不動）
    "mantis": {"patch":{"exp":15000000}},
    // 邪骸戰士：經驗倍率 ×1,000,000（原版掉落不動）
    "skeleton": {"patch":{"exp":15000000}},
    // 腐屍：經驗倍率 ×1,000,000（原版掉落不動）
    "zombie": {"patch":{"exp":15000000}},
    // 木乃伊：經驗倍率 ×1,000,000（原版掉落不動）
    "mummy": {"patch":{"exp":15000000}},
    // 寶箱怪：經驗倍率 ×1,000,000（原版掉落不動）
    "mimic": {"patch":{"exp":16000000}},
    // 釣魚河童：經驗倍率 ×1,000,000（原版掉落不動）
    "kapha": {"patch":{"exp":16000000}},
    // 邪骸士兵：經驗倍率 ×1,000,000（原版掉落不動）
    "skel_soldier": {"patch":{"exp":17000000}},
    // 邪惡木乃伊：經驗倍率 ×1,000,000（原版掉落不動）
    "ancient_mummy": {"patch":{"exp":17000000}},
    // 邪骸戰士長：經驗倍率 ×1,000,000（原版掉落不動）
    "skeleton_general": {"patch":{"exp":100000000}},
    // 舞獅：經驗倍率 ×1,000,000（原版掉落不動）
    "dancing_dragon": {"patch":{"exp":100000000}},
    // 妖道：經驗倍率 ×1,000,000（原版掉落不動）
    "bon_gun": {"patch":{"exp":18000000}},
    // 小青：經驗倍率 ×1,000,000（原版掉落不動）
    "chung_e": {"patch":{"exp":17000000}},
    // 殭屍：經驗倍率 ×1,000,000（原版掉落不動）
    "munak": {"patch":{"exp":18000000}},
    // 邪骸獸人：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_skeleton": {"patch":{"exp":19000000}},
    // 蛇女：經驗倍率 ×1,000,000（原版掉落不動）
    "isis": {"patch":{"exp":19000000}},
    // 狂暴月夜貓：經驗倍率 ×1,000,000（原版掉落不動）
    "cat_o_nine_tail": {"patch":{"exp":100000000}},
    // 猴桃木：經驗倍率 ×1,000,000（原版掉落不動）
    "live_peach_tree": {"patch":{"exp":100000000}},
    // 鬼女：經驗倍率 ×1,000,000（原版掉落不動）
    "sohee": {"patch":{"exp":19000000}},
    // 狂暴螳螂：經驗倍率 ×1,000,000（原版掉落不動）
    "killer_mantis": {"patch":{"exp":19000000}},
    // 妖君：經驗倍率 ×1,000,000（原版掉落不動）
    "hyegun": {"patch":{"exp":100000000}},
    // 邪骸浪人：經驗倍率 ×1,000,000（原版掉落不動）
    "wanderer": {"patch":{"exp":100000000}},
    // 鬼火：經驗倍率 ×1,000,000（原版掉落不動）
    "horong": {"patch":{"exp":16000000}},
    // 赤蒼蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "hunter_fly": {"patch":{"exp":16000000}},
    // 鐵蠍：經驗倍率 ×1,000,000（原版掉落不動）
    "iron_fist": {"patch":{"exp":19000000}},
    // 墨蛇：經驗倍率 ×1,000,000（原版掉落不動）
    "ink_serpent": {"patch":{"exp":60000000}},
    // 機木人：經驗倍率 ×1,000,000（原版掉落不動）
    "wooden_golem": {"patch":{"exp":100000000}},
    // 元宵童子：經驗倍率 ×1,000,000（原版掉落不動）
    "rice_cake_boy": {"patch":{"exp":100000000}},
    // 彈簧兔：經驗倍率 ×1,000,000（原版掉落不動）
    "spring_rabbit": {"patch":{"exp":100000000}},
    // 月夜貓：經驗倍率 ×1,000,000（原版掉落不動）
    "moonlight": {"patch":{"exp":100000000}},
    // 白素貞：經驗倍率 ×1,000,000（原版掉落不動）
    "bacsojin": {"patch":{"exp":100000000}},
    // 蛇王：經驗倍率 ×1,000,000（原版掉落不動）
    "dark_snake_lord": {"patch":{"exp":100000000}},
    // 獸人戰士：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_warrior": {"patch":{"exp":20000000}},
    // 小龍：經驗倍率 ×1,000,000（原版掉落不動）
    "petite": {"patch":{"exp":20000000}},
    // 獸人女戰士：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_lady": {"patch":{"exp":20000000}},
    // 小龍：經驗倍率 ×1,000,000（原版掉落不動）
    "petite_sky": {"patch":{"exp":21000000}},
    // 毒蜘蛛：經驗倍率 ×1,000,000（原版掉落不動）
    "argos": {"patch":{"exp":21000000}},
    // 龍蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "gef_dragon_fly": {"patch":{"exp":100000000}},
    // Argiope Egg Sac：經驗倍率 ×1,000,000（原版掉落不動）
    "argiope_egg": {"patch":{"exp":0}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold": {"patch":{"exp":22000000}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_2": {"patch":{"exp":22000000}},
    // 巨蜈蚣：經驗倍率 ×1,000,000（原版掉落不動）
    "gef_argiope": {"patch":{"exp":100000000}},
    // 大斧犬妖頭目：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_axe": {"patch":{"exp":100000000}},
    // 鐵鎚犬妖頭目：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_hammer": {"patch":{"exp":100000000}},
    // 狼牙棒犬妖頭目：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_mace": {"patch":{"exp":100000000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_1": {"patch":{"exp":24000000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_2": {"patch":{"exp":24000000}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_runner": {"patch":{"exp":0}},
    // 大斧犬妖：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_3": {"patch":{"exp":23000000}},
    // 獸人寶寶：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_baby": {"patch":{"exp":23000000}},
    // 巨蜈蚣：經驗倍率 ×1,000,000（原版掉落不動）
    "argiope": {"patch":{"exp":24000000}},
    // 巨蜈蚣：經驗倍率 ×1,000,000（原版掉落不動）
    "argiope_spawn": {"patch":{"exp":24000000}},
    // 犬妖戰旗：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_banner": {"patch":{"exp":0}},
    // 犬妖首領：經驗倍率 ×1,000,000（原版掉落不動）
    "kobold_leader": {"patch":{"exp":100000000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_3": {"patch":{"exp":25000000}},
    // 蒸汽哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_steam": {"patch":{"exp":25000000}},
    // 獸人弓箭手：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_archer": {"patch":{"exp":25000000}},
    // 獸人戰士長：經驗倍率 ×1,000,000（原版掉落不動）
    "high_orc": {"patch":{"exp":100000000}},
    // 蒸汽哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_steamrider": {"patch":{"exp":100000000}},
    // 薩滿圖騰：經驗倍率 ×1,000,000（原版掉落不動）
    "t3_totem": {"patch":{"exp":25000000}},
    // 薩滿施法者：經驗倍率 ×1,000,000（原版掉落不動）
    "t3_caster": {"patch":{"exp":25000000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_4": {"patch":{"exp":26000000}},
    // 哥布靈首領：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_leader": {"patch":{"exp":100000000}},
    // 刺刀哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_5": {"patch":{"exp":26000000}},
    // 哥布靈王：經驗倍率 ×1,000,000（原版掉落不動）
    "goblin_king_t": {"patch":{"exp":100000000}},
    // 蟻卵：經驗倍率 ×1,000,000（原版掉落不動）
    "ant_egg": {"patch":{"exp":6000000}},
    // 工蟻：經驗倍率 ×1,000,000（原版掉落不動）
    "andre": {"patch":{"exp":24000000}},
    // 俄塞里斯：經驗倍率 ×1,000,000（原版掉落不動）
    "osiris": {"patch":{"exp":100000000}},
    // 皮爾：經驗倍率 ×1,000,000（原版掉落不動）
    "piere": {"patch":{"exp":25000000}},
    // 迪尼羅：經驗倍率 ×1,000,000（原版掉落不動）
    "deniro": {"patch":{"exp":25000000}},
    // 維塔塔：經驗倍率 ×1,000,000（原版掉落不動）
    "vitata": {"patch":{"exp":26000000}},
    // 吉爾斯：經驗倍率 ×1,000,000（原版掉落不動）
    "giearth": {"patch":{"exp":27000000}},
    // 兵蟻：經驗倍率 ×1,000,000（原版掉落不動）
    "soldier_andre": {"patch":{"exp":29000000}},
    // 獸人英雄：經驗倍率 ×1,000,000（原版掉落不動）
    "orc_hero": {"patch":{"exp":100000000}},
    // 小巴風特：經驗倍率 ×1,000,000（原版掉落不動）
    "baphomet_jr": {"patch":{"exp":26000000}},
    // 蟻后：經驗倍率 ×1,000,000（原版掉落不動）
    "maya": {"patch":{"exp":100000000}},
    // 食屍鬼：經驗倍率 ×1,000,000（原版掉落不動）
    "ghoul": {"patch":{"exp":30000000}},
    // 巴風特：經驗倍率 ×1,000,000（原版掉落不動）
    "baphomet": {"patch":{"exp":100000000}},
    // 惡靈：經驗倍率 ×1,000,000（原版掉落不動）
    "wraith": {"patch":{"exp":30000000}},
    // 卡利茲堡：經驗倍率 ×1,000,000（原版掉落不動）
    "khalitzburg": {"patch":{"exp":34000000}},
    // 深淵騎士：經驗倍率 ×1,000,000（原版掉落不動）
    "abysmal_knight": {"patch":{"exp":100000000}},
    // 白幽靈：經驗倍率 ×1,000,000（原版掉落不動）
    "geffen_whisper": {"patch":{"exp":14000000}},
    // 黑暗之王：經驗倍率 ×1,000,000（原版掉落不動）
    "dark_lord": {"patch":{"exp":100000000}},
    // 赤蒼蠅：經驗倍率 ×1,000,000（原版掉落不動）
    "geffen_hunter_fly": {"patch":{"exp":16000000}},
    // 綠腐屍：經驗倍率 ×1,000,000（原版掉落不動）
    "geffen_ghoul": {"patch":{"exp":19000000}},
    // 夢魘：經驗倍率 ×1,000,000（原版掉落不動）
    "nightmare": {"patch":{"exp":18000000}},
    // 夢魘領主：經驗倍率 ×1,000,000（原版掉落不動）
    "nightmare_lord": {"patch":{"exp":100000000}},
    // 傀儡娃娃：經驗倍率 ×1,000,000（原版掉落不動）
    "marionette": {"patch":{"exp":16000000}},
    // 雄壯小惡魔：經驗倍率 ×1,000,000（原版掉落不動）
    "mighty_deviruchi": {"patch":{"exp":100000000}},
    // 朽魔：經驗倍率 ×1,000,000（原版掉落不動）
    "punk": {"patch":{"exp":16000000}},
    // 小惡魔：經驗倍率 ×1,000,000（原版掉落不動）
    "deviruchi": {"patch":{"exp":16000000}},
    // 死靈：經驗倍率 ×1,000,000（原版掉落不動）
    "doppelganger": {"patch":{"exp":100000000}},
    // 飛行魔書：經驗倍率 ×1,000,000（原版掉落不動）
    "rideword": {"patch":{"exp":17000000}},
    // 古鐘魔：經驗倍率 ×1,000,000（原版掉落不動）
    "clock": {"patch":{"exp":20000000}},
    // 憤怒古鐘魔：經驗倍率 ×1,000,000（原版掉落不動）
    "angry_clock": {"patch":{"exp":100000000}},
    // 鐘怪：經驗倍率 ×1,000,000（原版掉落不動）
    "alarm": {"patch":{"exp":19000000}},
    // 鐘塔守護者：經驗倍率 ×1,000,000（原版掉落不動）
    "c_tower_manager": {"patch":{"exp":100000000}},
    // 闇●盜賊：經驗倍率 ×1,000,000（原版掉落不動）
    "whikebain": {"patch":{"exp":17000000}},
    // 邪靈魔導士：經驗倍率 ×1,000,000（原版掉落不動）
    "elder": {"patch":{"exp":19000000}},
    // 闇●劍士：經驗倍率 ×1,000,000（原版掉落不動）
    "ygnizem": {"patch":{"exp":21000000}},
    // 時間支配者：經驗倍率 ×1,000,000（原版掉落不動）
    "timeholder": {"patch":{"exp":100000000}},
    // 闇●弓箭手：經驗倍率 ×1,000,000（原版掉落不動）
    "kavac": {"patch":{"exp":19000000}},
    // 闇●服事：經驗倍率 ×1,000,000（原版掉落不動）
    "erend": {"patch":{"exp":20000000}},
    // 闇●商人：經驗倍率 ×1,000,000（原版掉落不動）
    "armaia": {"patch":{"exp":20000000}},
    // 闇●巫師：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_wizard": {"patch":{"exp":100000000}},
    // 闇●刺客：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_assassin": {"patch":{"exp":100000000}},
    // 闇●鐵匠：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_blacksmith": {"patch":{"exp":100000000}},
    // 闇●魔法師：經驗倍率 ×1,000,000（原版掉落不動）
    "rawrel": {"patch":{"exp":21000000}},
    // 闇●祭司：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_priest": {"patch":{"exp":100000000}},
    // 闇●騎士：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_knight": {"patch":{"exp":100000000}},
    // 甜餅人：經驗倍率 ×1,000,000（原版掉落不動）
    "cookie_xmas": {"patch":{"exp":17000000}},
    // 冰波利：經驗倍率 ×1,000,000（原版掉落不動）
    "marin": {"patch":{"exp":17000000}},
    // 闇●獵人：經驗倍率 ×1,000,000（原版掉落不動）
    "lab_hunter": {"patch":{"exp":100000000}},
    // 卡崙寶寶：經驗倍率 ×1,000,000（原版掉落不動）
    "garm_baby": {"patch":{"exp":19000000}},
    // 綠餅人：經驗倍率 ×1,000,000（原版掉落不動）
    "cookie": {"patch":{"exp":20000000}},
    // 聖誕南瓜先生：經驗倍率 ×1,000,000（原版掉落不動）
    "xmas_jakk": {"patch":{"exp":100000000}},
    // 冰巨人：經驗倍率 ×1,000,000（原版掉落不動）
    "ice_titan": {"patch":{"exp":100000000}},
    // 玩具士兵：經驗倍率 ×1,000,000（原版掉落不動）
    "cruiser": {"patch":{"exp":20000000}},
    // 雪獸：經驗倍率 ×1,000,000（原版掉落不動）
    "snowier": {"patch":{"exp":100000000}},
    // 安東尼奧：經驗倍率 ×1,000,000（原版掉落不動）
    "antonio": {"patch":{"exp":100000000}},
    // 邪惡禮盒：經驗倍率 ×1,000,000（原版掉落不動）
    "mystcase": {"patch":{"exp":21000000}},
    // 聖誕哥布靈：經驗倍率 ×1,000,000（原版掉落不動）
    "xmas_goblin": {"patch":{"exp":100000000}},
    // 聖誕獸人：經驗倍率 ×1,000,000（原版掉落不動）
    "xmas_orc": {"patch":{"exp":100000000}},
    // 卡崙：經驗倍率 ×1,000,000（原版掉落不動）
    "garm": {"patch":{"exp":100000000}},
  },
  hooks: {
    ready: function () { return startGrantPoll(); },
    town: function () { return startGrantPoll(); },
    battle: function () { var stop = startGrantPoll(); return function () { stop(); grantPoll(); }; },
  },
};

// Register reviewed, same-site MODs here. See docs/extensions.md.
import { p2p } from "./p2p/index.js";
import { myLoot } from "./my-loot.js";


const mods = [p2p, myLoot];
const query = new URLSearchParams(globalThis.location?.search);
const disabled = new Set(query.getAll("nomod"));
if (query.has("nop2p")) disabled.add("p2p");
export const localExtensions = mods.filter(mod => !disabled.has(mod.id));

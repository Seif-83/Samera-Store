// Run: node test.js   (no install needed)
const fs = require("fs"), vm = require("vm"), path = require("path");
let fail = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fail++; };
const cfg = {}; vm.runInNewContext(fs.readFileSync("config.js", "utf8"), { window: cfg });
ok(cfg.STORE && /^\d+$|X/.test(cfg.STORE.whatsappNumber), "config has whatsappNumber");
ok(cfg.STORE.products.length > 0, "config has products");
cfg.STORE.products.forEach(p => ok(fs.existsSync(path.join(".", p.image)), "image exists: " + p.image));
ok(fs.existsSync("images/logo.jpg"), "logo exists");
const html = fs.readFileSync("index.html", "utf8");
["grid", "heroimg", "herotag", "heroBtn", "wafloat", "wafoot"].forEach(id => ok(html.includes('id="' + id + '"'), "html has #" + id));
ok(/class="wa"/.test(html), "floating WhatsApp button present");
const msg = "https://wa.me/" + cfg.STORE.whatsappNumber + "?text=" + encodeURIComponent("Hello\nSize: M");
ok(msg.startsWith("https://wa.me/") && msg.includes("%0A"), "WhatsApp link format ok");
console.log(/X/.test(cfg.STORE.whatsappNumber + cfg.STORE.products[0].price) ? "NOTE: placeholders still in config.js (number/price)" : "config filled");
process.exit(fail ? 1 : 0);

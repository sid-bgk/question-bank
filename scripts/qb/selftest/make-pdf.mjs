// Writes a small multi-page text PDF for testing qb extract/split.
import fs from "node:fs";
const pages = [
  ["Network Basics", "Course material"],
  ["Contents", "Module 1: Exploring the Network ........ 3", "Module 2: Network Protocols and Communication ........ 5", "Module 3: Programming Sockets in C ........ 7"],
  ["Module 1: Exploring the Network", "1.1 Networks Today", "A network is a group of interconnected devices that share resources.", "A LAN spans a small geographic area such as a home, school, or office building.", "A WAN interconnects LANs over wide geographical areas."],
  ["Module 1 Exploring the Network", "1.2 Network Components", "End devices are the source or destination of a message transmitted over the network.", "Intermediary devices such as switches and routers connect end devices."],
  ["Module 2: Network Protocols and Communication", "2.1 Rules", "A protocol is a set of rules that governs communication between devices.", "The TCP/IP model has four layers: application, transport, internet, and network access."],
  ["Module 2 Network Protocols", "2.2 Encapsulation", "Encapsulation is the process of adding control information as data passes down the layers."],
  ["Module 3: Programming Sockets in C", "3.1 Loops", "The following program prints the sum of the first five natural numbers.", "int sum = 0; for (int i = 1; i <= 5; i++) sum += i; printf(\"%d\", sum);", "A for loop repeats its body while the condition remains true."],
  ["Module 3 Programming Sockets", "3.2 Summary", "Check your understanding", "1. What does a protocol define?"],
];
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
const objs = [];
const add = (s) => (objs.push(s), objs.length);
const font = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
const pageIds = [];
const pagesId = 2 + pages.length * 2 + 1;
for (const lines of pages) {
  const stream = "BT /F1 11 Tf 50 780 Td 14 TL " + lines.map((l) => `(${esc(l)}) Tj T*`).join(" ") + " ET";
  const c = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  pageIds.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Contents ${c} 0 R /Resources << /Font << /F1 ${font} 0 R >> >> >>`));
}
const pg = add(`<< /Type /Pages /Kids [${pageIds.map((i) => i + " 0 R").join(" ")}] /Count ${pageIds.length} >>`);
if (pg !== pagesId) objs.forEach((o, i) => (objs[i] = o.replace(new RegExp(`/Parent ${pagesId} 0 R`, "g"), `/Parent ${pg} 0 R`)));
const cat = add(`<< /Type /Catalog /Pages ${pg} 0 R >>`);
let out = "%PDF-1.4\n";
const offs = [];
objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
const xref = out.length;
out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
out += `trailer\n<< /Size ${objs.length + 1} /Root ${cat} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
fs.writeFileSync(process.argv[2], out, "latin1");

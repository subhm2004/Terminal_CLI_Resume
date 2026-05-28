const CFonts = require("cfonts");
const {
  HACK,
  sleep,
  hackType,
  progressBar,
  matrixDrizzle,
  phaseBeat,
  printCenteredBannerAnimated,
  printHudBoxAnimated,
  printBorderPanelAnimated,
  scanTagline,
  printCenteredLine,
  getCenterPad
} = require("./theme");

const TAGLINES = [
  "Full-Stack AI Developer",
  "LeetCode Knight · 2012 Rating",
  "Open to SDE roles & collaborations"
];

const BOOT_LOGS = [
  { prefix: "[NET] ", text: "Tunneling secure shell to resume-node..." },
  { prefix: "[AUTH] ", text: "Bypassing firewall... handshake OK" },
  { prefix: "[DECRYPT] ", text: "AES-256 profile vault unlocked" },
  { prefix: "[LOAD] ", text: "Mounting /data/resume.json" }
];

const HUD_ROWS = [
  ["IDENTITY", "SHUBHAM MALIK"],
  ["ROLE", "Full-Stack AI Developer"],
  ["NODE", "resume-node@local"],
  ["LOCATION", "Sonipat, IN"],
  ["EDU", "B.Tech CSE · Class of 2026"],
  ["STATUS", "ONLINE"]
];

function renderBanner() {
  return CFonts.render("Shubham|Malik", {
    font: "block",
    align: "left",
    colors: ["#00ff41", "#00cc33", "#006622"],
    background: "transparent",
    letterSpacing: 1,
    lineHeight: 1,
    space: true,
    maxLength: "0",
    env: "node"
  }).string;
}

async function runBootSequence() {
  console.log();
  await hackType("root@resume-node:~$ ", "sudo ./unlock_resume.sh --force", 14);
  await sleep(350);
  console.log();

  for (const log of BOOT_LOGS) {
    await hackType(log.prefix, log.text, 12);
    await sleep(180);
  }

  await sleep(250);
  await progressBar("SCAN");
  await sleep(300);
  await progressBar("DECRYPT");
  await sleep(350);
  await matrixDrizzle(3, 56, 150);
  console.log();
}

async function injectShell() {
  const steps = [
    { label: "INIT", text: "spawning interactive shell" },
    { label: "MOUNT", text: "/data/resume.json" },
    { label: "READY", text: "awaiting user input" }
  ];

  console.log();
  printCenteredLine(HACK.dim("[SYS] injecting resume shell..."));
  await sleep(400);
  console.log();

  for (const step of steps) {
    const prefix = HACK.dim(`${step.label.padEnd(6)} `);
    const pad = getCenterPad(`${step.label} ${step.text} ✓`);

    process.stdout.write(" ".repeat(pad) + prefix);
    for (const char of step.text) {
      process.stdout.write(HACK.green(char));
      await sleep(14);
    }
    await sleep(200);
    console.log(HACK.bright(" ✓"));
    await sleep(280);
  }
}

async function welcome() {
  await runBootSequence();

  await phaseBeat("[RENDER] decompressing identity signature...", 500);
  await printCenteredBannerAnimated(renderBanner(), 60);

  await phaseBeat("[SYNC] mounting session profile...", 550);
  await printHudBoxAnimated("SESSION :: resume-cli", HUD_ROWS);

  await phaseBeat("[SCAN] profiling candidate roles...", 400);
  await scanTagline(TAGLINES, 0);

  await sleep(400);
  await injectShell();

  await sleep(450);
  await printBorderPanelAnimated(
    [
      { text: "ACCESS GRANTED", color: HACK.bright },
      { text: "developer session · active", color: HACK.green },
      { text: "clearance L5 · 9 modules unlocked", color: HACK.dim }
    ],
    { width: 48, borderColor: HACK.bright }
  );

  await sleep(600);
}

module.exports = welcome;

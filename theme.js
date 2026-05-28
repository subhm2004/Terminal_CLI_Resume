const chalk = require("chalk");

const HACK = {
  green: chalk.hex("#00ff41"),
  bright: chalk.hex("#39ff14").bold,
  dim: chalk.hex("#00aa2a"),
  cyan: chalk.hex("#00ffff"),
  red: chalk.hex("#ff3333").bold,
  warn: chalk.hex("#ffcc00"),
  muted: chalk.gray,
  bannerColors: ["#00ff41", "#00cc33", "#006622"]
};

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const GLITCH_CHARS = "!@#$%^&*?/\\|{}[]<>~";

async function glitchText(text, frames = 6) {
  for (let i = 0; i < frames; i += 1) {
    const glitched = text
      .split("")
      .map(char => {
        if (char === " " || Math.random() > 0.35) return char;
        return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
      })
      .join("");
    process.stdout.write(`\r  ${HACK.green(glitched.padEnd(text.length + 4))}`);
    await sleep(45);
  }
  process.stdout.write(`\r  ${HACK.bright(text)}\n`);
}

async function hackType(prefix, text, charDelay = 14) {
  process.stdout.write(HACK.dim(`  ${prefix}`));
  for (const char of text) {
    process.stdout.write(HACK.green(char));
    await sleep(charDelay);
  }
  process.stdout.write("\n");
}

async function progressBar(label, barWidth = 22) {
  const tag = HACK.dim(`[${label}]`.padEnd(10));

  printCenteredLine(tag);
  await sleep(60);

  for (let i = 0; i <= barWidth; i += 1) {
    const pct = Math.round((i / barWidth) * 100);
    const filled = "=".repeat(i);
    const empty = "-".repeat(barWidth - i);
    const bar = `${HACK.dim("[")}${HACK.green(`${filled}${empty}`)}${HACK.dim("]")}`;

    const status =
      pct >= 100
        ? `  ${HACK.cyan("[100%]")}${HACK.green.bold("[OK]")}`
        : `  ${HACK.cyan(`[${pct}%]`)}`;

    writeCenteredLine(`${bar}${status}`);
    await sleep(38);
  }

  console.log();
}

async function matrixDrizzle(lines = 4, width = 56, rowDelay = 130) {
  const chars = "01アイウエオカキクケコ";
  for (let row = 0; row < lines; row += 1) {
    let line = "";
    for (let col = 0; col < width; col += 1) {
      line += chars[Math.floor(Math.random() * chars.length)];
    }
    printCenteredLine(HACK.dim(line));
    await sleep(rowDelay);
  }
}

async function phaseBeat(message, pauseMs = 450) {
  console.log();
  printCenteredLine(HACK.dim(message));
  await sleep(pauseMs);
}

async function printCenteredBannerAnimated(asciiText, lineDelay = 55) {
  console.log();
  for (const line of asciiText.split("\n")) {
    printCenteredLine(line);
    await sleep(line.trim() ? lineDelay : 18);
  }
  console.log();
}

async function printHudBoxAnimated(title, rows, options = {}) {
  const innerWidth = options.width || 50;
  const hudLines = [
    HACK.dim(`╭${"─".repeat(innerWidth + 2)}╮`),
    HACK.dim("│ ") + HACK.bright(padVisible(title, innerWidth)) + HACK.dim(" │"),
    HACK.dim(`├${"─".repeat(innerWidth + 2)}┤`),
    ...rows.map(([label, value]) => {
      const content = `${HACK.cyan(`${label.padEnd(12)}`)} ${HACK.green(value)}`;
      return HACK.dim("│ ") + padVisible(content, innerWidth) + HACK.dim(" │");
    }),
    HACK.dim(`╰${"─".repeat(innerWidth + 2)}╯`)
  ];

  console.log();
  for (const line of hudLines) {
    printCenteredLine(line);
    await sleep(95);
  }
  console.log();
}

async function printBorderPanelAnimated(rows, options = {}) {
  const w = options.width || 48;
  const borderColor = options.borderColor || HACK.bright;
  const panelLines = [
    borderColor(`╔${"═".repeat(w)}╗`),
    ...rows.map(row => {
      const centered = centerPlain(row.text, w);
      return borderColor("║") + row.color(centered) + borderColor("║");
    }),
    borderColor(`╚${"═".repeat(w)}╝`)
  ];

  console.log();
  for (const line of panelLines) {
    printCenteredLine(line);
    await sleep(140);
  }
  console.log();
}

function separator() {
  return HACK.dim(`  ${"═".repeat(54)}`);
}

function stripAnsi(text) {
  return text.replace(/\u001b\[[0-9;?]*[a-zA-Z]/g, "");
}

function getCenterPad(line) {
  const cols = process.stdout.columns || 100;
  const visibleLen = stripAnsi(line).length;
  return Math.max(0, Math.floor((cols - visibleLen) / 2));
}

function printCenteredLine(line) {
  console.log(" ".repeat(getCenterPad(line)) + line);
}

function writeCenteredLine(line) {
  const pad = getCenterPad(line);
  process.stdout.write(`\x1b[2K\r${" ".repeat(pad)}${line}`);
}

function printCenteredBanner(asciiText) {
  asciiText.split("\n").forEach(line => printCenteredLine(line));
}

function padVisible(text, width) {
  const len = stripAnsi(text).length;
  if (len >= width) return text.slice(0, width);
  return text + " ".repeat(width - len);
}

function printBorderPanel(rows, options = {}) {
  const w = options.width || 48;
  const borderColor = options.borderColor || HACK.bright;
  const top = `╔${"═".repeat(w)}╗`;
  const bottom = `╚${"═".repeat(w)}╝`;

  console.log();
  printCenteredLine(borderColor(top));

  rows.forEach(row => {
    const centered = centerPlain(row.text, w);
    const body = row.color(centered);
    printCenteredLine(borderColor("║") + body + borderColor("║"));
  });

  printCenteredLine(borderColor(bottom));
  console.log();
}

function printHudBox(title, rows, options = {}) {
  const innerWidth = options.width || 50;
  const top = `╭${"─".repeat(innerWidth + 2)}╮`;
  const mid = `├${"─".repeat(innerWidth + 2)}┤`;
  const bottom = `╰${"─".repeat(innerWidth + 2)}╯`;

  console.log();
  printCenteredLine(HACK.dim(top));
  printCenteredLine(
    HACK.dim("│ ") + HACK.bright(padVisible(title, innerWidth)) + HACK.dim(" │")
  );
  printCenteredLine(HACK.dim(mid));

  rows.forEach(([label, value]) => {
    const labelPart = HACK.cyan(`${label.padEnd(12)}`);
    const valuePart = HACK.green(value);
    const content = `${labelPart} ${valuePart}`;
    printCenteredLine(HACK.dim("│ ") + padVisible(content, innerWidth) + HACK.dim(" │"));
  });

  printCenteredLine(HACK.dim(bottom));
  console.log();
}

function centerPlain(text, width) {
  const pad = Math.max(0, width - text.length);
  const left = Math.floor(pad / 2);
  return " ".repeat(left) + text + " ".repeat(pad - left);
}

function printAccessGrantedPanel() {
  printBorderPanel(
    [
      { text: "ACCESS GRANTED", color: HACK.bright },
      { text: "developer session · active", color: HACK.green },
      { text: "clearance L5 · 9 modules unlocked", color: HACK.dim }
    ],
    { width: 48, borderColor: HACK.bright }
  );
}

function printShutdownHeader() {
  printBorderPanel(
    [
      { text: "SHUTDOWN SEQUENCE", color: HACK.red },
      { text: "secure logout initiated", color: HACK.warn },
      { text: "resume-cli · session teardown", color: HACK.dim }
    ],
    { width: 50, borderColor: HACK.red }
  );
}

function printTerminatedPanel(farewell) {
  printBorderPanel(
    [
      { text: "CONNECTION TERMINATED", color: HACK.red },
      { text: "session closed · trace erased", color: HACK.green },
      { text: farewell, color: HACK.cyan },
      { text: "stay secure // shubham-malik", color: HACK.dim }
    ],
    { width: 50, borderColor: HACK.red }
  );
}

async function shutdownStep(prefix, task) {
  const barWidth = 22;

  printCenteredLine(`${HACK.dim(prefix)} ${HACK.bright(task)}`);
  await sleep(80);

  for (let i = 0; i <= barWidth; i += 1) {
    const pct = Math.round((i / barWidth) * 100);
    const filled = "=".repeat(i);
    const empty = "-".repeat(barWidth - i);
    const bar = `${HACK.dim("[")}${HACK.green(`${filled}${empty}`)}${HACK.dim("]")}`;

    const status =
      pct >= 100
        ? `  ${HACK.cyan("[100%]")}${HACK.green.bold("[OK]")}`
        : `  ${HACK.cyan(`[${pct}%]`)}`;

    writeCenteredLine(`${bar}${status}`);
    await sleep(28);
  }

  console.log();
}

async function scanTagline(taglines, finalIndex = 0) {
  console.log();

  for (let i = 0; i < taglines.length; i += 1) {
    const active = taglines[i];
    const dots = ".".repeat((i % 3) + 1).padEnd(3, " ");

    for (let tick = 0; tick < 3; tick += 1) {
      const line = `${HACK.dim("◌")} ${HACK.green(active)}${HACK.dim(dots)}`;
      writeCenteredLine(line);
      await sleep(110);
    }

    if (i < taglines.length - 1) {
      const doneLine = `${HACK.dim("○")} ${HACK.dim(active)}`;
      writeCenteredLine(doneLine);
      process.stdout.write("\n");
      await sleep(160);
    }
  }

  const locked = taglines[finalIndex];
  const finalLine = `${HACK.bright("◉")} ${HACK.bright(locked)} ${HACK.cyan("← LOCKED")}`;
  writeCenteredLine(finalLine);
  process.stdout.write("\n");
  await sleep(300);
}

module.exports = {
  HACK,
  sleep,
  glitchText,
  hackType,
  progressBar,
  matrixDrizzle,
  phaseBeat,
  printCenteredBannerAnimated,
  printHudBoxAnimated,
  printBorderPanelAnimated,
  separator,
  getCenterPad,
  printCenteredLine,
  writeCenteredLine,
  printCenteredBanner,
  printHudBox,
  printAccessGrantedPanel,
  printShutdownHeader,
  printTerminatedPanel,
  shutdownStep,
  scanTagline
};

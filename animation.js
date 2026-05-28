const {
  HACK,
  sleep,
  matrixDrizzle,
  printShutdownHeader,
  printTerminatedPanel,
  shutdownStep,
  printCenteredLine,
  writeCenteredLine,
  getCenterPad
} = require("./theme");

const GLITCH_CHARS = "!@#$%^&*?/\\|<>";

async function glitchFlash(message, frames = 8, prefix = "> ") {
  const full = `${prefix}${message}`;

  for (let i = 0; i < frames; i += 1) {
    const glitched = full
      .split("")
      .map(c =>
        c === " " || Math.random() > 0.4
          ? c
          : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
      )
      .join("");
    writeCenteredLine(HACK.green(glitched));
    await sleep(50);
  }

  writeCenteredLine(HACK.red.bold(full));
  process.stdout.write("\n");
}

async function hackTypeLine(message) {
  const plain = `[PROMPT] ${message}`;
  const pad = getCenterPad(plain);

  process.stdout.write(" ".repeat(pad) + HACK.dim("[PROMPT] "));
  for (const char of message) {
    process.stdout.write(HACK.green(char));
    await sleep(18);
  }
  process.stdout.write(HACK.bright("_"));
  await sleep(400);
  process.stdout.write("\r\x1b[K");
  printCenteredLine(HACK.bright(`> ${message}`));
}

async function typeFarewell(message) {
  console.log();
  printCenteredLine(HACK.dim("[LOG] final transmission:"));
  console.log();

  const wrapped = `« ${message} »`;
  const pad = getCenterPad(wrapped);

  process.stdout.write(" ".repeat(pad) + HACK.cyan("« "));
  for (const char of message) {
    process.stdout.write(HACK.bright(char));
    await sleep(22);
  }
  console.log(HACK.cyan(" »\n"));
}

function animation(displayMessage, options = {}) {
  const { mode = "intro" } = options;

  if (mode === "exit") {
    return playExitSequence(displayMessage);
  }

  return playIntroSequence(displayMessage);
}

async function playIntroSequence(message) {
  console.log();
  await sleep(350);
  await hackTypeLine(message);
  await sleep(250);
  printCenteredLine(HACK.dim("// navigate with ↑ ↓ · [ENTER] to select"));
  await sleep(400);
  console.log();
}

async function playExitSequence(message) {
  printShutdownHeader();

  const tasks = [
    { prefix: "[SYS]", task: "Flushing session cache" },
    { prefix: "[NET]", task: "Closing encrypted tunnel" },
    { prefix: "[SEC]", task: "Wiping temporary keys" },
    { prefix: "[LOG]", task: "Archiving session logs" },
    { prefix: "[MEM]", task: "Unmounting resume modules" }
  ];

  for (const { prefix, task } of tasks) {
    await shutdownStep(prefix, task);
  }

  await typeFarewell(message);

  console.log();
  printCenteredLine(HACK.dim("[TRACE] purging connection fingerprint..."));
  console.log();
  await matrixDrizzle(4, 56, 130);

  await glitchFlash("SIGNAL LOST", 12, "!! ");
  await sleep(200);
  await glitchFlash("CONNECTION TERMINATED", 14, ">> ");

  printTerminatedPanel(message);
}

module.exports = animation;

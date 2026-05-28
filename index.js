#!/usr/bin/env node
const inquirer = require("inquirer");
const chalk = require("chalk");
const terminalLink = require("terminal-link");
const resume = require("./data/resume.json");
const welcome = require("./welcome");
const animation = require("./animation");
const { HACK, separator } = require("./theme");

const WelcomeMessage = "root shell ready — use ↑ ↓ to dump resume modules";

function buildClickableLink(text, url) {
  return terminalLink(text, url, {
    fallback: linkText => linkText
  });
}

function getContactTarget(key, value) {
  if (key === "Email") return `mailto:${value}`;
  if (key === "WhatsApp") return `https://wa.me/${value.replace(/\D/g, "")}`;
  return value;
}

function printSectionHeader(field) {
  console.log("\n" + separator());
  console.log(HACK.bright(`  [>] DUMP :: ${field.toUpperCase()}`));
  console.log(separator() + "\n");
}

function printExperienceHeader(line) {
  const match = line.match(/^(.+?)\s·\s(.+?)\s@\s(.+)$/);

  if (!match) {
    console.log(HACK.green(line));
    return;
  }

  const [, dates, role, company] = match;
  console.log(
    HACK.green(dates) +
      HACK.dim(" · ") +
      HACK.green(role) +
      HACK.dim(" @ ") +
      HACK.green(company)
  );
}

function printSectionContent(field, lines) {
  lines.forEach(line => {
    if (line === "") {
      console.log();
      return;
    }

    const isProjectTitle =
      field === "Projects" &&
      !line.startsWith(" ") &&
      !line.includes("→");

    if (isProjectTitle) {
      console.log(HACK.bright(`  [${line}]`));
      return;
    }

    if (line.startsWith("  →")) {
      console.log(HACK.cyan(line));
      return;
    }

    if (field === "Projects" && line.startsWith("  ") && !line.trimStart().startsWith("Stack")) {
      console.log(HACK.cyan(line));
      return;
    }

    if (
      field === "About Me" ||
      field === "Education" ||
      field === "Achievements" ||
      field === "Certifications" ||
      field === "Personal Interest"
    ) {
      console.log(HACK.cyan(line));
      return;
    }

    if (field === "Professional Experience" && !line.startsWith("  ")) {
      printExperienceHeader(line);
      return;
    }

    if (field === "Tech Skills") {
      const colonIndex = line.indexOf(":");
      if (colonIndex !== -1) {
        console.log(
          HACK.bright(`  ${line.slice(0, colonIndex + 1)}`) +
            HACK.cyan(line.slice(colonIndex + 1))
        );
        return;
      }
      console.log(HACK.green(`  ${line}`));
      return;
    }

    console.log(HACK.green(line));
  });
}

async function main() {
  await welcome();
  await animation(WelcomeMessage, { mode: "intro" });
  resumeHandler();
}

function resumeHandler() {
  inquirer
    .prompt({
      type: "list",
      message: HACK.green("[SYS] Select module to decrypt:"),
      name: "resumeField",
      choices: [...Object.keys(resume), "Exit"]
    })
    .then(({ resumeField }) => {
      if (resumeField !== "Exit") {
        printSectionHeader(resumeField);
      }

      switch (resumeField) {
        case "Exit":
          animation("See you soon, developer.", { mode: "exit" });
          return;
        case "Contact Me":
          Object.keys(resume["Contact Me"]).forEach(key => {
            const contactValue = resume["Contact Me"][key];
            const target = getContactTarget(key, contactValue);
            console.log(
              HACK.green(`  ${key}: `) +
                HACK.cyan(buildClickableLink(contactValue, target))
            );
          });
          break;
        default:
          printSectionContent(resumeField, resume[`${resumeField}`]);
      }

      if (resumeField !== "Exit") {
        console.log("\n" + separator() + "\n");
      }

      inquirer
        .prompt({
          type: "list",
          message: HACK.dim("[SYS] Continue session?"),
          name: "returnOption",
          choices: ["Back", "Exit"]
        })
        .then(({ returnOption }) => {
          if (returnOption === "Exit") {
            animation("See you soon, developer.", { mode: "exit" });
            return;
          }
          resumeHandler();
        });
    });
}

main().catch(err => {
  console.error(chalk.red("[FATAL]"), err.message);
  throw err;
});

#!/usr/bin/env node

import prompts from "prompts";
import os from "os";
import chalk from "chalk";
import { CONSTANT } from "./core/constant.js";
import type { Response } from "./core/constant.js";
import { windows } from "./platforms/windows.js";
import { mac } from "./platforms/darwin.js";
import { linux } from "./platforms/linux.js";


async function main(): Promise<void> {
  const question: any = {
    type: "select",
    name: "action",
    message: "Choose an action",
    choices: [
      { title: chalk.red("Poweroff"), value: CONSTANT.poweroff },
      { title: chalk.green("Reboot"), value: CONSTANT.reboot },
      { title: chalk.blue("Logout"), value: CONSTANT.logout },
      { title: chalk.yellow("Sleep"), value: CONSTANT.sleep },
      { title: chalk.redBright("Exit"), value: CONSTANT.exit },
    ],
  };

  const response: Response = await prompts(question) as Response;

  switch (os.platform()) {
    case "darwin":
      mac(response);
      break;
    case "linux":
      linux(response);
      break;
    case "win32":
      windows(response);
      break;
    default:
      console.log(chalk.red("Unsupported OS: " + os.platform()));
  }
}



main();

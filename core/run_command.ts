import { exec } from "child_process";
import chalk from "chalk";

export function runCmd(cmd: string): void {
  exec(cmd, (err, stdout, stderr) => {
    if (err) {
      console.error(chalk.red("Error: " + err.message));
      return;
    }
    if (stderr) {
      console.error(chalk.yellow("stderr: " + stderr));
    }
    if (stdout) {
      console.log(chalk.green("stdout: " + stdout));
    }
  });
}

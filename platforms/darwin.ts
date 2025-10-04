import type { Response } from "../core/constant.js";
import { CONSTANT } from "../core/constant.js";
import { runCmd } from "../core/run_command.js";

export function mac(response: Response): void {
  switch (response.action) {
    case CONSTANT.poweroff:
      runCmd("sudo shutdown -h now");
      break;
    case CONSTANT.reboot:
      runCmd("sudo shutdown -r now");
      break;
    case CONSTANT.logout:
      runCmd("osascript -e 'tell application \"System Events\" to log out'");
      break;
    case CONSTANT.sleep:
      runCmd("pmset sleepnow");
      break;
    case CONSTANT.exit:
      console.log("👋 Goodbye!");
      process.exit(0);
  }
}

import type { Response } from "../core/constant";
import { CONSTANT } from "../core/constant";
import { runCmd } from "../core/run_command";

export function linux(response: Response): void {
  switch (response.action) {
    case CONSTANT.poweroff:
      runCmd("systemctl poweroff");
      break;
    case CONSTANT.reboot:
      runCmd("systemctl reboot");
      break;
    case CONSTANT.logout:
      runCmd("gnome-session-quit --logout --no-prompt || pkill -KILL -u $USER");
      break;
    case CONSTANT.sleep:
      runCmd("systemctl suspend");
      break;
    case CONSTANT.exit:
      console.log("👋 Goodbye!");
      process.exit(0);
  }
}

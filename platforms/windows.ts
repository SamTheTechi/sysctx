import type { Response } from "../core/constant.js";
import { CONSTANT } from "../core/constant.js";
import { runCmd } from "../core/run_command.js";

export function windows(response: Response): void {
  switch (response.action) {
    case CONSTANT.poweroff:
      runCmd("shutdown /s /t 0");
      break;
    case CONSTANT.reboot:
      runCmd("shutdown /r /t 0");
      break;
    case CONSTANT.logout:
      runCmd("shutdown /l");
      break;
    case CONSTANT.sleep:
      runCmd("rundll32.exe powrprof.dll,SetSuspendState 0,1,0");
      break;
    case CONSTANT.exit:
      console.log("👋 Goodbye!");
      process.exit(0);
  }
}

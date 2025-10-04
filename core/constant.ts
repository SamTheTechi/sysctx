export enum CONSTANT {
  poweroff = "1",
  reboot = "2",
  logout = "3",
  sleep = "4",
  exit = "0",
}

export interface Response {
  action: CONSTANT;
}

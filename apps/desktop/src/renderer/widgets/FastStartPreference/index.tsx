import { FastStartSwitch } from "@/features/settings";

/** Settings that change what the sidebar’s Start now button does. */
export function FastStartPreference() {
  return (
    <>
      <FastStartSwitch option={"routeToSessions"} />
      <FastStartSwitch option={"fullscreen"} />
    </>
  );
}

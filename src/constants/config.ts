let demo = false

export const isDemoMode = () => demo
export const setDemoMode = (on: boolean) => {
  demo = on
}

export const secondsPerMinute = () => (demo ? 1 : 60)

export const LEAVE_GRACE_SECONDS = 10
/* Session flag for the first-visit intro, shared by the root layout's inline script and IntroLoader. */
export const INTRO_STORAGE_KEY = "forvex-intro-seen";

/* Runs in <head> before first paint: "skip" on return visits in this session, otherwise "playing". */
export const introBootScript = `try{document.documentElement.dataset.intro=sessionStorage.getItem("${INTRO_STORAGE_KEY}")?"skip":"playing"}catch(e){document.documentElement.dataset.intro="playing"}`;

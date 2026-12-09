// Loader for the vendored Swarm Rebuild engine (public/swarm/swarm.js): a swarm of multiplayer
// cursors that blanks the page and rebuilds it live. The script is ~150 KB, so it is fetched only
// when the swarm first starts. Running it starts the swarm and exposes window.__swarmRebuild.

declare global {
  interface Window {
    __swarmRebuild?: {
      start: () => void;
      stop: (reveal: boolean) => void;
      toggle: () => void;
      readonly app: unknown;
    };
  }
}

const SRC = "/swarm/swarm.js";

// The swarm can't redraw masked / offset-path / negative-z decor (BorderBeam, Meteors, the shimmer
// layers of ShimmerButton), and it drops text caught mid-animation (WordRotate). Those elements carry
// data-swarm-skip / data-swarm-settle, and globals.css hides or settles them while <html> has this
// attribute: from before the snapshot until the swarm's overlay is gone.
const ACTIVE_ATTR = "data-swarm";

let loading: Promise<void> | null = null;

function markActiveUntilSwarmEnds() {
  const html = document.documentElement;
  html.setAttribute(ACTIVE_ATTR, "");
  let seen = false;
  const observer = new MutationObserver(() => {
    // Replay swaps the overlay in one task, so it is never seen missing here.
    if (document.querySelector("[data-swarm-rebuild]")) seen = true;
    else if (seen) {
      html.removeAttribute(ACTIVE_ATTR);
      observer.disconnect();
    }
  });
  observer.observe(html, { childList: true }); // the overlay is a direct child of <html>
}

export function startSwarm(): Promise<void> {
  if (window.__swarmRebuild?.app) return Promise.resolve(); // already on screen
  markActiveUntilSwarmEnds();
  if (window.__swarmRebuild) {
    window.__swarmRebuild.start();
    return Promise.resolve();
  }
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      script.remove();
      document.documentElement.removeAttribute(ACTIVE_ATTR);
      reject(new Error(`Failed to load ${SRC}`));
    };
    document.body.appendChild(script);
  });
  return loading;
}

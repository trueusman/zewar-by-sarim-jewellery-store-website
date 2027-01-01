/* The loading screen */
const wait = ms => new Promise(done => setTimeout(done, ms));

function heroPhoto() {
  const img = document.querySelector(".hero-art img");
  if (!img || img.complete) return Promise.resolve();
  return new Promise(done => {
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
}

/* Hides the loading screen (its markup is in index.html) once the logo has drawn
   and the hero photo is ready, or after 4.5 seconds on a slow connection.
   It shows once per visit, not on every refresh. */
export async function hideSplash() {
  const root = document.documentElement;
  const splash = document.getElementById("splash");
  if (!splash) return;
  if (!root.classList.contains("splash-seen")) {
    root.classList.add("splash-on");
    await Promise.race([Promise.all([wait(2600), wait(50).then(heroPhoto)]), wait(4500)]);
    splash.classList.add("done");
    root.classList.remove("splash-on");
    try { sessionStorage.setItem("splash", "1"); } catch { /* storage is blocked */ }
    await wait(1400);
  }
  splash.remove();
}

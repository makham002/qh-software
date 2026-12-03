import { BOOK, recordDownload } from "../_counter.js";

// Big builds (over Pages' 25 MiB file limit) live in the R2 bucket qh-soft-downloads,
// served at https://downloads.qazisoft.com. Links on the site stay /downloads/<file>
// so every download is still counted here.
const R2_BASE = "https://downloads.qazisoft.com/";

// Runs for /downloads/<name>.<apk|zip|exe>:
// - if the file is in this repo (e.g. tailors-android.apk), serve it as before;
// - otherwise send the visitor to the same file name on downloads.qazisoft.com.
// Counts appear in /api/downloads next to the books (key = file name without extension).
export async function onRequestGet(context) {
  const { request, env, params, waitUntil } = context;
  const file = params.file || "";
  const m = /^(.+)\.(apk|zip|exe)$/.exec(file);
  if (!m || !BOOK.test(m[1])) return context.next();

  const local = await context.next();
  const response = local.status === 404
    ? Response.redirect(R2_BASE + file, 302)
    : local;

  const range = request.headers.get("Range");
  const firstPiece = !range || /^bytes=0-/.test(range);
  const served = response.ok || response.status === 302;
  if (env.DB && served && firstPiece) {
    waitUntil(recordDownload(env.DB, m[1], request).catch(() => {}));
  }
  return response;
}

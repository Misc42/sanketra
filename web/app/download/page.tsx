import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "@/components/QRCode";
import { ISSUES_URL, MAC_ARCH_SHORT, MAC_DMG_LABEL, MAC_DMG_URL, MAC_INTEL_URL, PLAY_LISTING_LIVE, PLAY_STORE_URL, NON_WINDOWS_DOWNLOAD } from "@/lib/facts";

export const metadata: Metadata = {
  title: "Download — Phone",
  description: PLAY_LISTING_LIVE
    ? "Pair your phone with Sanketra in two minutes: scan the QR your PC shows and the browser client opens on Android Chrome or iPhone Safari, or install the Android app from Play."
    : "Pair your phone with Sanketra in two minutes: install Sanketra on your PC, scan the QR it shows, and the browser client opens on Android Chrome or iPhone Safari. No app to install."
};

// Live deploy host (GitHub Pages project sub-path) — the apex sanketra.app is
// not attached yet, so the QR must point at the host that actually serves the
// page. Flip back to https://sanketra.app/download at apex cutover.
//
// The browser client's mic is broken in v0.5.1 (CSP script-src lacks blob:)
// and works from v0.5.2. This page leads with that client, so it went live
// only once v0.5.2 was the latest release. From v0.5.3 the Mac rows link the
// latest release's arm64 and Intel dmgs (lib/facts.ts).
//
// The PC server's Android pairing page links here with #android as the intent
// fallback when the Android app is not installed (src/server_async.py:7781,
// fallback_https = ".../sanketra/download#android"), so the Android app card
// below carries id="android" in BOTH of its states. Keep that id.
//
// This QR only opens THIS page on a phone (for someone reading it on the PC).
// The pairing QR is the one the PC app draws; the copy next to the code says so.
const pageUrl = "https://misc42.github.io/sanketra/download";

const RELEASES_BASE = "https://github.com/Misc42/sanketra/releases/latest/download";

const pcInstallers = [
  ["Windows", `${RELEASES_BASE}/Sanketra-Desktop-Setup-x64.exe`, "Setup-x64.exe", null],
  ["macOS", MAC_DMG_URL, MAC_DMG_LABEL, MAC_ARCH_SHORT],
  ["macOS (Intel)", MAC_INTEL_URL, "x86_64.dmg", "Intel Macs, macOS 11+"],
  ["Linux", `${NON_WINDOWS_DOWNLOAD}/Sanketra-Desktop-x86_64.AppImage`, "x86_64.AppImage", null]
] as const;

export default function DownloadPage() {
  return (
    <main>
      <section className="wrap pb-12 pt-20">
        <h1 className="max-w-[760px] text-[clamp(2.5rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em]">
          Phone in hand?
          <br />
          <span className="text-faint">Two minutes to paired.</span>
        </h1>
        <p className="mt-[18px] max-w-[600px] text-lg leading-relaxed text-muted">
          Your phone needs no install. Put Sanketra on your PC, scan the QR it shows, and the browser client opens
          on your phone, already paired.
        </p>
      </section>

      <section className="wrap pb-10">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="grid grid-cols-[1fr_auto] gap-6 rounded-2xl border border-rule bg-surface p-[30px]">
            <div>
              <p className="text-[13px] font-semibold text-accent">Android Chrome · iPhone Safari — no app needed</p>
              <h2 className="mt-2.5 text-[26px] font-bold tracking-[-0.02em]">Browser client</h2>
              <ol className="mt-3.5 grid gap-2.5 text-[14.5px] text-muted">
                <li className="flex gap-2.5">
                  <span className="font-semibold text-accent">1</span>
                  <span>Install Sanketra Desktop on your PC and open it</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-semibold text-accent">2</span>
                  <span>
                    Click the QR icon (<span className="font-semibold text-ink">Pair Phone</span>) at the top of the
                    window, or choose <span className="font-semibold text-ink">Pair Phone…</span> from the tray
                    menu. A QR appears.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-semibold text-accent">3</span>
                  <span>
                    Scan it with the phone&rsquo;s camera, on the same Wi-Fi. iPhone opens Safari by itself; on
                    Android tap <span className="font-semibold text-ink">Use in browser</span>.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-semibold text-accent">4</span>
                  <span>
                    The browser warns that the connection isn&rsquo;t private. That is your PC&rsquo;s own
                    certificate on your own network; continue past it. On iPhone, if dictation won&rsquo;t start
                    or the page keeps reconnecting, see{" "}
                    <a href="#ios" className="text-accent">
                      iPhone and iPad
                    </a>{" "}
                    below.
                  </span>
                </li>
              </ol>
              <Link
                href="/desktop"
                className="mt-5 inline-block rounded-[10px] bg-accent px-[22px] py-[11px] text-[14.5px] font-semibold text-paper transition hover:bg-accent-hover"
              >
                Get the PC side first
              </Link>
            </div>
            <div className="self-center">
              <QRCode value={pageUrl} title="QR code that opens this download page on your phone" />
              <p className="mt-2 max-w-[160px] text-[11.5px] leading-snug text-faint">
                Opens this page on your phone. The pairing QR appears on your PC.
              </p>
            </div>
          </article>

          {PLAY_LISTING_LIVE ? (
            <article
              id="android"
              className="grid scroll-mt-24 grid-cols-[1fr_auto] gap-6 rounded-2xl border border-rule bg-surface p-[30px]"
            >
              <div>
                <p className="text-[13px] font-semibold text-muted">Android app · free on Play Store</p>
                <h2 className="mt-2.5 text-[26px] font-bold tracking-[-0.02em]">Sanketra Phone</h2>
                <ol className="mt-3.5 grid gap-2 text-[14.5px] text-muted">
                  <li className="flex gap-2.5">
                    <span className="font-semibold text-accent">1</span>Install from Play Store
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-semibold text-accent">2</span>On the PC: click{" "}
                    <span className="font-semibold text-ink">Pair Phone</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-semibold text-accent">3</span>Scan the QR and tap{" "}
                    <span className="font-semibold text-ink">Open in Sanketra app</span>
                  </li>
                </ol>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-[10px] border border-[color:var(--input-border)] px-[22px] py-[11px] text-[14.5px] font-semibold text-ink transition hover:border-ink"
                >
                  Open Play Store
                </a>
              </div>
              <div className="self-center">
                <QRCode value={PLAY_STORE_URL} title="QR code linking to the Sanketra Play Store listing" />
              </div>
            </article>
          ) : (
            <article id="android" className="scroll-mt-24 rounded-2xl border border-dashed border-rule bg-surface p-[30px]">
              <p className="text-[13px] font-semibold text-muted">Android app · not on Google Play yet</p>
              <h2 className="mt-2.5 text-[26px] font-bold tracking-[-0.02em]">Sanketra Phone</h2>
              <p className="mt-3.5 text-[14.5px] leading-relaxed text-muted">
                The Play Store listing isn&rsquo;t live and there is no APK to download, so there is no Android app
                to install today. The browser client already does dictation, the trackpad, the gyro
                pointer, screen mirror and the PC&rsquo;s audio.
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                Sent here from the PC&rsquo;s pairing page after tapping the app button? Go back and tap{" "}
                <span className="font-semibold text-ink">Use in browser</span> instead.
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-faint">
                iPhone has no native app at all; Safari is the iPhone client.
              </p>
            </article>
          )}
        </div>
      </section>

      {/* The README and the PC app link to /download#ios; keep the id. Full trust
          needs a server certificate with the serverAuth key usage, which Safari
          requires (support.apple.com/103769). Releases up to v0.5.2 issue one
          without it, so this route only works on a newer PC app; the click-through
          above is what works on every release. */}
      <section id="ios" className="wrap scroll-mt-24 pb-14">
        <div className="rounded-2xl border border-rule bg-surface p-[30px]">
          <p className="text-[13px] font-semibold text-accent">iPhone and iPad · optional, one time</p>
          <h2 className="mt-2.5 text-[26px] font-bold tracking-[-0.02em]">Trust your PC, and the warning is gone</h2>
          <p className="mt-3 max-w-[720px] text-[14.5px] leading-relaxed text-muted">
            Safari is stricter than Chrome about a PC&rsquo;s own certificate. If the page keeps saying it is
            reconnecting, or you would rather not see the warning every time, install the PC&rsquo;s certificate
            once:
          </p>
          <ol className="mt-4 grid max-w-[720px] gap-2.5 text-[14.5px] text-muted">
            <li className="flex gap-2.5">
              <span className="font-semibold text-accent">1</span>
              <span>
                With the PC app open, open Safari on the iPhone and go to the PC&rsquo;s address with{" "}
                <span className="font-mono text-[13.5px] text-ink">/cert.mobileconfig</span> on the end, for example{" "}
                <span className="font-mono text-[13.5px] text-ink">https://192.168.1.20:5000/cert.mobileconfig</span>
                . The address is the one Safari shows after you scan the pairing QR. Tap{" "}
                <span className="font-semibold text-ink">Allow</span>.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-semibold text-accent">2</span>
              <span>
                Open <span className="font-semibold text-ink">Settings</span>, tap{" "}
                <span className="font-semibold text-ink">Profile Downloaded</span> near the top, then{" "}
                <span className="font-semibold text-ink">Install</span>. The profile is called Sanketra.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-semibold text-accent">3</span>
              <span>
                Go to <span className="font-semibold text-ink">Settings → General → About → Certificate Trust
                Settings</span> and turn on <span className="font-semibold text-ink">Sanketra on this PC</span>.
                If the PC&rsquo;s certificate was made by Sanketra v0.6.1 or older, as on a Mac or Linux PC with
                v0.5.3, it is called <span className="font-semibold text-ink">localhost</span>.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-semibold text-accent">4</span>
              <span>Scan the pairing QR again. Safari opens it with no warning.</span>
            </li>
          </ol>
          <p className="mt-4 max-w-[720px] text-[13.5px] leading-relaxed text-faint">
            Full trust needs a PC app newer than v0.5.2; on v0.5.2 and earlier, continue past the warning instead.
            If your PC gets a new certificate, for example after it moves to a new Wi-Fi address, remove the old
            profile in <span className="font-semibold text-ink">Settings → General → VPN &amp; Device Management</span>{" "}
            and repeat these steps. Screen mirror on iPhone needs iOS 16.4 or later.
          </p>
        </div>
      </section>

      <section className="border-t border-rule bg-surface">
        <div className="wrap py-16">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">And the PC side.</h2>
            <Link href="/desktop" className="text-[14.5px] font-semibold text-accent hover:underline">
              Full install guide →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {pcInstallers.map(([os, href, file, note]) => (
              <a
                key={os}
                href={href}
                className="rounded-2xl border border-rule bg-paper p-6 transition hover:border-ink"
              >
                <p className="text-[17px] font-bold">{os}</p>
                <p className="mt-1.5 font-mono text-[13.5px] text-faint">{file}</p>
                {note ? <p className="mt-1.5 text-[12.5px] leading-snug text-muted">{note}</p> : null}
              </a>
            ))}
          </div>
          <p id="admin-control" className="mt-5 max-w-[720px] text-[14.5px] leading-relaxed text-muted">
            Optional, Windows only: <span className="font-semibold text-ink">Sanketra Admin Control</span> lets
            the phone answer Windows permission prompts and work windows that run as administrator. An
            administrator installs it at the PC: on the{" "}
            <a href="https://github.com/Misc42/sanketra/releases/latest" className="text-accent">
              latest release
            </a>
            , download the file whose name starts with{" "}
            <span className="font-mono text-[13.5px] text-ink">Sanketra-AdminControl-Setup</span>, run it and
            choose an Admin PIN. Then choose <span className="font-semibold text-ink">Set up admin control</span>{" "}
            on the phone page. It works on your home network only.
          </p>
          <p className="mt-5 text-[13.5px] leading-relaxed text-faint">
            QR won&rsquo;t scan, or it expired? A pairing QR works once and lives five minutes: click{" "}
            <span className="font-semibold text-ink">Regenerate</span> in the pairing window and scan again. Scan
            landed you on an error page?{" "}
            <Link href="/pair" className="text-accent">
              Pairing help
            </Link>
            . Still stuck?{" "}
            {/* TODO: no private support mailbox works (support@sanketra.app does not resolve); issues are public. */}
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="text-accent">
              Open a GitHub issue
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}

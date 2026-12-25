import type { Metadata } from "next";

// Curated customer-facing entries. The full engineering changelog is a
// bug-by-bug audit trail kept private in the source repo — never shipped on
// the marketing site; this page carries only plain-language release notes.
export const metadata: Metadata = {
  title: "Changelog",
  description: "Sanketra release notes."
};

const entries = [
  {
    version: "Desktop v0.7.2 (Windows)",
    date: "Dec 26, 2026",
    title: "Paste that waits for the window, and updates that wait for you",
    body: "A paste into a busy window now waits until the window has read your text, so your old clipboard is never pasted instead. Phone Paste survives a Wi-Fi blip, and a phone Enter waits behind the sentence you dictated. An update that finishes downloading lets your dictation finish first, a failed update says so and can be tried again, and uninstalling brings back PC speakers a phone had muted. The Screen tab's Monitor picker follows docks, projectors and new resolutions."
  },
  {
    version: "Desktop v0.7.1 (Windows)",
    date: "Dec 25, 2026",
    title: "The PIN session shows its time, and slow phones tap right",
    body: "The admin bar shows how much of the PIN session is left, and Refresh or a reload of the phone page starts the full 30 minutes again without a new PIN. A Wi-Fi drop while the phone reconnects no longer ends admin control, and after the PC's admin helper restarts the owner's phone takes control back by itself. On a slow phone a tap clicks and a short mic hold is typed. The phone keyboard never deletes text in another window. Spoken new lines and your custom words work as you said them, and the PC's speakers come back when the phone stops playing its sound."
  },
  {
    version: "Desktop v0.7.0 (Windows)",
    date: "Dec 25, 2026",
    title: "Reconnects that work, admin control without the mouse",
    body: "The phone page reconnects by itself after Wi-Fi drops, the PC sleeps or the phone locks, and your phone stays one device when the PC address or the Home Screen icon changes. Keep closes when you press it, and the Overview shows once per phone. Windows permission prompts and administrator windows work from the phone without the mouse. One speech model serves the PC app and the phone, so Sanketra uses less memory and graphics memory. You can start Sanketra from your phone on a PC that was just turned on."
  },
  {
    version: "Desktop v0.6.4 (Windows)",
    date: "Dec 17, 2026",
    title: "Answer Windows permission prompts from your phone",
    body: "With the optional add-on Sanketra Admin Control on the PC, the phone page shows Windows permission prompts with Yes and No, and the trackpad, keys and dictation work in administrator windows. You allow each phone at the PC and decide how long it has access: with the PIN each time, for 1 hour to 365 days, or always for your own phone. It works on your home network only."
  },
  {
    version: "Desktop v0.6.3 (Windows)",
    date: "Dec 17, 2026",
    title: "What you dictated leaves the screen by itself",
    body: "The last sentence no longer stays at the top of the phone page, over the live screen's buttons: it goes away a few seconds after you finish. When ffmpeg is missing on the PC, the Screen tab says so and shows the command that installs it, and ffmpeg works as soon as it is installed, without restarting Sanketra. Windows permission prompts still need the PC's own mouse and keyboard."
  },
  {
    version: "Desktop v0.6.2 (Windows)",
    date: "Dec 17, 2026",
    title: "Your phone stays paired and comes back by itself",
    body: "A new tab or a reopened browser gets back in without another scan, Keep is asked once, and the Overview comes once per phone and PC. After a Wi-Fi drop, a sleep or a restart the phone reconnects by itself, and a sentence you were saying stays whole. New: use it away from home over Tailscale, paste from the phone and copy from the PC, start Sanketra or lock the PC from the phone, and names for your phone and PC. Windows permission prompts still need the PC's own mouse and keyboard."
  },
  {
    version: "Desktop v0.6.1 (Windows)",
    date: "Nov 21, 2026",
    title: "Model downloads never hang, and the PC starts on the model you picked",
    body: "A model download behind a proxy that goes silent now ends with a reason instead of hanging. Cancel stops the load you cancelled, and a model switch waits for anyone still speaking. After a restart the PC loads the model you last picked by hand, and choosing Auto on the phone or the dashboard is told to the PC. Errors are worded by your phone from their code. Linux and Intel Mac builds follow."
  },
  {
    version: "Desktop v0.6.0 (Windows)",
    date: "Nov 21, 2026",
    title: "The cursor keeps up, Hindi stays Hindi, and you can type from the phone",
    body: "On busy Wi-Fi the PC cursor no longer trails the phone by seconds, and the trackpad now uses your Windows mouse speed. A sentence no longer takes the language of the one before it, and the phone shows the dictation mode. The phone page sends clearer audio, keeps long sentences whole, has a keyboard that types on the PC (Hindi keyboards too), puts the mic and main buttons within thumb reach, stays connected while open and comes back in seconds after a call or a Wi-Fi change. New: media buttons for the video under the PC pointer, a Free up this PC switch, start at sign-in, clean-up of old copies (it asks first), a list of your phones on the PC, and a short Overview guide. Mac and Linux builds of this version follow in a few days."
  },
  {
    version: "Desktop v0.5.3",
    date: "Nov 10, 2026",
    title: "Windows installs and uninstalls safely, and upgrades really upgrade",
    body: "On Windows, uninstalling no longer deletes the folder you installed into if you had picked one of your own. The installer always installs for you, without asking for an administrator. Upgrading from v0.5.0 now replaces its old phone server instead of leaving it running. If the app cannot start, or its speech model cannot load, it says why and offers a retry. Dictation is never typed into Sanketra's own window, iPhone and iPad can trust the PC's certificate, and NVIDIA PCs with a broken CUDA install fall back to the CPU. The Mac download stays v0.5.2 until its v0.5.3 build is made."
  },
  {
    version: "Desktop v0.5.2",
    date: "Oct 30, 2026",
    title: "The phone's browser works as a mic again, and dictation types only what you said",
    body: "Pairing a phone and dictating from its browser works again. It had been blocked since March. Releasing the mic no longer types a stray word after your sentence. If you speak both Hindi and English, English sentences stay English instead of coming out in Devanagari. Licences are lifetime and can be entered in the app. Linux gets a working Install Update and opens on a stock Ubuntu desktop. The Mac build of this release is still being finished; until it is out, Macs get v0.5.1."
  },
  {
    version: "Desktop v0.5.1",
    date: "Jul 16, 2026",
    title: "Installers no longer carry the source, and Mac pairing works again",
    body: "The Windows, Mac, and Linux installers had been shipping the app's own code in readable form inside the download — they now ship compiled only. And on Mac, pairing a phone had quietly stopped working (a library mismatch inside the packaged app); that's fixed. Dictation itself was never affected, and no licence was ever at risk. A new automated check now launches the packaged server on every build so this kind of break can't ship again."
  },
  {
    version: "Desktop v0.5.0",
    date: "Jul 15, 2026",
    title: "Hindi transcribes right, and words you teach it now stick",
    body: "Dictation no longer mis-hears Hindi as Urdu, and Devanagari finally comes through on the phone — the app now uses the languages you picked in setup instead of guessing. Custom words you teach Sanketra reach desktop dictation too, not just the phone. Setup is simpler (two tiles — Hindi, English, or both for Hinglish), the whole app moves to the new light look, and the window reflows instead of clipping when you shrink it."
  },
  {
    version: "Desktop v0.4.2",
    date: "Jun 5, 2026",
    title: "Phone pairing fixed",
    body: "The bundled pairing server wasn't starting (a packaging gap), so Pair Phone failed and launch paused ~30 seconds. Both fixed — pairing works, launch is instant. Dictation itself was never affected."
  },
  {
    version: "Desktop v0.4.1",
    date: "Jun 5, 2026",
    title: "Linux app-menu entry + optional auto-submit",
    body: "The AppImage now registers itself in your app launcher on first run. New Settings toggle: press Enter after dictation, so a push-to-talk message sends itself. Off by default."
  },
  {
    version: "Desktop v0.4.0",
    date: "Jun 4, 2026",
    title: "Optional Hindi+English combo engine",
    body: "A second, faster STT engine — Hindi routes to IndicConformer, English to Parakeet. Cleaner Hindi, properly punctuated English, 10–20× real-time on plain CPU. One ~1.6 GB download, fully on-device. Whisper stays the default."
  },
  {
    version: "Desktop v0.3",
    date: "May 18, 2026",
    title: "Cross-platform shim + mic picker",
    body: "One module now owns every OS-divergent primitive, and Settings grows a microphone picker with live-swap — plug in a USB mic, switch, no restart. Ships unsigned on Mac/Windows for now; the install guide walks through the one-time warning."
  },
  {
    version: "Phone v1.2.0",
    date: "Apr 21, 2026",
    title: "Dashboard, Android polish",
    body: "PC dashboard with searchable transcript history and export, custom vocabulary UI, accent calibration, and OEM battery walkthroughs for Xiaomi / OPPO / Samsung."
  }
] as const;

export default function ChangelogPage() {
  return (
    <main className="narrow py-20">
      <h1 className="text-[clamp(2.375rem,4.4vw,3.375rem)] font-bold leading-[1.05] tracking-[-0.03em]">
        Changelog
      </h1>
      <p className="mt-3.5 text-base text-muted">
        What shipped, in plain words. Full history on{" "}
        <a
          href="https://github.com/Misc42/sanketra"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent"
        >
          GitHub
        </a>
        .
      </p>
      <div className="mt-12">
        {entries.map((entry) => (
          <article key={entry.version} className="grid gap-7 border-t border-rule py-7 sm:grid-cols-[170px_1fr]">
            <div>
              <p className="text-[15px] font-bold text-accent">{entry.version}</p>
              <p className="mt-1 text-[13px] text-faint">{entry.date}</p>
            </div>
            <div>
              <h2 className="text-[19px] font-bold tracking-[-0.01em]">{entry.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{entry.body}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

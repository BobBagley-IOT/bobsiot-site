// ============================================================
//  YOUR PROJECTS — this is the only file you need to edit
//  to add, remove or change a project on the site.
//
//  Copy one { ... } block, paste it at the top of the list,
//  and change the text. Leave a field as "" if you don't have it.
//
//  status:  "Live", "Beta", "In progress" or "Archived"
//  image:   optional, e.g. "images/my-app.png" (put the file in
//           the images folder). Leave "" for an auto icon.
// ============================================================

window.PROJECTS = [
  {
    name: "BreachShield",
    description: "Find out if your email showed up in a known data breach, and safely check whether a password has been leaked. Your password never leaves your PC: only the first 5 characters of its hash are sent (k-anonymity). Uses the free XposedOrNot API by default, or your own Have I Been Pwned key. Needs the free .NET 9 Desktop Runtime.",
    tags: ["Windows", "C#", "WPF", "Security"],
    status: "Live",
    year: 2026,
    image: "",
    links: {
      github: "",
      demo: "",
      download: "downloads/BreachShield-v1.0.zip"
    }
  },
  {
    name: "MiniOBS",
    description: "A lightweight capture and recording app for USB 3.0 HDMI capture cards, great for consoles. Live preview with fullscreen, an audio mixer with PC monitoring, color-range fixes for washed-out video, PNG screenshots, and hardware-accelerated MP4 recording (H.264 + AAC) up to 25 Mbps. One small .exe, nothing to install.",
    tags: ["Windows", "C++", "Video", "Win32"],
    status: "Live",
    year: 2026,
    image: "",
    links: {
      github: "",
      demo: "",
      download: "downloads/MiniOBS-v1.0.zip"
    }
  },
  {
    name: "LightTorrent",
    description: "A tiny, fast BitTorrent client for Windows written from scratch in C++20, with no outside libraries. Paste a magnet link or drop in a .torrent file; it finds peers through the DHT, so links work even without trackers. It can also open magnet links straight from your browser. Comes as a simple desktop app and a command-line version, uses under 5 MB of RAM, checks every piece as it downloads, and picks up where it left off.",
    tags: ["Windows", "C++", "Networking", "Win32"],
    status: "Live",
    year: 2026,
    image: "",
    links: {
      github: "",
      demo: "",
      download: "downloads/LightTorrent-v1.1.zip"
    }
  },
  {
    name: "PCGuard",
    description: "A Windows cleanup toolkit. Scans for bloatware, adware and telemetry and removes them safely (with a restore point first). Also rolls back NVIDIA drivers, uninstalls apps along with their leftovers, and shows what's eating your disk space. Needs Windows 10/11 and the free .NET 8 Desktop Runtime.",
    tags: ["Windows", "C#", "WPF", ".NET 8"],
    status: "Live",
    year: 2026,
    image: "",
    links: {
      github: "",
      demo: "",
      download: "downloads/PCGuard-v1.0.1.zip"
    }
  }
];

// Your details, shown in the header, About and Contact sections.
window.SITE = {
  name: "Bobs IoT",
  tagline: "Apps, tools and IoT projects I've built.",
  about: "I build software and connected devices. This is where I post everything I make: finished apps, works in progress and experiments.",
  email: "",          // e.g. "hello@bobsiot.com" — leave "" to hide
  github: "",         // e.g. "https://github.com/yourname"
  linkedin: ""        // optional
};

# Bobs IoT

**Apps, tools and IoT projects I've built.** Browse them all at **[bobsiot.com](https://bobsiot.com)**.

I build software and connected devices. This is where I post everything I make: finished apps, works in progress and experiments.

## Projects

### BreachShield
Find out if your email showed up in a known data breach, and safely check whether a password has been leaked. Your password never leaves your PC: only the first 5 characters of its hash are sent (k-anonymity). Uses the free XposedOrNot API by default, or your own Have I Been Pwned key.

`Windows` `C#` `WPF` `Security` · Needs the free [.NET 9 Desktop Runtime](https://dotnet.microsoft.com/download/dotnet/9.0)
**[Download BreachShield v1.0](downloads/BreachShield-v1.0.zip)**

### MiniOBS
A lightweight capture and recording app for USB 3.0 HDMI capture cards, great for consoles. Live preview with fullscreen, an audio mixer with PC monitoring, color-range fixes for washed-out video, PNG screenshots, and hardware-accelerated MP4 recording (H.264 + AAC) up to 25 Mbps. One small .exe, nothing to install.

`Windows` `C++` `Video` `Win32`
**[Download MiniOBS v1.0](downloads/MiniOBS-v1.0.zip)**

### LightTorrent
A tiny, fast BitTorrent client for Windows written from scratch in C++20, with no outside libraries. Paste a magnet link or drop in a .torrent file; it finds peers through the DHT, so links work even without trackers, and it can open magnet links straight from your browser. Comes as a desktop app and a command-line version, uses under 5 MB of RAM, checks every piece as it downloads, and picks up where it left off.

`Windows` `C++` `Networking` `Win32`
**[Download LightTorrent v1.1](downloads/LightTorrent-v1.1.zip)**

### PCGuard
A Windows cleanup toolkit. Scans for bloatware, adware and telemetry and removes them safely (with a restore point first). Also rolls back NVIDIA drivers, uninstalls apps along with their leftovers, and shows what's eating your disk space.

`Windows` `C#` `WPF` `.NET 8` · Needs the free [.NET 8 Desktop Runtime](https://dotnet.microsoft.com/download/dotnet/8.0)
**[Download PCGuard v1.0.1](downloads/PCGuard-v1.0.1.zip)**

## Running the apps

All apps are for Windows 10 and 11. Unzip the download and run the `.exe`.
They aren't code-signed yet, so the first time you run one, Windows may show **"Windows protected your PC"**. Click **More info → Run anyway**.

---

This repository is the source of [bobsiot.com](https://bobsiot.com). Projects are listed in [`projects.js`](projects.js).

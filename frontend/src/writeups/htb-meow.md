---
title: Hack The Box - Meow
date: 2026-12-14
platform: Hack The Box
difficulty: Very Easy
tags: telnet, nmap, weak-credentials, misconfiguration, linux
summary: A Starting Point machine where an exposed Telnet service let me log in as root without a password.
---

## Overview
Meow is a beginner machine from Hack The Box's Starting Point. The goal is to find the exposed service on the target, get a shell, and read the flag. My target was `10.129.183.118`. (The flag itself is left out on purpose.)

## Connectivity check
After spawning the machine, I pinged the target first. This confirmed that my OpenVPN connection to the lab network was working and that the target was reachable.

```bash
ping 10.129.183.118
```

## Recon
With the connection confirmed, I scanned the target with nmap:

```bash
sudo nmap -A -O -p1-1023 10.129.183.118
```

`-A` turns on version detection, default scripts and traceroute, `-O` adds OS detection, and `-p1-1023` limits the scan to the well-known ports.

![nmap scan showing only port 23 (telnet) open](/writeup-images/htb-meow-nmap.png)

**What I found:**
- Only one port was open: **23/tcp, running Telnet** (Linux telnetd). The other 1022 ports were closed.
- nmap guessed the OS as Linux 4.x/5.x (with MikroTik RouterOS as another possibility). The login banner later showed Ubuntu 20.04.2 LTS, a good reminder that OS detection is only a guess.

## Exploitation
Telnet is a remote login service, so I connected to it:

```bash
telnet 10.129.183.118
```

It showed a `Meow login:` prompt asking for a username and password. I tried a few common usernames. `admin` was rejected with "Login incorrect", but **`root` logged me straight in without asking for a password**.

![Telnet session: admin is rejected, root logs in with no password](/writeup-images/htb-meow-telnet.png)

## Getting the flag
Once I was in as root, I looked in the root directory and found a `flag.txt` file. Reading it gave me the flag and completed the machine.

## Why this worked
Two misconfigurations combined:
1. **An exposed legacy service.** Telnet sends everything, including credentials, in plain text and has no place on an internet-facing or shared network.
2. **A root account with no password.** Anyone who could reach port 23 could log in as the most privileged user.

## Remediation
- **Disable Telnet** and use SSH with key-based authentication instead.
- **Never leave an account without a password.** Use strong, unique passwords, and disable direct root login over remote services (for SSH, `PermitRootLogin no`).
- **Close port 23** at the firewall so legacy services are not reachable from untrusted networks.
- **Scan your own hosts regularly** for open ports like this one, the same way I found it.

## Takeaways
- Enumeration comes first: one open port was all it took.
- Trying default and common credentials is cheap, and a surprising number of systems still accept them.
- A narrow scan (ports 1-1023) was enough here, but a full-port scan (`-p-`) is the safer habit, since services can listen on higher ports.
- Fingerprints and OS guesses are hints. Confirm them with what the service actually tells you.

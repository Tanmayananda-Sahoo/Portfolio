---
title: Hack The Box - Dancing
date: 2026-12-14
platform: Hack The Box
difficulty: Very Easy
tags: smb, smbclient, nmap, windows, anonymous-access, misconfiguration
summary: A Starting Point machine where listing SMB shares without credentials led to a share that accepted a blank password.
---

## Overview
Dancing is a beginner machine from Hack The Box's Starting Point, built around the SMB protocol. The idea is to find the file shares the target exposes and see which of them can be opened without proper credentials. My target was `10.129.182.189`. (The flag itself is left out on purpose.)

## Connectivity check
As usual, I started by pinging the target to make sure I could reach it from my VPN connection.

```bash
ping 10.129.182.189
```

## Recon
Next, I ran an nmap scan to learn about the operating system, the open ports and the services behind them:

```bash
sudo nmap -A -O -p1-1023 10.129.182.189
```

![nmap scan showing ports 135, 139 and 445 open](/writeup-images/htb-dancing-nmap.png)

**What I found:**
- **Three open ports:** 135 (`msrpc`, Microsoft Windows RPC), 139 (`netbios-ssn`) and 445 (`microsoft-ds`). The other 1020 ports were closed.
- For 135 and 139 nmap identified the service, but for 445 it only gave the service name `microsoft-ds` with no version.
- nmap found no exact OS match, but the service info pointed to **Windows**. The scripts also reported SMB 3.1.1 with message signing *enabled but not required*.

Port 445 is the standard port for **SMB** (Server Message Block), the protocol Windows uses for file and printer sharing, so that was where I went next.

## Listing the shares
I used `smbclient` to list the shares the server offers. The `-L` flag lists them, and `-N` means "no password", so it skips the password prompt:

```bash
smbclient -L 10.129.182.189 -N
```

The server listed four shares without asking me for any credentials: `ADMIN$`, `C$`, `IPC$` and `WorkShares`.

## Trying the shares
I tried `ADMIN$` first:

```bash
smbclient //10.129.182.189/ADMIN$
```

It asked for a password, and the access was denied (`NT_STATUS_ACCESS_DENIED`). I tried a random password and that did not work either.

![smbclient listing the four shares and ADMIN$ being denied](/writeup-images/htb-dancing-shares.png)

Then I tried the one share that did not look like a default Windows one, `WorkShares`:

```bash
smbclient //10.129.182.189/WorkShares
```

At the password prompt I typed a random password and it let me in. I later learned that this share needs no password at all, so a blank password works too.

## Finding the flag
Inside `WorkShares` there were two directories, `Amy.J` and `James.P`:
- `Amy.J` contained a file called `worknotes.txt`.
- `James.P` contained `flag.txt`, which held the flag.

![Browsing WorkShares and finding flag.txt in the James.P directory](/writeup-images/htb-dancing-workshares.png)

## Why this worked
The default administrative shares (`ADMIN$`, `C$`) did what they are meant to do and refused me without real credentials. The problem was the custom `WorkShares` share, which was reachable without authentication. Anyone who could reach port 445 could read the files of two different users.

## Remediation
- **Require authentication for every share.** Turn off guest and anonymous access, and give each share the least permissions it needs.
- **Do not expose SMB (ports 139 and 445) to untrusted networks.** Block them at the firewall and only allow the hosts that really need file sharing.
- **Require SMB signing** instead of just enabling it, as nmap showed here.
- **Audit your shares regularly.** `smbclient -L` and similar tools show an attacker the same list you can check yourself.

## Takeaways
- Share enumeration costs almost nothing. `smbclient -L <ip> -N` shows what a server will tell anyone who asks.
- Always try each share with a blank password. One open share is all it takes.
- Shared folders often hold personal files and notes, which is what makes a misconfigured share dangerous on a real network.
- Seeing ports 135, 139 and 445 together is a strong hint that the target is a Windows machine, even when nmap cannot name the exact OS.

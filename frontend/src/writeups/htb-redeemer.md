---
title: Hack The Box - Redeemer
date: 2026-12-14
platform: Hack The Box
difficulty: Very Easy
tags: redis, redis-cli, unauthenticated-access, misconfiguration, enumeration
summary: A Starting Point machine where an exposed Redis database could be read with no password at all.
---

## Overview
Redeemer is a beginner machine from Hack The Box's Starting Point, and it is about **Redis**, an in-memory database that stores data as simple key-value pairs. The goal is to connect to the exposed database and find the flag stored in it. My target was `10.129.184.19`. (The flag itself is left out on purpose.)

## Connectivity check
I started with a ping to confirm that I could reach the target.

```bash
ping 10.129.184.19
```

## Recon
I found that port **6379** was open and running the **Redis** service. That is Redis's default port.

## Connecting to Redis
`redis-cli` is the command-line client for Redis. I pointed it at the target with `-h` (host):

```bash
redis-cli -h 10.129.184.19
```

It connected straight away and gave me a prompt, without asking for any password.

## Enumerating the server
First, the `info` command prints information about the Redis server:

```
10.129.184.19:6379> info
```

![Output of the Redis info command showing version 5.0.7 running on Linux](/writeup-images/htb-redeemer-info.png)

It showed that the server runs **Redis 5.0.7** in standalone mode on Linux, and that the config file is `/etc/redis/redis.conf`. The Keyspace section at the end showed `db0:keys=4`, so the database held four keys.

Second, `keys *` lists every key in the database. (Without the space, `keys*` gives an error, as my first attempt did.)

```
10.129.184.19:6379> keys *
```

The four keys were `temp`, `stor`, `numb` and `flag`. One of them was obviously worth a look.

## Getting the flag
Third, `get <key_name>` returns the value stored under a key. So I asked for the interesting one:

```
10.129.184.19:6379> get flag
```

That returned the flag and completed the machine.

![Listing the four keys in Redis and running get flag](/writeup-images/htb-redeemer-keys.png)

## Why this worked
The Redis server was reachable over the network and required **no authentication**, so anyone who connected could read and change everything stored in it. Redis is designed to be used inside a trusted network and was never meant to face the internet.

## Remediation
- **Do not expose Redis publicly.** Bind it to `127.0.0.1` or a private interface (the `bind` setting) and block port 6379 at the firewall.
- **Require a password.** Set a strong `requirepass` value, or use ACLs on Redis 6 and newer.
- **Keep protected mode on** and run Redis as an unprivileged user.
- **Do not store secrets in an unauthenticated database.**

## Takeaways
- A database with no authentication hands over everything in two commands: `keys *` and `get <key>`.
- Redis listens on 6379, which is outside the well-known port range (1-1023). A scan limited to those ports would never have found it, so scanning all ports (`-p-`) is worth the extra time.
- Basic commands go a long way: `info` for the server details, `keys *` to see what is stored, and `get` to read a value.

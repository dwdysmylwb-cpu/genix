# GxTpa

**Teleport requests with Accept and Deny buttons right in the chat, plus /back.**

Players ask to teleport to a friend, and the friend clicks **Accept** or **Deny** in the chat. No typing names twice, no confusion.

![GxTpa](https://dwdysmylwb-cpu.github.io/genix/mc/img/shots/tpa.png)

## What it does

- Clickable Accept and Deny buttons
- `/tpahere` to pull a friend to you
- `/back` to where you died or last teleported from
- Requests run out after a while, and a short warm up stops people escaping fights
- `/tptoggle` for players who want to be left alone
- Every message is in `config.yml`

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/tpa <player>` | Ask to teleport to a player. | `gxtpa.use` |
| `/tpahere <player>` | Ask a player to teleport to you. | `gxtpa.use` |
| `/tpaccept [player]` | Accept a teleport request. | `gxtpa.use` |
| `/tpdeny [player]` | Deny a teleport request. | `gxtpa.use` |
| `/tpcancel` | Cancel the requests you sent. | `gxtpa.use` |
| `/tptoggle` | Stop or allow teleport requests to you. | `gxtpa.use` |
| `/back` | Go back to where you died or teleported from. | `gxtpa.back` |
| `/gxtpa reload` | GxTpa admin. | `gxtpa.admin` |

## Permissions

| Permission | What it gives | Default |
|---|---|---|
| `gxtpa.use` | Send and answer teleport requests. | everyone |
| `gxtpa.back` | Use /back. | everyone |
| `gxtpa.bypass` | No delay, no cooldown, and can send requests to players who turned them off. | op |
| `gxtpa.admin` | Reload the config. | op |

## Install

- Paper or Spigot **1.20 or newer**, Java 17+
- Stop the server, put the .jar in `plugins`, start it
- Settings are in `plugins/GxTpa/config.yml`. Change them and use the reload command

## Help and more plugins

Questions, bugs or ideas? Come say hi on **[Discord](https://discord.gg/53HVuZ78bT)**. We answer fast.

More free plugins, and the PRO pack (economy, crates, claims, kits, auction house, daily rewards), are on the **[Genix store](https://dwdysmylwb-cpu.github.io/genix/mc/)**.

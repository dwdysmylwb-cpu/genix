# GxHomes

**Players save their own homes and teleport back with one command.**

Simple homes. `/sethome`, `/home`, done.

## What it does

- Many homes per player, with names
- Home limits per rank by permission
- Teleport delay and cooldown, staff can skip them
- `/homes` lists them all

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/sethome [name]` | Save a home where you are standing. | `gxhomes.use` |
| `/home [name]` | Teleport to one of your homes. | `gxhomes.use` |
| `/delhome <name>` | Delete one of your homes. | `gxhomes.use` |
| `/homes` | List your homes. | `gxhomes.use` |
| `/gxhomes reload` | GxHomes admin. | `gxhomes.admin` |

## Permissions

| Permission | What it gives | Default |
|---|---|---|
| `gxhomes.use` | Use homes. | everyone |
| `gxhomes.bypass` | No teleport delay and no cooldown. | op |
| `gxhomes.limit.unlimited` | No home limit. | op |
| `gxhomes.admin` | Reload the config. | op |

## Install

- Paper or Spigot **1.20 or newer**, Java 17+
- Stop the server, put the .jar in `plugins`, start it
- Settings are in `plugins/GxHomes/config.yml`. Change them and use the reload command

## Help and more plugins

Questions, bugs or ideas? Come say hi on **[Discord](https://discord.gg/53HVuZ78bT)**. We answer fast.

More free plugins, and the PRO pack (economy, crates, claims, kits, auction house, daily rewards), are on the **[Genix store](https://dwdysmylwb-cpu.github.io/genix/mc/)**.

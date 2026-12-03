# GxSpawn

**Set the server spawn and send players there on join, death or command.**

Pick your spawn once with `/setspawn`. New players land there, and everyone can get back with `/spawn`.

## What it does

- Spawn on first join, every join, or after death: your choice
- Teleport delay that cancels if you move, and a short cooldown
- Staff skip the delay

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/spawn` | Teleport to spawn. | `gxspawn.use` |
| `/setspawn` | Set the spawn where you are standing. | `gxspawn.set` |
| `/gxspawn reload` | GxSpawn admin. | `gxspawn.admin` |

## Permissions

| Permission | What it gives | Default |
|---|---|---|
| `gxspawn.use` | Use /spawn. | everyone |
| `gxspawn.set` | Use /setspawn. | op |
| `gxspawn.bypass` | No teleport delay and no cooldown. | op |
| `gxspawn.admin` | Reload the config. | op |

## Install

- Paper or Spigot **1.20 or newer**, Java 17+
- Stop the server, put the .jar in `plugins`, start it
- Settings are in `plugins/GxSpawn/config.yml`. Change them and use the reload command

## Help and more plugins

Questions, bugs or ideas? Come say hi on **[Discord](https://discord.gg/53HVuZ78bT)**. We answer fast.

More free plugins, and the PRO pack (economy, crates, claims, kits, auction house, daily rewards), are on the **[Genix store](https://dwdysmylwb-cpu.github.io/genix/mc/)**.

# GxRTP

**Sends players to a random safe spot in the wild. Never in water or lava.**

One command, and the player lands somewhere new in the wild, always on solid ground.

![GxRTP](https://dwdysmylwb-cpu.github.io/genix/mc/img/shots/rtp.png)

## What it does

- Checks the spot first: no water, lava, or falling into caves
- Set the min and max distance, turn it off per world, or send nether players to the main world
- Cooldown and a short countdown
- Staff can send other players with `/rtp <player>`
- Also works as `/wild`

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/rtp [player] [world]` | Teleport to a random safe spot. | `gxrtp.use` |

## Permissions

| Permission | What it gives | Default |
|---|---|---|
| `gxrtp.use` | Use /rtp. | everyone |
| `gxrtp.bypass` | No cooldown and no delay. | op |
| `gxrtp.others` | Send other players, and pick the world. | op |
| `gxrtp.admin` | Reload the config. | op |

## Install

- Paper or Spigot **1.20 or newer**, Java 17+
- Stop the server, put the .jar in `plugins`, start it
- Settings are in `plugins/GxRTP/config.yml`. Change them and use the reload command

## Help and more plugins

Questions, bugs or ideas? Come say hi on **[Discord](https://discord.gg/53HVuZ78bT)**. We answer fast.

More free plugins, and the PRO pack (economy, crates, claims, kits, auction house, daily rewards), are on the **[Genix store](https://dwdysmylwb-cpu.github.io/genix/mc/)**.

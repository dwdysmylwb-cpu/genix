# GxChat

**Rank tags in chat, @mentions with a sound, private messages and a spam filter.**

Make the chat look like a real server: rank tags in front of names, a ping sound when someone writes your name, and private messages that just work.

![GxChat](https://dwdysmylwb-cpu.github.io/genix/mc/img/shots/chat.png)

## What it does

- Rank tags: give a player `gxchat.group.vip` (or admin, mod, owner, your own) with any permissions plugin
- `@name` mentions light up and play a sound
- `/msg` and `/r` for private messages
- Anti spam: a short delay between messages, no repeats, no ALL CAPS, and a word filter
- `/clearchat` and `/mutechat` for staff
- Timed announcements every few minutes, and `gxchat.spy` lets staff read private messages

## Commands

| Command | What it does | Permission |
|---|---|---|
| `/msg <player> <message>` | Send a private message. | `gxchat.msg` |
| `/r <message>` | Answer your last private message. | `gxchat.msg` |
| `/clearchat` | Clear the chat for everyone. | `gxchat.clear` |
| `/mutechat` | Turn the chat off or on for everyone. | `gxchat.mute` |
| `/gxchat reload` | GxChat admin. | `gxchat.admin` |

## Permissions

| Permission | What it gives | Default |
|---|---|---|
| `gxchat.msg` | Private messages. | everyone |
| `gxchat.color` | Use & colors in chat. | op |
| `gxchat.bypass` | Skip anti-spam, the filter and a muted chat. | op |
| `gxchat.spy` | See everyone's private messages. | op |
| `gxchat.clear` | /clearchat | op |
| `gxchat.mute` | /mutechat | op |
| `gxchat.admin` | Reload the config. | op |

## Install

- Paper or Spigot **1.20 or newer**, Java 17+
- Stop the server, put the .jar in `plugins`, start it
- Settings are in `plugins/GxChat/config.yml`. Change them and use the reload command

## Help and more plugins

Questions, bugs or ideas? Come say hi on **[Discord](https://discord.gg/53HVuZ78bT)**. We answer fast.

More free plugins, and the PRO pack (economy, crates, claims, kits, auction house, daily rewards), are on the **[Genix store](https://dwdysmylwb-cpu.github.io/genix/mc/)**.

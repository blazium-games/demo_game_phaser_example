# Blazium Clicker

A Phaser game that counts clicks. That is the whole game. The count stays in this browser.

It plays in the Blazium web player and is not a download. The button uses the Blazium logo from [blazium-assets](https://github.com/blazium-games/blazium-assets) (CC0). Phaser is included under its own MIT license (`PHASER-LICENSE.md`).

`blazium-phaser.js` is the browser build of [games_phaser](https://github.com/blazium-games/games_phaser). The game still runs when `window.Blazium` is absent.

Upload the zip with `index.html` at the root:

```bash
chauffeur addfiles --asset addfiles.yml
```

`addfiles.yml` uses `os: web`, `web_engine: phaser`, `web_version: 4.2.1`, and `web_variant: browser`.

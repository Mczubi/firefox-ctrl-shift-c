# Ctrl+Shift+C copies

A Firefox extension that makes `Ctrl+Shift+C` copy the selected text instead of opening the DevTools inspector. It works on normal pages and in xterm.js web terminals such as the Proxmox shell.

Firefox already pastes into xterm.js with `Ctrl+Shift+V`, so the extension only handles copying.

## Install

Until it is on addons.mozilla.org, load it by hand. Firefox drops it again on restart.

1. Clone or download this repo.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click "Load Temporary Add-on" and pick `manifest.json`.
4. Reload your open tabs.

Needs Firefox 140 or newer. Tested on Firefox 162 for desktop.

## Good to know

- It takes over `Ctrl+Shift+C` on every site, including web apps that use that shortcut themselves.
- `F12` still opens DevTools, and the element picker button there still works.
- Firefox does not run extensions on `about:` pages, addons.mozilla.org, the URL bar or the built-in PDF viewer, so the shortcut is unchanged there.
- noVNC consoles are images. There is no text to copy.

## Permissions

Firefox warns that the extension can access your data on all websites, because it has to listen for the shortcut on every page. It collects nothing and makes no network requests. All of the code is in [content.js](content.js).

## Build

```
zip ctrl-shift-c.zip manifest.json content.js
```

## License

[MIT](LICENSE)

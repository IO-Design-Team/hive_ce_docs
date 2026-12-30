# Browser support

Hive works in the browser (including Flutter Web WASM) the same way as on the VM, using IndexedDB as the storage backend (one database per box).

- `Hive.init()` is not required in the browser.
- `IsolatedHive` delegates directly to `Hive` on web.

Keep in mind that browser storage is easier for users to inspect or modify (for example, via DevTools). Use an [encrypted box](/advanced/encrypted_box.md) for sensitive data.

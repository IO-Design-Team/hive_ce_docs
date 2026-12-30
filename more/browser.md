# Browser support

Hive works in the browser (including Flutter Web WASM builds) the same way as on the VM. Since the browser has no file system, Hive uses IndexedDB as the storage backend, storing each box in its own IndexedDB database.

- `Hive.init()` is not required in the browser (and `Hive.initFlutter()` handles web automatically).
- `IsolatedHive` delegates directly to `Hive` on web since browsers do not support Dart isolates.
- All `TypeAdapter`s work as usual.

You should be aware that it is easier for users to view or change your boxes in the browser than on mobile phones (for example, using Chrome DevTools). You can use an [encrypted box](/advanced/encrypted_box.md) to prevent reading it.

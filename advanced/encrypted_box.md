# Encrypted box

Sometimes it is necessary to store data securely on the disk. Hive supports AES-256 encryption out of the box (literally).

The only thing you need is a 256-bit (32 bytes) encryption key. Hive provides `Hive.generateSecureKey()` to generate a cryptographically secure key using Dart's `Random.secure()`.

Just pass the key when you open a box:

```dart
import 'dart:convert';
import 'package:hive_ce/hive_ce.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

void main() async {
  const secureStorage = FlutterSecureStorage();
  // if key not exists return null
  final encryptionKeyString = await secureStorage.read(key: 'key');
  if (encryptionKeyString == null) {
    final key = Hive.generateSecureKey();
    await secureStorage.write(
      key: 'key',
      value: base64UrlEncode(key),
    );
  }
  final key = await secureStorage.read(key: 'key');
  final encryptionKeyUint8List = base64Url.decode(key!);
  final encryptedBox = await Hive.openBox(
    'vaultBox',
    encryptionCipher: HiveAesCipher(encryptionKeyUint8List),
  );
  encryptedBox.put('secret', 'Hive is cool');
  print(encryptedBox.get('secret'));
}
```

> [!WARNING]
> The example above stores the encryption key using the [flutter_secure_storage](https://pub.dev/packages/flutter_secure_storage) package, but you can use any package/method you prefer for securely storing the encryption key when your application is closed.

## Important

- Only values are encrypted while keys are stored in plaintext.
- On the VM, frame CRCs include the key checksum, so opening a non-empty encrypted box with the wrong cipher throws a `HiveError` instead of wiping the box during crash recovery.
- `Hive.initFlutter()` and `IsolatedHive.initFlutter()` automatically enable native AES-256-CBC and secure random IV acceleration (with a pure-Dart fallback). Non-Flutter integrations can supply custom native hooks with `installAes256CbcAccelerator()` and `installCrc32Accelerator()`.

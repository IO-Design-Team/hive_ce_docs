# Watch changes

If you want to get notified about changes in a box, you can subscribe to the `Stream` returned by `box.watch()`. Every write and delete operation is broadcast to that stream.

In Flutter apps you can rebuild widgets every time the box changes.

```dart
import 'package:hive_ce/hive_ce.dart';

void main() async {
  final box = await Hive.openBox('watchChangesBox');

  box.watch().listen((event) {
    if (event.deleted) {
      print('${event.key} deleted');
    } else {
      print('${event.key} assigned to ${event.value}');
    }
  });

  box.put('someKey', 123);
  box.delete('someKey');
}
```

> [!TIP]
> On delete, `event.value` holds the deleted value for regular boxes (`null` for lazy boxes).

If you provide the `key` parameter, you are only notified about changes of the specified key.

```dart
box.watch(key: 'someKey').listen((event) {
    // ...
});
```

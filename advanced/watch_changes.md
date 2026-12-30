# Watch changes

If you want to get notified about changes in a box, you can subscribe to the `Stream` returned by `box.watch()`. Every write and delete operation (`put()`, `putAll()`, `putAt()`, `add()`, `addAll()`, `delete()`, `deleteAll()`, `deleteAt()`, and `clear()`) is broadcast to that stream.

In Flutter apps you can rebuild widgets every time the box changes.

```dart
import 'package:hive_ce/hive_ce.dart';

void main() async {
  final box = await Hive.openBox('watchChangesBox');

  box.watch().listen((event) {
    if (event.deleted) {
      print('${event.key} deleted (was ${event.value})');
    } else {
      print('${event.key} assigned to ${event.value}');
    }
  });

  box.put('someKey', 123);
  box.delete('someKey');
}
```

> [!TIP]
> For non-lazy boxes, `event.value` contains the value that was deleted when `event.deleted` is `true` (for lazy boxes it is `null`).

If you provide the `key` parameter, you are only notified about changes of the specified key.

```dart
box.watch(key: 'someKey').listen((event) {
    // ...
});
```

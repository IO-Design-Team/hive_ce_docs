# Isolates

Hive CE supports concurrent access across multiple isolates through the `IsolatedHive` interface

## The problem

The normal `Hive` interface is not safe to use across multiple isolates. Concurrent writes are almost guaranteed to corrupt box data.

> [!TIP]
> Hive CE will print a warning in most cases when attempting to use `Hive` across multiple isolates

## Examples of multi-isolate usage

You may be using multiple isolates without even realizing it. Here are some common use-cases that result in code running in multiple isolates:

- A Flutter desktop app with multiple windows
- Running background tasks with [flutter_workmanager](https://pub.dev/packages/workmanager), [background_fetch](https://pub.dev/packages/background_fetch), etc
- Push notification processing

## IsolatedHive

`IsolatedHive` allows you to safely interact with boxes in a multi-isolate environment by maintaining its own separate isolate for `Hive` operations

> [!WARNING]
> If you are using `IsolatedHive`, you MUST use it everywhere in place of the normal `Hive` interface

`IsolatedHive` has a very similar API to `Hive`, but there are some key differences:

- Most methods are asynchronous due to isolate communication
- `IsolatedHive` does not support `HiveObject` or `HiveList`
- Compaction uses [`IsolatedCompactionStrategy`](/advanced/compaction.md#isolatedhive) instead of a function callback
- Isolate communication adds overhead to non-lazy reads and bulk writes, though synchronous file I/O in the worker isolate can make individual writes, lazy reads, and compaction faster than `Hive` (see the [benchmarks](https://github.com/IO-Design-Team/hive_ce#benchmarks))

> [!TIP]
> On web, `IsolatedHive` directly calls `Hive` since web does not support isolates

## Usage

```dart
await IsolatedHive.initFlutter();
IsolatedHive.registerAdapters(); // if using generated adapters
final box = await IsolatedHive.openBox('box');
await box.put('key', 'value');
print(await box.get('key')); // reading is async
```

> [!TIP]
> `IsolatedHive` does not have out-of-the-box multi-isolate support in a Dart-only environment. To use it safely across multiple isolates outside Flutter, pass your own `IsolateNameServer` implementation to `IsolatedHive.init(path, isolateNameServer: ...)`.

## Example

See an example of a multi-window Flutter app using `IsolatedHive` [here](https://github.com/Rexios80/hive_ce_multiwindow)

# Compaction

Hive is an append-only data store. When you change or delete a value, the change is written to the end of the box file. Sooner or later, the box file uses more disk space than it should. Hive may automatically "compact" your box at any time to close the "holes" in the file.

It may benefit the start time of your app if you induce compaction manually before you close a box.

```dart
final box = Hive.box('myBox');
await box.compact();
await box.close();
```

You can specify your own rules for automatic compaction. By default, Hive compacts when more than 60 entries have been deleted and deleted entries exceed 15% of total entries. To customize this, pass the `compactionStrategy` parameter when you open a box:

```dart
final box = await Hive.openBox('myBox', compactionStrategy: (entries, deletedEntries) {
  return deletedEntries > 50;
});
```

The `compactionStrategy` above will compact your box when 50 keys have been overridden or deleted.

> [!WARNING]
> **NEVER** access a box from the compaction strategy.

## IsolatedHive

Because functions cannot be reliably sent across isolate boundaries, `IsolatedHive.openBox()` and `IsolatedHive.openLazyBox()` accept an `IsolatedCompactionStrategy` instead of a callback:

```dart
final box = await IsolatedHive.openBox(
  'myBox',
  compactionStrategy: const IsolatedCompactionStrategy.threshold(
    deletedThreshold: 50,
    deletedRatio: 0.15,
  ),
);
```

Available strategies:

- `IsolatedCompactionStrategy.threshold(deletedThreshold: ..., deletedRatio: ...)`: compacts when deleted entries exceed both the count and ratio thresholds
- `IsolatedCompactionStrategy.never()`: disables automatic compaction
- `IsolatedCompactionStrategy.always()`: always compacts when there are deleted entries

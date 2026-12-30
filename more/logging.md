# Logging

Hive CE has a configurable logging system via `HiveLogger`.

```dart
// Configure the overall logging level
// Default: HiveLoggerLevel.debug in debug mode, HiveLoggerLevel.info in release mode
// Available levels: verbose, debug, info, warn, error
HiveLogger.level = HiveLoggerLevel.error;

// Disable individual warnings (all default to true)
HiveLogger.bigIntWarning = false;
HiveLogger.unsafeIsolateWarning = false;
HiveLogger.unmatchedIsolationWarning = false;
HiveLogger.noIsolateNameServerWarning = false;
HiveLogger.crcRecomputeWarning = false;
```

## Warning flags

| Flag                         | Description                                                                                             |
| :--------------------------- | :------------------------------------------------------------------------------------------------------ |
| `bigIntWarning`              | Warns when writing integers `>= 2^53` that lose precision when stored as 64-bit floats.                 |
| `unsafeIsolateWarning`       | Warns when calling `Hive.init()` from a non-main isolate (automatically disabled when running tests).   |
| `unmatchedIsolationWarning`  | Warns when opening a box with `Hive` that was previously opened with `IsolatedHive`.                    |
| `noIsolateNameServerWarning` | Warns when initializing `IsolatedHive` without an `IsolateNameServer`.                                  |
| `crcRecomputeWarning`        | Warns when an encrypted `IsolatedHive` box contains legacy frames requiring CRC recomputation on read.  |

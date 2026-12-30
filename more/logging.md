# Logging

Hive CE has a configurable logging system via `HiveLogger`.

```dart
// Configure the overall logging level (defaults to debug in debug mode, info in release)
HiveLogger.level = HiveLoggerLevel.error;

// Disable individual warnings (all enabled by default)
HiveLogger.unsafeIsolateWarning = false;
```

> [!TIP]
> When using `IsolatedHive`, configure `HiveLogger` before calling `IsolatedHive.init()` or `IsolatedHive.initFlutter()` so the settings are forwarded to the worker isolate.

## Warning flags

| Flag                         | Triggers when                                                                  |
| :--------------------------- | :----------------------------------------------------------------------------- |
| `bigIntWarning`              | Writing integers `>= 2^53` (potential 64-bit float precision loss).            |
| `unsafeIsolateWarning`       | Calling `Hive.init()` from a non-main isolate.                                 |
| `unmatchedIsolationWarning`  | Opening a box with `Hive` that was previously opened with `IsolatedHive`.      |
| `noIsolateNameServerWarning` | Initializing `IsolatedHive` without an `IsolateNameServer`.                    |
| `crcRecomputeWarning`        | Reading legacy encrypted `IsolatedHive` frames that require CRC recomputation. |

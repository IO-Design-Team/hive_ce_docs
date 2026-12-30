# Frequently Asked Questions

## Which platforms does Hive support?

Hive supports all platforms where the Dart VM runs plus browsers. On browsers, IndexedDB is used as a backend.

## When should I use Hive

[When to use Hive](/best-practices/when_to_use_hive.md#when-to-use-hive)

## When should I not use Hive

[When not to use Hive](/best-practices/when_to_use_hive.md#when-not-to-use-hive)

## Where does Hive store my data?

Each box has its own file in the home directory \(the one you set using `Hive.init()`\).

## Does Hive persist data immediately?

Writes are applied in memory immediately while disk writes happen asynchronously in the background. A write can still be lost if the process is killed before its `Future` completes. On the VM, await the write `Future` and call `box.flush()` (or `Hive.flush()` / `IsolatedHive.flush()`) when you need to guarantee data is flushed to disk. `Hive.initFlutter()` and `IsolatedHive.initFlutter()` also flush open boxes automatically when the app transitions to `hidden` or `detached`.

## What happens if my app is killed?

Any pending writes that have not finished flushing to disk may be lost, and an incomplete final entry is automatically truncated on the next open via Hive's built-in integrity checking and crash recovery.

## Why is `box.get()` synchronous? Isn't that slow?

Hive caches all entries by default, so no. If you don't want that, use [lazy boxes](/advanced/lazy_box.md) instead.

## Can I use Hive to store binary data like images?

Yes, but don't store too big images \(a few MB should be fine\).

## Can Hive sync data with a server?

Not out of the box but you can do that yourself quite easily using the `box.toMap()` method and the [change notifier](/advanced/watch_changes.md).

## What type of encryption does Hive use?

AES 256 CBC with PKCS7 padding.

## Do I have to call `Hive.close()`

No, you don't. It might speed up the next start of your app but nothing to worry about.

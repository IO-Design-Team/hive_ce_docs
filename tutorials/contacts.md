# Contacts

[![](https://img.shields.io/badge/author-%40Reprevise-blue)](https://github.com/Reprevise)

Store contacts in a `Box<Contact>` using generated adapters for `Contact` and `Relationship`.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`contacts/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/contacts).

```shell
flutter pub get
flutter run -d chrome
```

Add two contacts, then long-press the first and confirm deletion. Reload the app and check the remaining contact's relationship.

## Generate the adapters

The immutable `Contact` model uses a `Relationship` enum to distinguish friends from family.

[contact.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/contacts/lib/contact.dart ':include :type=code')

List both types in [`@GenerateAdapters`](/custom-objects/generate_adapters.md). The sample includes the generated adapters. If you change the model, run `dart run build_runner build` and keep the updated `hive_adapters.g.yaml` schema in version control.

[hive_adapters.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/contacts/lib/hive/hive_adapters.dart ':include :type=code')

## Add and delete contacts

In [`main.dart`](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/contacts/lib/main.dart), call `Hive.registerAdapters()` after `Hive.initFlutter()` so Hive can read existing contacts when it opens the box.

When the [form](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/contacts/lib/add_contact.dart) returns a contact, `contacts.add()` assigns it an [auto-incrementing key](/basics/auto_increment.md). A `StreamBuilder` listens to `contacts.watch()` and refreshes the list.

Each row gets its key with `contacts.keyAt(index)`. Even if the list changes while the dialog is open, `contacts.delete(key)` still targets the selected contact.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/contacts/lib/main.dart ':include :type=code')

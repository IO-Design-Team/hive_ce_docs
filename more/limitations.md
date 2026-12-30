# Limitations

- Keys have to be 32-bit unsigned integers (`0`–`0xFFFFFFFF`) or UTF-8 strings with a max length of 255 bytes/characters.
- Box names must be ASCII strings with a max length of 255 characters. Since boxes are stored as files in the app directory, avoid characters that are illegal in file names (such as `/%&`).
- The supported integer values include all integers between `-2^53` and `2^53`, and some integers with larger magnitude (use `BigInt` for larger exact integers).
- Objects are not allowed to contain cycles. Hive will not detect them and storing will result in an infinite loop.

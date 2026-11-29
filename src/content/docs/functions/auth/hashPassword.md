---
title: $hashPassword
description: Hashes a password with scrypt and a fresh random salt, using node:crypto only. The returned hash carries its own salt, so $comparePassword only needs the password and the stored hash. Never store plain passwords.
---

Hashes a password with scrypt and a fresh random salt, using node:crypto only. The returned hash carries its own salt, so $comparePassword only needs the password and the stored hash. Never store plain passwords.
## Parameters
| Name       | Description                   | Enforced   | Default Value   |
|------------|-------------------------------|------------|-----------------|
| Password   | The plain password to hash.   | Yes        | None            |
## Example
```eats
$hashPassword[password]
```

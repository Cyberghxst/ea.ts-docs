---
title: $comparePassword
description: Checks a plain password against a hash created by $hashPassword, using a constant-time comparison. Returns "true" when they match, "false" otherwise.
---

Checks a plain password against a hash created by $hashPassword, using a constant-time comparison. Returns "true" when they match, "false" otherwise.
## Parameters
| Name       | Description                                             | Enforced   | Default Value   |
|------------|---------------------------------------------------------|------------|-----------------|
| Password   | The plain password to check.                            | Yes        | None            |
| Hash       | The hash created by $hashPassword to compare against.   | Yes        | None            |
## Example
```eats
$comparePassword[password;hash]
```

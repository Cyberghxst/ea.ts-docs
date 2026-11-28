---
title: $jwtVerify
description: Verifies a HS256 JSON Web Token signature and expiration with the given secret, and returns its payload as a JSON string. Throws an error when the token is malformed, the signature does not match, or the token is expired.
---

Verifies a HS256 JSON Web Token signature and expiration with the given secret, and returns its payload as a JSON string. Throws an error when the token is malformed, the signature does not match, or the token is expired.
## Parameters
| Name     | Description                             | Enforced   | Default Value   |
|----------|-----------------------------------------|------------|-----------------|
| Token    | The JSON Web Token to verify.           | Yes        | None            |
| Secret   | The secret the token was signed with.   | Yes        | None            |
## Example
```eats
$jwtVerify[token;secret]
```

---
title: $jwtSign
description: Signs a JSON payload into a HS256 JSON Web Token. The token is signed with node:crypto, no extra dependencies are needed.
---

Signs a JSON payload into a HS256 JSON Web Token. The token is signed with node:crypto, no extra dependencies are needed.
## Parameters
| Name         | Description                                                                                                    | Enforced   | Default Value   |
|--------------|----------------------------------------------------------------------------------------------------------------|------------|-----------------|
| Payload      | The JSON object to sign, for example {"id":1,"role":"admin"}.                                                  | Yes        | None            |
| Secret       | The secret used to sign the token. Keep it in an environment variable, for example $env[JWT_SECRET;true].      | Yes        | None            |
| Expires In   | How long the token stays valid: seconds as a number, or a duration like "15m", "1h", "7d". Defaults to "1h".   | No         | 1h              |
## Example
```eats
$jwtSign[payload;secret;expiresIn?]
```

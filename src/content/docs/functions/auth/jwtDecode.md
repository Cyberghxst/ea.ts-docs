---
title: $jwtDecode
description: Decodes a JSON Web Token payload without verifying its signature, and returns it as a JSON string. Only use this when the signature was already verified with $jwtVerify, or for inspecting a token.
---

Decodes a JSON Web Token payload without verifying its signature, and returns it as a JSON string. Only use this when the signature was already verified with $jwtVerify, or for inspecting a token.
## Parameters
| Name    | Description                     | Enforced   | Default Value   |
|---------|---------------------------------|------------|-----------------|
| Token   | The JSON Web Token to decode.   | Yes        | None            |
## Example
```eats
$jwtDecode[token]
```

---
title: $oldReply
description: Replies the HTTP request using easy-api.ts v2 syntax.
---

Replies the HTTP request using easy-api.ts v2 syntax.
## Parameters
| Name          | Description                                                                  | Enforced   | Default Value   |
|---------------|------------------------------------------------------------------------------|------------|-----------------|
| Status Code   | The HTTP status code for the response.                                       | Yes        | None            |
| Type          | The type of the response body (e.g., json, file, redirect, other, canvas).   | Yes        | None            |
| Body          | The content to be sent in the response body.                                 | Yes        | None            |
## Function Aliases
- $oldSend
- $oldResponse
## Example
```eats
$oldReply[statusCode;type;body]
```

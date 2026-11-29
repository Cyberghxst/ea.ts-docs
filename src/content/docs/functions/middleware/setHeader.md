---
title: $setHeader
description: Sets a response header. The header is applied to the reply right away, so call it before $reply. For cookies use $setCookie instead, it handles multiple cookies for you.
---

Sets a response header. The header is applied to the reply right away, so call it before $reply. For cookies use $setCookie instead, it handles multiple cookies for you.
## Parameters
| Name    | Description                                                   | Enforced   | Default Value   |
|---------|---------------------------------------------------------------|------------|-----------------|
| Name    | The header name, for example "X-Custom" or "Cache-Control".   | Yes        | None            |
| Value   | The header value.                                             | Yes        | None            |
## Example
```eats
$setHeader[name;value]
```

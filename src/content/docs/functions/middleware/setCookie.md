---
title: $setCookie
description: Sets a response cookie. Calling it twice sets two cookies, it never overwrites the previous ones. Options is a JSON object like {"maxAge":3600,"httpOnly":true}; path defaults to "/", httpOnly to true and sameSite to "Lax".
---

Sets a response cookie. Calling it twice sets two cookies, it never overwrites the previous ones. Options is a JSON object like {"maxAge":3600,"httpOnly":true}; path defaults to "/", httpOnly to true and sameSite to "Lax".
## Parameters
| Name      | Description                                                                                                                                   | Enforced   | Default Value   |
|-----------|-----------------------------------------------------------------------------------------------------------------------------------------------|------------|-----------------|
| Name      | The cookie name.                                                                                                                              | Yes        | None            |
| Value     | The cookie value.                                                                                                                             | Yes        | None            |
| Options   | Optional JSON object: maxAge in seconds, expires as a date string, path, domain, httpOnly, secure and sameSite ("Lax", "Strict" or "None").   | No         | None            |
## Example
```eats
$setCookie[name;value;options?]
```

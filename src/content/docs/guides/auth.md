---
title: Authentication
description: Protect routes with passwords, JSON Web Tokens, headers and cookies.
---

# Authentication

The `auth` and `middleware` functions cover the whole login flow: hash a password when a user registers, check it when they log in, issue a signed token, and send it back as a header or an `HttpOnly` cookie.

## Passwords

Never store plain passwords. Hash them with `$hashPassword` when the user registers, and check the attempt with `$comparePassword` when they log in. A hash carries its own salt, so the stored value is all `$comparePassword` needs.

```eats
$setVar[hash;$hashPassword[hunter2]]
```

```eats
$stmt[
    $if[$comparePassword[hunter2;$getVar[hash]]==true;
        Password matches.
    ]

    $else[
        Wrong password.
    ]
]
```

`$comparePassword` returns `"true"` or `"false"`, and the comparison runs in constant time.

## JSON Web Tokens

Once the password matches, issue a token with `$jwtSign`. It signs a JSON payload with HS256 using `node:crypto`, so no extra dependency is needed. Keep the secret in an environment variable, never in the code.

```eats
$reply[$jwtSign[{"id":1,"role":"admin"};$env[JWT_SECRET;true];1h]]
```

The third field is how long the token stays valid: seconds as a number, or a duration like `"15m"`, `"1h"`, `"7d"`. It defaults to `"1h"`. The token carries the `iat` and `exp` claims.

A protected route verifies the token with `$jwtVerify`, which returns the payload as a JSON string, or throws when the token is malformed, the signature does not match, or the token is expired.

```eats
$setVar[payload;$jwtVerify[$stringReplace[$header[authorization];Bearer ;];$env[JWT_SECRET;true]]]
$reply[$getVar[payload]]
```

`$jwtDecode` decodes the payload without verifying the signature. Only use it when the signature was already verified with `$jwtVerify`, or for inspecting a token.

## Headers and cookies

Use `$setHeader` for response headers, and `$setCookie` for cookies. Both run before `$reply`.

```eats
$setHeader[X-Powered-By;easy-api.ts]
$setHeader[Cache-Control;no-store]
$reply[hello]
```

A login route can send the token as an `HttpOnly` cookie instead of in the body, so JavaScript on the page cannot read it:

```eats
$setCookie[session;$jwtSign[{"id":1};$env[JWT_SECRET;true];1h];{"maxAge":3600,"httpOnly":true}]
$reply[logged in]
```

Calling `$setCookie` twice sets two cookies, it never overwrites the first one. `SameSite` defaults to `"Lax"`, and `SameSite=None` forces `Secure` because browsers reject it otherwise.

## Putting it together

A minimal login route: check the password, issue a token, send it as a cookie.

```eats
$stmt[
    $if[$comparePassword[hunter2;$getVar[hash]]==true;
        $setCookie[session;$jwtSign[{"id":1,"role":"admin"};$env[JWT_SECRET;true];1h];{"maxAge":3600,"httpOnly":true}]
        $reply[logged in]
    ]

    $else[
        $reply[
            $setCode[401]
            $setType[other]
            $setBody[invalid credentials]
        ]
    ]
]
```

And a protected route that only answers when the token verifies:

```eats
$setVar[payload;$jwtVerify[$stringReplace[$header[authorization];Bearer ;];$env[JWT_SECRET;true]]]
$reply[$getVar[payload]]
```

When the token is missing or invalid, `$jwtVerify` throws and the route answers `500`. To answer `401` instead, wrap the verification in `$try`.

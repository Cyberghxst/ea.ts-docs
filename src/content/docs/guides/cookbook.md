---
title: Cookbook
description: Copy-paste recipes for rank card images, pagination, rate limiting and JSON APIs.
---

# Cookbook

Short recipes for things every API ends up needing. Each one is a complete route you can paste into `index.js`, and every recipe was run against v3.

## Two rules that shape these recipes

- `$setCode`, `$setType` and `$setBody` only exist **inside `$reply[...]`**, and `$setBody` needs `$setType` first. A `$setCode` outside `$reply` answers "is not a function".
- `$else` only exists **inside `$stmt[...]`**, and one `$stmt` holds one `$if` / `$elseif` / `$else` chain. `$if` on its own works anywhere.

## Rank card image

Draw a card with the canvas functions and send it as a PNG. Everything that draws only exists inside `$createCanvas`, and `$setDimensions` has to come first — it creates the canvas the other functions draw on.

```eats
$createCanvas[
    $setDimensions[800;250]
    $color[#1a1a2e]
    $drawRect[0;0;800;250]
    $font[48px;Arial;bold]
    $color[#ffffff]
    $drawText[1. Jeff;40;40;400;60]
    $font[24px;Arial]
    $color[#e94560]
    $drawText[1240 points;40;120;400;40]
]
$oldReply[200;canvas;rank]
```

`$oldReply[200;canvas]` sends the canvas as `image/png`. The third field is ignored for canvas replies — the image comes from the canvas itself, not from the text.

## Paginated list

Read the page and the page size from the query string, then collect that slice of an array with `$while`. `$query` answers `null` when the parameter is missing, so the two `$if`s fill in the defaults.

```eats
$arrayCreate[items;apple,banana,cherry,date,elderberry,fig,grape,kiwi]
$set[page;$query[page]]
$set[size;$query[size]]
$if[$get[page]==null;
    $set[page;1]
]
$if[$get[size]==null;
    $set[size;3]
]
$set[start;$calculate[($get[page]-1)*$get[size]+1]]
$set[end;$calculate[$get[start]+$get[size]-1]]
$set[i;$get[start]]
$reply[
    $while[$get[i]<=$get[end] && $get[i]<=$arrayLength[items];
        $arrayAt[items;$get[i]]
        $set[i;$calculate[$get[i]+1]]
    ]
]
```

`GET /items` answers `apple,banana,cherry`, `GET /items?page=2&size=3` answers `date,elderberry,fig`, and `GET /items?page=3&size=3` answers `grape,kiwi`. Two details worth knowing: `$arrayAt` counts from 1, not 0, and the blank lines in the answer come from the line breaks in the code — the text around the calls is part of the output.

## Rate limiting

Allow one request per second per IP. The last request time is stored in the database under a key made from the IP, so it survives across requests. A project created with `eats create` already has the database file this needs.

```eats
$set[now;$dateNow]
$set[allowed;true]
$if[$hasVar[rl_$ip]==true;
    $set[last;$getVar[rl_$ip]]
    $if[$calculate[$get[now]-$get[last]]<1000;
        $set[allowed;false]
    ]
]
$stmt[
    $if[$get[allowed]==true;
        $setVar[rl_$ip;$get[now]]
        $reply[Welcome!]
    ]
    $else[
        $reply[
            $setCode[429]
            $setType[other]
            $setBody[Too many requests. Try again in a second.]
        ]
    ]
]
```

The first request answers `Welcome!`, a second one within the same second answers `429 Too many requests. Try again in a second.`, and after a second it passes again. The check runs as a plain `$if` first because the `$stmt` below can only hold one chain — the `$else` there belongs to the allow/deny `$if`.

## JSON API

Read the request body with `$body` and answer it back as JSON. An empty body answers `400` instead.

```eats
$stmt[
    $if[$body=={};
        $reply[
            $setCode[400]
            $setType[other]
            $setBody[Send a JSON body.]
        ]
    ]
    $else[
        $reply[
            $setType[json]
            $setBody[$body]
        ]
    ]
]
```

`POST /echo` with `{"name":"Jeff"}` answers the same JSON with `Content-Type: application/json`. `$body` returns the whole body as a JSON string, so this recipe echoes it as-is — reading single fields out of it needs a `$jsonParse` function, which v3 does not have yet.

## What v3 cannot do yet

- **File uploads.** There is no multipart support, so an upload route needs a future `$upload` function. `$body` only sees JSON and form bodies.
- **Reading JSON fields.** Without `$jsonParse`, a route can pass a JSON body through but cannot pick fields out of it.

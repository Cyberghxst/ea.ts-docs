---
title: Migration from v2 to v3
description: What changed between v2 and v3 and how to update your setup, routes and functions.
---

# Migration from v2 to v3

v3 is a major rewrite: a new engine, a new reply system and 274 functions instead of 102. Most route code needs small edits, and this guide covers all of them.

## Setup

Install the same package, now at 3.x:

```bash
npm install easy-api.ts
```

- **Node 20 or newer.** v3 runs on Fastify 5, which needs Node 20+. v2 ran on Express 4 and worked on Node 18.
- **The port moves out of the constructor.** v2 needed the port up front; v3 takes it in `connect()`:

```js
// v2
const api = new API({ port: 3000 });
api.connect();

// v3
const api = new API({});
api.connect({ host: "localhost", port: 3000 });
```

- **Options renamed.** The constructor takes a different shape:

| v2 | v3 |
| --- | --- |
| `reverseReading` | `reverse` |
| `ignore: [...]` | `omitFunctions: [...]` |
| `database: { enabled, type, mongoUrl }` | `databaseOptions: { disableDefault }` |
| `spaces` | removed |
| — | `dots: true` (colon syntax `$fn:[]`) |
| — | `addons`, `priority` |

- **Databases.** The Mongo, Replit and quick.db drivers are gone. v3 keeps the built-in database, and `databaseOptions` also takes `overrideDatabaseWith` and `customOptions` if you want to bring your own. `databaseOptions: { disableDefault: true }` turns the database off entirely.
- **Build output.** The compiled code moved from `dist/` to `lib/` (`lib/main.js`). The `eats` CLI is new in v3.
- **The 404 handler.** `api.set404(code)` is now `api.setNotFoundHandler(code)`. `api.setSpaces(n)` is gone — it was already deprecated in v2.

## Routes

v2 routes were GET-only and registered through `api.routes`:

```js
// v2
api.routes.add({ path: "/hello", code: `$send[200;json;{"hello":"world"}]` });
api.routes.load("./routes");
```

v3 routes declare their method and live on the API itself:

```js
// v3
api.route({ method: "get", url: "/hello", code: `$reply[$setType[json]$setBody[{"hello":"world"}]]` });
api.load("./routes");
```

`api.load(dir)` also loads event files, not just routes.

## Replies: $send is gone

v2 answered with one call that carried the status, the type and the body:

```eats
$send[200;json;{"hello":"world"}]
```

v3 splits that into three calls inside `$reply`:

```eats
$reply[
    $setCode[200]
    $setType[json]
    $setBody[{"hello":"world"}]
]
```

`$setCode`, `$setType` and `$setBody` only exist inside `$reply[...]`, and `$setBody` needs `$setType` first. The types map directly, with two exceptions:

- `safe` has no equivalent. It sent an object built earlier in the route; in v3, send the JSON yourself with `$setType[json]` and `$setBody`.
- Canvas answers are always PNG in v3. v2 let `$send` take a fourth field with the image format; v3 answers with `$oldReply[200;canvas]` or `$reply[$setType[canvas]...]`.

`$redirect[path]` is gone too. Redirects are a reply type now:

```eats
$reply[
    $setCode[302]
    $setType[redirect]
    $setBody[/new-path]
]
```

## Conditions: $if loses its inline else

v2 took the else branch as a third field:

```eats
$if[condition;then;else]
```

v3 puts the branches in a `$stmt`, with `$else` as its own block:

```eats
$stmt[
    $if[condition;
        then
    ]
    $else[
        else
    ]
]
```

`$condition` itself is unchanged.

## Renamed functions

| v2 | v3 | Notes |
| --- | --- | --- |
| `$getData[key]` | `$body` | Returns the whole body as a string. There is no key lookup on it yet. |
| `$getHeader[key]` | `$header[key]` | |
| `$getPath[param]` | `$path[name]` | |
| `$getQuery[param]` | `$query[param]` | |
| `$getObjectKey[varname;key]` | `$objectProperty[name;path?]` | |
| `$setObjectKey[varname;key;value]` | `$objectSet[name;path;value]` | |
| `$getRoute[path;keys]` | `$routeData[route;property]` | Reads a property of a named route. |
| `$math[operation]` | `$calculate[expression]` | |
| `$charCount[text]` | `$stringLength[text]` | |
| `$endsWith[text;match]` | `$stringEndsWith[text;word]` | |
| `$startsWith[text;match]` | `$stringStartsWith[text;word]` | |
| `$hasText[string;...elements]` | `$stringIncludes[text;word]` | Takes one word now, not several. |
| `$repeat[text;times]` | `$stringRepeat[text;times]` | |
| `$replaceText[text;sample;target]` | `$stringReplace[text;match;replacer?]` | |
| `$replaceRegexp[text;regexp;flag;target]` | `$stringReplaceRegex[text;regex;replacer?]` | The flag field is gone. |
| `$slice[text;from;to?]` | `$stringSlice[text;from;to?]` | |
| `$trim[text]` | `$stringTrim[text]` | |
| `$var[name;value]` | `$set[name;value]` | |
| `$sleep[ms]` | `$wait[ms]` | |
| `$timeout[ms;code]` | `$setTimeout[name;time;code]` | Now named, and no longer tied to the route. |
| `$request[link;config?;...headers?]` | `$httpRequest[URL;config?]` | Headers now go in the config JSON, not as extra fields. |
| `$appendFile[path;content]` | `$appendContent[path;content]` | |
| `$split[text;separator]` | `$arrayCreate[name;text;separator]` | |
| `$root[...files]` | `$pathJoin[$cwd;...files]` | |
| `$isArray[var]` | `$typeof[$get[var]]==array` | |
| `$isObject[var]` | `$typeof[$get[var]]==object` | |
| `$send[status;type;body]` | `$reply[$setCode[status]$setType[type]$setBody[body]]` | See [Replies](#replies-send-is-gone). |

## Removed with no direct equivalent

- `$arrayEvery`, `$arraySome`, `$arrayFind`, `$arrayFill`, `$arrayReverse`, `$arraySlice`. v3 keeps `$arrayFindIndex` and adds `$arrayCreate`, `$arrayDelete` and `$arrayExists`.
- `$date[type]`. Use the `$date*` family instead: `$dateNow`, `$dateDay`, `$dateLocaleString`, `$dateISOString` and the rest.
- `$fixed[number;fix?]`. `$round` and `$truncate` cover part of it, but neither takes a decimal count.
- `$parseTime[ms;long?]`. No equivalent yet.
- `$random[...items]`. Pick from an array with `$arrayAt` and `$randomNumber` instead: `$arrayAt[items;$randomNumber[1;$arrayLength[items]]]`.
- `$escape[text]`. Gone. The `%...%` escapers in v3 are for code, not text.
- `$abbreviateNumber[number;decimals?]`. Gone.

## What you gain

- 274 functions instead of 102: JWT and password auth, `$setHeader` and `$setCookie`, promises (`$async`, `$promiseAll`, `$allSettled`), buffers, objects, canvas gradients and more.
- Any HTTP method per route, not just GET.
- The `eats` CLI to scaffold a project.
- The colon syntax with `dots: true`, and `$stmt` chains for conditions.

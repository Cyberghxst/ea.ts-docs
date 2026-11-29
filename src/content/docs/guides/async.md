---
title: Async Tasks
description: Run code in parallel with $async, $loadAsyncTask and the $promise combinators.
---

# Async Tasks

Some work is slow: HTTP requests, database queries, anything that waits on another service. The `promise` functions let a route run that work in parallel instead of one thing at a time: load named tasks, then await them together inside `$async`.

## Loading tasks

Define a task with `$loadAsyncTask`. It takes a name and the code to run for it. The code is stored as-is and only runs when a combinator awaits the task, so loading a task does no work yet.

```eats
$loadAsyncTask[user;
    $httpRequest[https://jsonplaceholder.typicode.com/users/1]
    $httpResult[%default%]
]
```

`$httpRequest` stores the response instead of returning it, so the task ends with `$httpResult[%default%]` to return the whole body as JSON. A task can hold any code, not just requests.

## $async

`$async` is the scope where the `$promise` combinators exist. It awaits its code and returns the result, so a `$reply` inside it reaches the client.

```eats
$async[
    $reply[$promiseAll[user;posts]]
]
```

The combinators only exist inside `$async[...]` — at route level they answer "is not a function".

Each task runs in its own copy of the route's variables: a `$set` inside a task never leaks into another task or into the route. They still share the reply object, so `$reply` inside a task works.

## Waiting for all of them

`$promiseAll` waits for every task and joins the results with `,`:

```eats
$loadAsyncTask[a;$wait[300ms]A]
$loadAsyncTask[b;$wait[100ms]B]

$async[
    $reply[$promiseAll[a;b]]
]
```

Both tasks run at the same time, so the route takes about as long as the slowest one, not the sum of both. To join with a different separator, put it first — as long as it is not a task name:

```eats
$async[
    $reply[$promiseAll[-;a;b]]
]
```

If every field names a loaded task, the separator defaults to `,`.

## The first one wins

`$promiseAny` returns the first task that succeeds, and `$promiseRace` returns the first task that settles, success or failure:

```eats
$loadAsyncTask[slow;$wait[300ms]slow]
$loadAsyncTask[fast;$wait[100ms]fast]

$async[
    $reply[$promiseRace[slow;fast]]
]
```

This answers `fast`. `$promiseAny` is the one to reach for when several tasks can answer the same question and any of them will do — it keeps waiting if the first one fails, and only throws when every task fails.

## Tolerating failures

`$allSettled` never throws for a failed task: it returns one JSON object per task, with its name, status, and value or reason:

```eats
$async[
    $reply[$allSettled[user;posts]]
]
```

A fulfilled task comes back as `{"name":"user","status":"fulfilled","value":"{...}"}`, a failed one as `{"name":"posts","status":"rejected","reason":"..."}`. The same separator rule as `$promiseAll` applies.

## Waiting for one task

`$await` runs a single task and returns its result:

```eats
$async[
    $reply[$await[user]]
]
```

## Errors

Awaiting a task that was never loaded throws a clear error naming it:

```eats
Async task "user" does not exist. Load it first with $loadAsyncTask.
```

A task that fails — a request to a dead host, a bad token — throws inside `$async` and the route answers `500`, unless it is awaited with `$allSettled` or wrapped in `$try`.

## Putting it together

Fetch a user and their posts in parallel, and answer with both:

```eats
$loadAsyncTask[user;
    $httpRequest[https://jsonplaceholder.typicode.com/users/1]
    $httpResult[%default%]
]
$loadAsyncTask[posts;
    $httpRequest[https://jsonplaceholder.typicode.com/posts?userId=1]
    $httpResult[%default%]
]

$async[
    $reply[$promiseAll[user;posts]]
]
```

The two requests run at the same time, and the route answers once both are back.

---
title: $promiseAll
description: Waits for all promises to resolve and returns an array of their results.
---

Waits for all promises to resolve and returns an array of their results.
:::danger
**$promiseAll** is only usable inside **$async**.
:::
## Parameters
| Name         | Description                                                                                                                                 | Enforced   | Default Value   |
|--------------|---------------------------------------------------------------------------------------------------------------------------------------------|------------|-----------------|
| Separator    | The separator to use when joining the results. Optional: when the first field names a loaded task, every field is a task and "," is used.   | No         | ,               |
| Task Names   | An array of asynchronous tasks to wait for.                                                                                                 | Yes        | None            |

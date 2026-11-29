---
title: $allSettled
description: Waits for all promises to settle and returns each result as a JSON object with its task name, status and value or reason.
---

Waits for all promises to settle and returns each result as a JSON object with its task name, status and value or reason.
:::danger
**$allSettled** is only usable inside **$async**.
:::
## Parameters
| Name         | Description                                                                                                                                 | Enforced   | Default Value   |
|--------------|---------------------------------------------------------------------------------------------------------------------------------------------|------------|-----------------|
| Separator    | The separator to use when joining the results. Optional: when the first field names a loaded task, every field is a task and "," is used.   | No         | ,               |
| Task Names   | An array of asynchronous tasks to wait for.                                                                                                 | Yes        | None            |

#!/usr/bin/env python3
"""Convert easy-api.ts genmeta md files into ea.ts-docs Starlight pages.

The function pages in this repo are generated from the package's own
`md/` output (produced by the package build's `genmeta.js`), converted to
the Starlight format this repo uses:
  - frontmatter with title + description
  - description paragraph (genmeta text)
  - :::danger callouts kept as-is (genmeta already emits them)
  - Parameters table with "Enforced" instead of "Required", plain
    defaults (no backticks), plain dash separator row
  - "## Aliases Available" renamed to "## Function Aliases"
  - "## Example" added from `usage` when genmeta has none

Usage (run from the repo root):

    python3 scripts/generate-function-docs.py <FunctionName> [...] \\
        --package-md <path-to-easy-api.ts-md-dir>

Options:
  --package-md   Path to the package's md/ directory (required).
  --package-src  Path to the package's src/ directory, used to read each
                 function's `usage` string. Defaults to <package-md>/../src.
  --docs-dir     Where to write the pages. Defaults to
                 ./src/content/docs/functions.

Example:

    python3 scripts/generate-function-docs.py jwtSign setHeader \\
        --package-md ../easy-api.ts/md
"""
import argparse
import os
import re
import sys


def find_usage(func_name, src_dir):
    """Find `usage = '...'` in the function's class file."""
    for root, _dirs, files in os.walk(src_dir):
        for f in files:
            if not f.endswith(".ts"):
                continue
            path = os.path.join(root, f)
            with open(path, encoding="utf-8") as fh:
                text = fh.read()
            if re.search(rf"name = '\${func_name}'", text):
                m = re.search(r"usage = '([^']+)'", text)
                if m:
                    return m.group(1)
                return None
    return None


def re_pad_table(lines):
    """Re-pad a markdown table's columns to equal width."""
    rows = []
    for line in lines:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        rows.append(cells)
    widths = [max(len(r[i]) for r in rows) for i in range(len(rows[0]))]
    out = []
    for i, cells in enumerate(rows):
        if i == 1:  # separator row
            out.append("|" + "|".join("-" * (w + 2) for w in widths) + "|")
        else:
            padded = " | ".join(c.ljust(w) for c, w in zip(cells, widths))
            out.append("| " + padded + " |")
    return out


def convert(func_name, md_dir, src_dir, docs_dir):
    md_path = os.path.join(md_dir, func_name + ".md")
    if not os.path.exists(md_path):
        print(f"SKIP {func_name}: no {md_path}")
        return False
    with open(md_path, encoding="utf-8") as fh:
        text = fh.read()

    lines = text.splitlines()
    # description: first non-empty line after the "# $name" title
    title_idx = next(i for i, l in enumerate(lines) if l.startswith("# "))
    name = lines[title_idx][2:].strip()
    desc = ""
    body_start = title_idx + 1
    for i in range(title_idx + 1, len(lines)):
        if lines[i].strip():
            desc = lines[i].strip()
            body_start = i
            break

    # body = everything from the description line onward, minus the title
    body_lines = lines[body_start:]
    out_lines = ["---", f"title: {name}", f"description: {desc}", "---", ""]
    i = 0
    has_example = any(l.startswith("## Example") for l in body_lines)
    while i < len(body_lines):
        line = body_lines[i]
        if line.startswith("## Aliases Available"):
            out_lines.append("## Function Aliases")
            i += 1
            continue
        if line.startswith("|") and "Required" in line and "Default Value" in line:
            # collect the whole table
            table = [line.replace("Required", "Enforced")]
            i += 1
            while i < len(body_lines) and body_lines[i].startswith("|"):
                row = body_lines[i]
                if "---" in row:
                    table.append(row)  # separator, re-padded below
                else:
                    cells = [c.strip() for c in row.strip().strip("|").split("|")]
                    # strip backticks from the Default Value column only
                    if len(cells) >= 4:
                        cells[3] = cells[3].strip("`")
                    table.append("| " + " | ".join(cells) + " |")
                i += 1
            out_lines.extend(re_pad_table(table))
            continue
        out_lines.append(line)
        i += 1

    if not has_example:
        usage = find_usage(func_name, src_dir)
        if usage:
            out_lines.append("## Example")
            out_lines.append("```eats")
            out_lines.append(usage)
            out_lines.append("```")

    # Existing docs pages keep no blank lines between sections: drop the
    # extra blank lines genmeta leaves after the description.
    head, body = out_lines[:5], out_lines[5:]
    body = [l for l in body if l.strip() != ""]

    dest = os.path.join(docs_dir, func_name + ".md")
    os.makedirs(docs_dir, exist_ok=True)
    with open(dest, "w", encoding="utf-8") as fh:
        fh.write("\n".join(head + body).rstrip() + "\n")
    print(f"wrote {dest}")
    return True


def main():
    parser = argparse.ArgumentParser(
        description="Generate ea.ts-docs function pages from easy-api.ts genmeta md files."
    )
    parser.add_argument("functions", nargs="+", help="Function names, without the $ (e.g. jwtSign setHeader)")
    parser.add_argument("--package-md", required=True, help="Path to the package's md/ directory")
    parser.add_argument("--package-src", default=None, help="Path to the package's src/ directory (default: <package-md>/../src)")
    parser.add_argument("--docs-dir", default="./src/content/docs/functions", help="Where to write the pages")
    args = parser.parse_args()

    md_dir = os.path.abspath(args.package_md)
    src_dir = os.path.abspath(args.package_src) if args.package_src else os.path.join(os.path.dirname(md_dir), "src")
    docs_dir = os.path.abspath(args.docs_dir)

    ok = True
    for func in args.functions:
        if not convert(func, md_dir, src_dir, docs_dir):
            ok = False
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()

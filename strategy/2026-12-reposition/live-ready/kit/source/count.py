#!/usr/bin/env python3
"""Fills character counts in the kit's Markdown so no count is typed by hand.

  {{n:L}}  in a table row  -> length of that row's first cell, checked against limit L
  {{c:L}}  on the line after a fenced block -> length of the block's text, checked against L
  {{x:L}}  same, but each URL counts as 23 (how X counts links)

Already-filled counts are recomputed on every run (they carry a hidden marker).
Usage: python3 count.py ../*.md      (exit code 1 if anything is over its limit)
"""
import re, sys

URL = re.compile(r"https?://\S+")
over = []

def fmt(n, L, tag):
    ok = "OK" if n <= L else "OVER"
    if ok == "OVER":
        over.append((tag, n, L))
    return f"{n}/{L} {ok}"

def run(path):
    lines = open(path, encoding="utf-8").read().split("\n")
    out, block, in_block = [], [], False
    for line in lines:
        if line.startswith("```"):
            in_block = not in_block
            if in_block:
                block = []
            out.append(line)
            continue
        if in_block:
            block.append(line)
            out.append(line)
            continue
        m = re.search(r"\{\{([cx]):(\d+)\}\}|<!--k:([cx]):(\d+)-->[^<\n]*", line)
        if m:
            kind = m.group(1) or m.group(3); L = int(m.group(2) or m.group(4))
            text = "\n".join(block)
            n = len(URL.sub("x" * 23, text)) if kind == "x" else len(text)
            line = line[:m.start()] + f"<!--k:{kind}:{L}-->Characters: {fmt(n, L, path + ': ' + text[:40])}" + line[m.end():]
        if line.startswith("|"):
            m = re.search(r"\{\{n:(\d+)\}\}|<!--k:n:(\d+)-->\S+ (OK|OVER)", line)
            if m:
                L = int(m.group(1) or m.group(2))
                first = line.split("|")[1].strip()
                line = line[:m.start()] + f"<!--k:n:{L}-->{fmt(len(first), L, path + ': ' + first)}" + line[m.end():]
        out.append(line)
    open(path, "w", encoding="utf-8").write("\n".join(out))

for p in sys.argv[1:]:
    run(p)
for tag, n, L in over:
    print(f"OVER LIMIT: {n}/{L}  {tag}")
print("checked", len(sys.argv) - 1, "files;", len(over), "over limit")
sys.exit(1 if over else 0)

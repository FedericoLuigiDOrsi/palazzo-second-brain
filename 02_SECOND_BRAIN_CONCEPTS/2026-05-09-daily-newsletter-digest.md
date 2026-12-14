# Daily Newsletter Digest Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the end-to-end pipeline that pulls Substack RSS feeds daily, archives raw posts under `/Reference/newsletters/`, and writes a gap-aware digest to `/Inbox/` via Claude Code skill triggered by macOS launchd.

**Architecture:** Two-layer ingestion (raw archive + aggregated digest). Python helper (`fetch.py`) handles RSS fetch + state-based filtering and writes raw notes; a Claude Code skill (`daily-newsletter-digest`) orchestrates the pipeline, performs gap detection against the vault index, writes the daily digest, and updates state. launchd schedules the skill at 07:00 with catch-up on boot.

**Tech Stack:** Python 3.13, `feedparser`, `pyyaml`, Claude Code CLI (Sonnet 4.6), macOS launchd, Obsidian vault filesystem (`.md` files).

**Spec reference:** [`docs/superpowers/specs/2026-05-09-daily-newsletter-digest-design.md`](../specs/2026-05-09-daily-newsletter-digest-design.md)

---

## File Structure

**New files:**
- `Reference/newsletters/feeds.yaml` — user-editable config (Substack feed list)
- `Reference/newsletters/fetch.py` — Python orchestrator: read config + state, pull feeds, write raw archive notes, output JSON
- `Reference/newsletters/test_fetch.py` — pytest test file for `fetch.py`
- `Reference/newsletters/.state.json` — runtime artifact, created by `fetch.py`, gitignored
- `~/.claude/skills/daily-newsletter-digest/SKILL.md` — skill orchestrator (Bash → Read vault → Write digest → Edit state/log)
- `~/Library/LaunchAgents/com.example.newsletter-digest.plist` — launchd schedule

**Modified files:**
- `.gitignore` — add `.state.json`, `.newsletter-digest.log`, `__pycache__/`, `.pytest_cache/` under `Reference/newsletters/`

**Runtime-created (no task needed):**
- `Reference/newsletters/<slug>/<YYYY-MM-DD>-<post-slug>.md` — raw archive notes
- `Inbox/<YYYY-MM-DD>-daily-digest.md` — daily digest output

Each file has one responsibility: `fetch.py` only handles RSS + filesystem writes for raw archive (no LLM calls); `SKILL.md` only handles vault reads + LLM call + digest write + state update. The Python script is fully testable in isolation; the skill is orchestration only.

---

## Task 1: Setup directory, dependencies, and gitignore

**Files:**
- Create: `Reference/newsletters/` (directory)
- Modify: `.gitignore`

- [ ] **Step 1: Create the directory**

```bash
mkdir -p "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters"
```

- [ ] **Step 2: Install Python dependencies**

```bash
python3 -m pip install --user feedparser pyyaml pytest
```

Expected: successful install. Verify:
```bash
python3 -c "import feedparser, yaml; print(feedparser.__version__, yaml.__version__)"
```

- [ ] **Step 3: Update `.gitignore`**

Append to `/Users/[USERNAME]/Desktop/Second Brain/.gitignore`:

```gitignore

# Newsletter digest pipeline
Reference/newsletters/.state.json
Log/.newsletter-digest.log
Reference/newsletters/__pycache__/
Reference/newsletters/.pytest_cache/
```

- [ ] **Step 4: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add .gitignore
git commit -m "chore: gitignore for newsletter digest pipeline"
```

---

## Task 2: Create `feeds.yaml` config with seed feeds

**Files:**
- Create: `Reference/newsletters/feeds.yaml`

- [ ] **Step 1: Write the config file**

Create `/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/feeds.yaml`:

```yaml
feeds:
  - name: "Latent Space"
    slug: latent-space
    url: "https://www.latent.space/feed"
    domain: ai
    priority: high
  - name: "Lenny's Newsletter"
    slug: lennys
    url: "https://www.lennysnewsletter.com/feed"
    domain: business
    priority: medium

defaults:
  max_posts_per_feed_per_run: 3
  fetch_timeout_seconds: 10
  archive_full_text: true
```

- [ ] **Step 2: Verify YAML parses**

```bash
python3 -c "import yaml; print(yaml.safe_load(open('/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/feeds.yaml')))"
```

Expected: dict with `feeds` (list of 2) and `defaults`.

- [ ] **Step 3: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/feeds.yaml
git commit -m "feat: seed feeds.yaml with Latent Space and Lenny's"
```

---

## Task 3: `fetch.py` — config + state loading (TDD)

**Files:**
- Create: `Reference/newsletters/fetch.py`
- Test: `Reference/newsletters/test_fetch.py`

- [ ] **Step 1: Write the failing tests**

Create `/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/test_fetch.py`:

```python
import json
from pathlib import Path

import pytest

import fetch


def test_load_config_returns_feeds_and_defaults(tmp_path):
    cfg_path = tmp_path / "feeds.yaml"
    cfg_path.write_text(
        "feeds:\n"
        "  - name: Test\n"
        "    slug: test\n"
        "    url: https://example.com/feed\n"
        "    domain: ai\n"
        "    priority: high\n"
        "defaults:\n"
        "  max_posts_per_feed_per_run: 5\n"
        "  fetch_timeout_seconds: 7\n"
        "  archive_full_text: false\n"
    )
    cfg = fetch.load_config(cfg_path)
    assert len(cfg["feeds"]) == 1
    assert cfg["feeds"][0]["slug"] == "test"
    assert cfg["defaults"]["max_posts_per_feed_per_run"] == 5


def test_load_state_returns_empty_dict_when_missing(tmp_path):
    state_path = tmp_path / ".state.json"
    assert fetch.load_state(state_path) == {}


def test_load_state_returns_parsed_json(tmp_path):
    state_path = tmp_path / ".state.json"
    state_path.write_text(json.dumps({"https://x/feed": "2026-05-08T07:00:00Z"}))
    assert fetch.load_state(state_path) == {"https://x/feed": "2026-05-08T07:00:00Z"}


def test_save_state_writes_json(tmp_path):
    state_path = tmp_path / ".state.json"
    fetch.save_state(state_path, {"https://y/feed": "2026-05-09T07:00:00Z"})
    assert json.loads(state_path.read_text()) == {"https://y/feed": "2026-05-09T07:00:00Z"}
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters"
python3 -m pytest test_fetch.py -v
```

Expected: FAIL — `ModuleNotFoundError: No module named 'fetch'`.

- [ ] **Step 3: Write minimal implementation**

Create `/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/fetch.py`:

```python
"""Substack RSS pull + raw archive writer for the Second Brain digest pipeline."""

from __future__ import annotations

import json
from pathlib import Path

import yaml


def load_config(path: Path) -> dict:
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def load_state(path: Path) -> dict:
    if not path.exists():
        return {}
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def save_state(path: Path, state: dict) -> None:
    with open(path, "w", encoding="utf-8") as f:
        json.dump(state, f, indent=2, sort_keys=True)
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 4 PASSED.

- [ ] **Step 5: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/fetch.py Reference/newsletters/test_fetch.py
git commit -m "feat(fetch): config + state load/save with tests"
```

---

## Task 4: `fetch.py` — slug derivation helper (TDD)

**Files:**
- Modify: `Reference/newsletters/fetch.py`
- Modify: `Reference/newsletters/test_fetch.py`

Per the spec: `<post-slug>` is derived from `entry.title`, lowercased, non-alphanumerics replaced with `-`, truncated to 60 chars.

- [ ] **Step 1: Add failing tests**

Append to `test_fetch.py`:

```python
def test_post_slug_lowercases_and_dashes_non_alphanumerics():
    assert fetch.post_slug("Hello, World! 2026") == "hello-world-2026"


def test_post_slug_truncates_to_60_chars():
    title = "a" * 80
    assert fetch.post_slug(title) == "a" * 60


def test_post_slug_collapses_multiple_dashes_and_strips_edges():
    assert fetch.post_slug("  --Foo___bar--  ") == "foo-bar"
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 3 new tests FAIL with `AttributeError: module 'fetch' has no attribute 'post_slug'`.

- [ ] **Step 3: Implement `post_slug`**

Append to `fetch.py`:

```python
import re


def post_slug(title: str) -> str:
    s = title.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = s.strip("-")
    return s[:60]
```

(Move `import re` to the top with the other imports.)

- [ ] **Step 4: Run tests to verify they pass**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 7 PASSED.

- [ ] **Step 5: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/fetch.py Reference/newsletters/test_fetch.py
git commit -m "feat(fetch): post_slug helper with tests"
```

---

## Task 5: `fetch.py` — entry filtering by `last_run` (TDD)

**Files:**
- Modify: `Reference/newsletters/fetch.py`
- Modify: `Reference/newsletters/test_fetch.py`

The function takes a list of `feedparser` entries (or dicts with `published_parsed`) and a `last_run_iso` string. Returns entries strictly newer than `last_run_iso`. If `last_run_iso` is empty/None (first run), returns only the most recent entry (anti-flood).

- [ ] **Step 1: Add failing tests**

Append to `test_fetch.py`:

```python
from datetime import datetime, timezone


def _entry(title, published_iso):
    dt = datetime.fromisoformat(published_iso.replace("Z", "+00:00"))
    return {
        "title": title,
        "link": f"https://example.com/{title}",
        "id": f"id-{title}",
        "published_parsed": dt.timetuple(),
        "summary": "summary",
        "content": [{"value": f"<p>{title} body</p>"}],
    }


def test_filter_entries_returns_newer_than_last_run():
    entries = [
        _entry("old", "2026-05-01T00:00:00Z"),
        _entry("new", "2026-05-09T00:00:00Z"),
    ]
    result = fetch.filter_entries(entries, "2026-05-05T00:00:00Z", max_posts=10)
    assert [e["title"] for e in result] == ["new"]


def test_filter_entries_caps_at_max_posts():
    entries = [_entry(f"e{i}", f"2026-05-0{i+1}T00:00:00Z") for i in range(5)]
    result = fetch.filter_entries(entries, "2026-04-01T00:00:00Z", max_posts=2)
    # Most recent 2
    assert len(result) == 2
    assert {e["title"] for e in result} == {"e3", "e4"}


def test_filter_entries_first_run_returns_only_latest():
    entries = [
        _entry("a", "2026-05-01T00:00:00Z"),
        _entry("b", "2026-05-02T00:00:00Z"),
        _entry("c", "2026-05-03T00:00:00Z"),
    ]
    result = fetch.filter_entries(entries, None, max_posts=10)
    assert [e["title"] for e in result] == ["c"]
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 3 new FAIL on `AttributeError: ... 'filter_entries'`.

- [ ] **Step 3: Implement `filter_entries`**

Append to `fetch.py`:

```python
from datetime import datetime, timezone
from time import struct_time


def _entry_dt(entry: dict) -> datetime:
    pp = entry.get("published_parsed")
    if pp is None:
        return datetime.min.replace(tzinfo=timezone.utc)
    if isinstance(pp, struct_time):
        return datetime(*pp[:6], tzinfo=timezone.utc)
    return datetime(*pp[:6], tzinfo=timezone.utc)


def filter_entries(entries: list[dict], last_run_iso: str | None, max_posts: int) -> list[dict]:
    sorted_entries = sorted(entries, key=_entry_dt, reverse=True)
    if not last_run_iso:
        # First run: return only the most recent entry to avoid backfill flood.
        return sorted_entries[:1]
    cutoff = datetime.fromisoformat(last_run_iso.replace("Z", "+00:00"))
    fresh = [e for e in sorted_entries if _entry_dt(e) > cutoff]
    return fresh[:max_posts]
```

(Consolidate `from datetime import ...` with existing imports at top.)

- [ ] **Step 4: Run tests to verify they pass**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 10 PASSED.

- [ ] **Step 5: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/fetch.py Reference/newsletters/test_fetch.py
git commit -m "feat(fetch): filter_entries with first-run anti-flood"
```

---

## Task 6: `fetch.py` — write raw archive note (TDD)

**Files:**
- Modify: `Reference/newsletters/fetch.py`
- Modify: `Reference/newsletters/test_fetch.py`

Function `write_raw_note(entry, feed, archive_root)` writes one Markdown file with frontmatter + body, returns the relative path (vault-relative).

- [ ] **Step 1: Add failing tests**

Append to `test_fetch.py`:

```python
def test_write_raw_note_creates_file_with_frontmatter(tmp_path):
    feed = {"name": "Latent Space", "slug": "latent-space", "domain": "ai", "url": "https://x/feed"}
    entry = _entry("My Post Title", "2026-05-09T08:30:00Z")
    entry["link"] = "https://www.latent.space/p/my-post-title"

    rel_path = fetch.write_raw_note(entry, feed, archive_root=tmp_path)

    file_path = tmp_path / "latent-space" / "2026-05-09-my-post-title.md"
    assert file_path.exists()
    content = file_path.read_text(encoding="utf-8")
    assert content.startswith("---\n")
    assert 'title: "My Post Title"' in content
    assert "domain: ai" in content
    assert "source: \"Latent Space\"" in content
    assert "source_url: \"https://www.latent.space/p/my-post-title\"" in content
    assert "tags: [newsletter, raw, ai]" in content
    assert "<p>My Post Title body</p>" in content
    assert rel_path == "latent-space/2026-05-09-my-post-title.md"


def test_write_raw_note_is_idempotent(tmp_path):
    feed = {"name": "X", "slug": "x", "domain": "ai", "url": "https://x/feed"}
    entry = _entry("Same Title", "2026-05-09T00:00:00Z")
    p1 = fetch.write_raw_note(entry, feed, archive_root=tmp_path)
    p2 = fetch.write_raw_note(entry, feed, archive_root=tmp_path)
    assert p1 == p2
    # File written once, overwritten same content second time — no error
    assert (tmp_path / p1).exists()
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 2 new FAIL on `AttributeError: ... 'write_raw_note'`.

- [ ] **Step 3: Implement `write_raw_note`**

Append to `fetch.py`:

```python
def _entry_body(entry: dict) -> str:
    if "content" in entry and entry["content"]:
        return entry["content"][0].get("value", "")
    return entry.get("summary", "")


def write_raw_note(entry: dict, feed: dict, archive_root: Path) -> str:
    dt = _entry_dt(entry)
    date_str = dt.strftime("%Y-%m-%d")
    slug = post_slug(entry["title"])
    rel_path = f"{feed['slug']}/{date_str}-{slug}.md"
    abs_path = archive_root / rel_path
    abs_path.parent.mkdir(parents=True, exist_ok=True)

    title_escaped = entry["title"].replace('"', '\\"')
    link = entry.get("link", "")
    body = _entry_body(entry)

    frontmatter = (
        "---\n"
        f'title: "{title_escaped}"\n'
        f"date: {date_str}\n"
        "status: new\n"
        f"domain: {feed['domain']}\n"
        f'topic: "newsletter raw"\n'
        f"tags: [newsletter, raw, {feed['domain']}]\n"
        f'source: "{feed["name"]}"\n'
        f'source_url: "{link}"\n'
        f'related: ["[[VAULT-INDEX]]"]\n'
        "flashcards: false\n"
        "---\n\n"
    )

    abs_path.write_text(frontmatter + body + "\n", encoding="utf-8")
    return rel_path
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 12 PASSED.

- [ ] **Step 5: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/fetch.py Reference/newsletters/test_fetch.py
git commit -m "feat(fetch): write_raw_note with frontmatter + idempotent path"
```

---

## Task 7: `fetch.py` — feed pull with timeout + error capture (TDD)

**Files:**
- Modify: `Reference/newsletters/fetch.py`
- Modify: `Reference/newsletters/test_fetch.py`

Function `pull_feed(feed, timeout)` returns either `{"entries": [...]}` on success or `{"error": "..."}` on failure. Uses `feedparser.parse` with socket timeout. We'll mock `feedparser.parse` in tests to avoid network.

- [ ] **Step 1: Add failing tests**

Append to `test_fetch.py`:

```python
from unittest.mock import patch


def test_pull_feed_returns_entries_on_success():
    fake_parsed = type("X", (), {"bozo": False, "entries": [{"title": "t"}]})()
    with patch.object(fetch.feedparser, "parse", return_value=fake_parsed):
        result = fetch.pull_feed({"url": "https://x/feed", "name": "X"}, timeout=10)
    assert "entries" in result
    assert result["entries"][0]["title"] == "t"


def test_pull_feed_returns_error_on_bozo():
    fake_parsed = type("X", (), {"bozo": True, "bozo_exception": Exception("boom"), "entries": []})()
    with patch.object(fetch.feedparser, "parse", return_value=fake_parsed):
        result = fetch.pull_feed({"url": "https://x/feed", "name": "X"}, timeout=10)
    assert "error" in result
    assert "boom" in result["error"]
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 2 new FAIL on `AttributeError: ... 'pull_feed'` (and missing `feedparser` attribute on module).

- [ ] **Step 3: Implement `pull_feed`**

Add `import socket` and `import feedparser` at top of `fetch.py`. Append:

```python
def pull_feed(feed: dict, timeout: int) -> dict:
    socket.setdefaulttimeout(timeout)
    try:
        parsed = feedparser.parse(feed["url"])
    except Exception as exc:  # network/parse error
        return {"error": f"{feed['name']}: {exc}"}
    if getattr(parsed, "bozo", False) and getattr(parsed, "bozo_exception", None):
        return {"error": f"{feed['name']}: {parsed.bozo_exception}"}
    return {"entries": list(parsed.entries)}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 14 PASSED.

- [ ] **Step 5: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/fetch.py Reference/newsletters/test_fetch.py
git commit -m "feat(fetch): pull_feed with timeout + bozo error capture"
```

---

## Task 8: `fetch.py` — `main()` orchestrator + JSON output + `--dry-run` (TDD)

**Files:**
- Modify: `Reference/newsletters/fetch.py`
- Modify: `Reference/newsletters/test_fetch.py`

`main()` glues everything together: load config + state, for each feed pull → filter → write raw, emit JSON to stdout. The skill (Task 10) is responsible for advancing state after the digest is successfully written. `fetch.py` returns proposed state updates in the JSON, but does NOT touch `.state.json` itself unless `--commit-state` is passed (used by the skill at the end).

- [ ] **Step 1: Add failing tests**

Append to `test_fetch.py`:

```python
import io
import sys


def test_run_returns_payload_with_posts_and_proposed_state(tmp_path):
    cfg = {
        "feeds": [
            {"name": "X", "slug": "x", "url": "https://x/feed", "domain": "ai", "priority": "high"}
        ],
        "defaults": {"max_posts_per_feed_per_run": 5, "fetch_timeout_seconds": 5, "archive_full_text": True},
    }
    state = {}

    fake_entry = _entry("Hello World", "2026-05-09T08:00:00Z")
    fake_entry["link"] = "https://x/p/hello"

    def fake_pull(feed, timeout):
        return {"entries": [fake_entry]}

    with patch.object(fetch, "pull_feed", side_effect=fake_pull):
        payload = fetch.run(cfg, state, archive_root=tmp_path)

    assert payload["stats"]["total"] == 1
    assert payload["stats"]["errors"] == []
    assert len(payload["posts"]) == 1
    post = payload["posts"][0]
    assert post["title"] == "Hello World"
    assert post["source"] == "X"
    assert post["domain"] == "ai"
    assert post["raw_path"] == "x/2026-05-09-hello-world.md"
    assert payload["proposed_state"]["https://x/feed"] == "2026-05-09T08:00:00+00:00"


def test_run_skips_feed_on_pull_error(tmp_path):
    cfg = {
        "feeds": [
            {"name": "Bad", "slug": "bad", "url": "https://bad/feed", "domain": "ai", "priority": "low"}
        ],
        "defaults": {"max_posts_per_feed_per_run": 5, "fetch_timeout_seconds": 5, "archive_full_text": True},
    }
    with patch.object(fetch, "pull_feed", return_value={"error": "Bad: timeout"}):
        payload = fetch.run(cfg, {}, archive_root=tmp_path)
    assert payload["stats"]["total"] == 0
    assert payload["stats"]["errors"] == ["Bad: timeout"]
    # Failed feed must NOT advance state
    assert "https://bad/feed" not in payload["proposed_state"]


def test_run_dry_run_writes_no_files(tmp_path):
    cfg = {
        "feeds": [
            {"name": "X", "slug": "x", "url": "https://x/feed", "domain": "ai", "priority": "high"}
        ],
        "defaults": {"max_posts_per_feed_per_run": 5, "fetch_timeout_seconds": 5, "archive_full_text": True},
    }
    fake_entry = _entry("Dry", "2026-05-09T08:00:00Z")
    with patch.object(fetch, "pull_feed", return_value={"entries": [fake_entry]}):
        payload = fetch.run(cfg, {}, archive_root=tmp_path, dry_run=True)
    assert payload["stats"]["total"] == 1
    # No files written in dry-run
    assert list(tmp_path.iterdir()) == []
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 3 new FAIL on `AttributeError: ... 'run'`.

- [ ] **Step 3: Implement `run` and `main`**

Add `import argparse` and `import sys` at the top of `fetch.py` with the other imports. Then append the function bodies:

```python
def run(cfg: dict, state: dict, archive_root: Path, dry_run: bool = False) -> dict:
    defaults = cfg.get("defaults", {})
    max_posts = defaults.get("max_posts_per_feed_per_run", 3)
    timeout = defaults.get("fetch_timeout_seconds", 10)

    posts: list[dict] = []
    errors: list[str] = []
    proposed_state = dict(state)
    by_feed: dict[str, int] = {}

    for feed in cfg.get("feeds", []):
        feed_url = feed["url"]
        last_run = state.get(feed_url)
        result = pull_feed(feed, timeout=timeout)
        if "error" in result:
            errors.append(result["error"])
            continue

        entries = filter_entries(result["entries"], last_run, max_posts=max_posts)
        if not entries:
            continue

        for entry in entries:
            if dry_run:
                rel_path = f"{feed['slug']}/(dry-run)-{post_slug(entry['title'])}.md"
            else:
                rel_path = write_raw_note(entry, feed, archive_root=archive_root)
            posts.append({
                "title": entry["title"],
                "source": feed["name"],
                "slug": feed["slug"],
                "domain": feed["domain"],
                "priority": feed.get("priority", "medium"),
                "url": entry.get("link", ""),
                "raw_path": rel_path,
                "summary_excerpt": (entry.get("summary") or "")[:500],
            })

        # Advance proposed state to the most recent entry's timestamp for this feed
        latest_dt = max(_entry_dt(e) for e in entries)
        proposed_state[feed_url] = latest_dt.isoformat()
        by_feed[feed["slug"]] = len(entries)

    return {
        "posts": posts,
        "stats": {"total": len(posts), "by_feed": by_feed, "errors": errors},
        "proposed_state": proposed_state,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Substack RSS pull for Second Brain digest pipeline")
    parser.add_argument("--config", default=str(Path(__file__).parent / "feeds.yaml"))
    parser.add_argument("--state", default=str(Path(__file__).parent / ".state.json"))
    parser.add_argument("--archive-root", default=str(Path(__file__).parent))
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--commit-state", action="store_true",
                        help="Persist proposed_state to .state.json (called by skill after digest write).")
    args = parser.parse_args(argv)

    cfg = load_config(Path(args.config))
    state = load_state(Path(args.state))
    payload = run(cfg, state, archive_root=Path(args.archive_root), dry_run=args.dry_run)

    if args.commit_state and not args.dry_run:
        save_state(Path(args.state), payload["proposed_state"])

    print(json.dumps(payload, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
python3 -m pytest test_fetch.py -v
```

Expected: 17 PASSED.

- [ ] **Step 5: Smoke-test the CLI with `--dry-run` against real feeds**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters"
python3 fetch.py --dry-run | head -50
```

Expected: JSON payload printed with `posts` and `proposed_state`. No files written under `Reference/newsletters/<slug>/`.

- [ ] **Step 6: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Reference/newsletters/fetch.py Reference/newsletters/test_fetch.py
git commit -m "feat(fetch): run() orchestrator + main() CLI with --dry-run and --commit-state"
```

---

## Task 9: First real fetch (state initialization)

**Files:**
- Runtime: `Reference/newsletters/.state.json`, `Reference/newsletters/<slug>/<file>.md`

This task initializes the state file and verifies the raw-archive write path with real feeds. By design (Task 5), the first run with empty state writes only the latest post per feed to avoid flood.

- [ ] **Step 1: Run `fetch.py` for real (commits state)**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters"
python3 fetch.py --commit-state
```

Expected: JSON output to stdout, 1 raw file per feed under `latent-space/` and `lennys/`, `.state.json` created with timestamps.

- [ ] **Step 2: Verify raw notes look correct**

```bash
ls -la "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/latent-space/"
ls -la "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/lennys/"
cat "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/.state.json"
```

Expected: 1 `.md` file per feed directory; state JSON has both feed URLs as keys with ISO timestamps.

- [ ] **Step 3: Inspect frontmatter of one raw file**

Open one of the raw notes manually and verify:
- frontmatter has all required fields
- `source` and `source_url` populated
- body contains the article content (HTML or text)

- [ ] **Step 4: Commit the raw archive (NOT the state file — gitignored)**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git status  # confirm .state.json is NOT listed (gitignored)
git add Reference/newsletters/latent-space/ Reference/newsletters/lennys/
git commit -m "feat: initial newsletter raw archive (state initialized)"
```

---

## Task 10: Skill `daily-newsletter-digest` — orchestrator

**Files:**
- Create: `~/.claude/skills/daily-newsletter-digest/SKILL.md`

This is a Claude Code skill: a Markdown file with frontmatter that Claude reads and executes when invoked. It chains `fetch.py` → vault reads → digest generation → state commit → log update.

- [ ] **Step 1: Create the skill directory**

```bash
mkdir -p ~/.claude/skills/daily-newsletter-digest
```

- [ ] **Step 2: Write `SKILL.md`**

Create `~/.claude/skills/daily-newsletter-digest/SKILL.md`:

````markdown
---
name: daily-newsletter-digest
description: Daily Substack newsletter ingestion for [USER]'s Second Brain. Pulls feeds, archives raw posts under /Reference/newsletters/, performs gap detection against the vault, writes a digest to /Inbox/, updates state and learning log. Trigger explicitly with /daily-newsletter-digest or via launchd at 07:00.
---

# Daily Newsletter Digest

You are running the **daily Second Brain newsletter ingestion pipeline**. [USER]'s vault is at `/Users/[USERNAME]/Desktop/Second Brain`. Follow these steps EXACTLY, in order. Do not skip steps. Do not ask the user questions — this skill is non-interactive (often invoked headless from launchd).

## Step 1 — Pull feeds (no state commit yet)

Run via Bash:

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters" && python3 fetch.py
```

Capture stdout. It is JSON with shape:
```json
{
  "posts": [{"title": "...", "source": "...", "slug": "...", "domain": "...", "priority": "...", "url": "...", "raw_path": "...", "summary_excerpt": "..."}],
  "stats": {"total": N, "by_feed": {...}, "errors": [...]},
  "proposed_state": {"<feed_url>": "<iso_timestamp>"}
}
```

If the JSON is invalid or the command fails: STOP. Do NOT touch the state file. Append to `/Users/[USERNAME]/Desktop/Second Brain/Log/learning-log.md`:
```
- YYYY-MM-DD · Digest · ERROR · fetch.py failed: <stderr excerpt>
```
Then exit.

## Step 2 — Handle empty days

If `stats.total == 0`:
1. Append to `/Users/[USERNAME]/Desktop/Second Brain/Log/learning-log.md`:
   ```
   - YYYY-MM-DD · Digest · no new content
   ```
2. Run `python3 fetch.py --commit-state` (advances state for any feeds that returned entries we filtered out — defensive, usually no-op).
3. Exit. Do NOT create a digest note.

## Step 3 — Read vault context

Always read:
- `/Users/[USERNAME]/Desktop/Second Brain/VAULT-INDEX.md`

For each unique `domain` in `posts`, also read the matching MOC if it exists. Mapping:
- `ai` → `MOC/AI — Map of Content.md`
- `business` → `MOC/AI Business Strategy — Map of Content.md` (closest match) and `MOC/Economia & Business Foundations — Map of Content.md`
- `example` → `MOC/your-use-case System — Map of Content.md`
- `learning` → `MOC/Learning Science — Map of Content.md` (if exists)
- other domains → only VAULT-INDEX.md

If a MOC file does not exist for a domain, skip silently — do not error.

## Step 4 — Generate the digest (single LLM call internal to this skill)

Produce a Markdown digest body for `/Inbox/<YYYY-MM-DD>-daily-digest.md` using the template below. Apply gap detection: for each post, classify as NEW / KNOWN / DEEPEN based on the vault snapshot.

**Template (body only, no frontmatter — frontmatter added in Step 5):**

```markdown
# 📰 Daily Digest — YYYY-MM-DD

> N post da M newsletter | X NEW · Y KNOWN · Z DEEPEN

## ✅ Genuinamente nuovo (X)

### [Concetto sintetico] — *Source*
[2-3 frasi che spiegano il gap rilevato — cosa c'è di nuovo rispetto al vault]
→ raw: [[Reference/newsletters/<raw_path senza .md>]]
→ collegamento vault: [[Topics/<nota-correlata>]] (manca/integra questo aspetto)

## ⚠️ Da approfondire (Y)
### [Concetto] — *Source*
[2-3 frasi: cosa esiste nel vault, cosa il post aggiunge]
→ raw: [[Reference/newsletters/<raw_path senza .md>]]
→ vault: [[Topics/<nota-esistente>]]

## ✅ Già nel vault — saltati (Z)
- *Source*: "titolo originale" — già coperto in [[NotaCorrelata]]

## 📂 Archive raw del giorno
- [[Reference/newsletters/<raw_path1 senza .md>]]
- [[Reference/newsletters/<raw_path2 senza .md>]]
```

**Regole:**
- Ordinare le sezioni NEW per `priority` del feed (high prima).
- Per ogni voce NEW/DEEPEN, includere SEMPRE il wikilink al raw e ALMENO un wikilink a una nota vault correlata (se non trovi correlazione, usa `[[VAULT-INDEX]]`).
- Se X o Y o Z = 0, omettere quella sezione.
- Italiano. Tono diretto, zero filler. Non spiegare cose già note.

## Step 5 — Write the digest file

Use Write tool to create `/Users/[USERNAME]/Desktop/Second Brain/Inbox/<YYYY-MM-DD>-daily-digest.md`.

Frontmatter (prepend to body from Step 4):

```yaml
---
title: "Daily Digest YYYY-MM-DD"
date: YYYY-MM-DD
status: new
domain: multi
topic: "newsletter digest"
tags: [digest, newsletter, da-leggere]
source: "Substack feeds"
related: ["[[VAULT-INDEX]]"]
flashcards: false
---
```

## Step 6 — Commit state

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters" && python3 fetch.py --commit-state > /dev/null
```

This advances `.state.json`. We do this AFTER the digest is written so a crash in Step 4-5 means we re-process those posts at the next run.

## Step 7 — Log entry

Append to `/Users/[USERNAME]/Desktop/Second Brain/Log/learning-log.md`:

```
- YYYY-MM-DD · Digest · N post · X new · Y deepen · Z known
```

## Step 8 — Self-verification

Re-read the digest file just written. Verify:
- Frontmatter complete and valid YAML.
- Every NEW/DEEPEN entry has at least one `[[wikilink]]`.
- Section counts match the `> N post da M newsletter | X NEW · Y KNOWN · Z DEEPEN` summary line.

If any check fails, fix inline and re-write the file. Then exit successfully.
````

- [ ] **Step 3: Verify the skill is discoverable**

```bash
ls ~/.claude/skills/daily-newsletter-digest/SKILL.md
```

Expected: file exists.

- [ ] **Step 4: Commit the skill (skills live in `~/.claude`, not in vault — note location)**

The skill lives outside the vault repo. No git commit needed in the vault repo for the skill file. Document its existence in the next task.

---

## Task 11: End-to-end manual test of the skill

**Files:** Runtime — `Inbox/<today>-daily-digest.md`, `Log/learning-log.md`, `.state.json`

- [ ] **Step 1: Reset state to force re-pull**

To make this test meaningful, set state back one day so feeds return at least one new entry:

```bash
python3 -c "
import json
from pathlib import Path
p = Path('/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/.state.json')
data = json.loads(p.read_text())
from datetime import datetime, timedelta, timezone
new_ts = (datetime.now(timezone.utc) - timedelta(days=14)).isoformat()
data = {k: new_ts for k in data}
p.write_text(json.dumps(data, indent=2))
print(data)
"
```

- [ ] **Step 2: Invoke the skill manually via Claude Code headless mode**

In a separate terminal (not inside this Claude Code session):

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
claude -p "/daily-newsletter-digest"
```

Expected: skill runs, prints progress, exits 0. New file `Inbox/<today>-daily-digest.md` exists.

- [ ] **Step 3: Verify outputs**

```bash
TODAY=$(date +%Y-%m-%d)
ls -la "/Users/[USERNAME]/Desktop/Second Brain/Inbox/${TODAY}-daily-digest.md"
tail -5 "/Users/[USERNAME]/Desktop/Second Brain/Log/learning-log.md"
cat "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters/.state.json"
```

Expected:
- Digest file exists, opens in Obsidian without YAML errors.
- Log has new entry for today.
- State file has timestamps updated to today.

- [ ] **Step 4: Open the digest in Obsidian and validate**

Manually:
- Frontmatter renders correctly.
- All `[[wikilinks]]` resolve (or are explicitly to `[[VAULT-INDEX]]`).
- NEW/DEEPEN/KNOWN counts add up to total posts.
- Raw archive links open the actual archive notes.

- [ ] **Step 5: Commit the digest + log + raw archives**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
TODAY=$(date +%Y-%m-%d)
git add "Inbox/${TODAY}-daily-digest.md" Log/learning-log.md Reference/newsletters/latent-space/ Reference/newsletters/lennys/
git commit -m "feat: first end-to-end digest run on ${TODAY}"
```

---

## Task 12: launchd schedule

**Files:**
- Create: `~/Library/LaunchAgents/com.example.newsletter-digest.plist`

- [ ] **Step 1: Create the plist**

Create `~/Library/LaunchAgents/com.example.newsletter-digest.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.example.newsletter-digest</string>
    <key>ProgramArguments</key>
    <array>
        <string>/bin/zsh</string>
        <string>-lc</string>
        <string>cd "/Users/[USERNAME]/Desktop/Second Brain" && /Users/[USERNAME]/.local/bin/claude -p "/daily-newsletter-digest" >> "/Users/[USERNAME]/Desktop/Second Brain/Log/.newsletter-digest.log" 2>&1</string>
    </array>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key><integer>7</integer>
        <key>Minute</key><integer>0</integer>
    </dict>
    <key>RunAtLoad</key>
    <false/>
    <key>StandardOutPath</key>
    <string>/Users/[USERNAME]/Desktop/Second Brain/Log/.newsletter-digest.stdout.log</string>
    <key>StandardErrorPath</key>
    <string>/Users/[USERNAME]/Desktop/Second Brain/Log/.newsletter-digest.stderr.log</string>
</dict>
</plist>
```

Note: `RunAtLoad` is `false` for the initial install to avoid an unexpected immediate run during testing. Switch to `true` after verifying the 07:00 schedule fires correctly (that gives boot-time catch-up behavior described in the spec).

- [ ] **Step 2: Validate the plist**

```bash
plutil -lint ~/Library/LaunchAgents/com.example.newsletter-digest.plist
```

Expected: `OK`.

- [ ] **Step 3: Load it**

```bash
launchctl load ~/Library/LaunchAgents/com.example.newsletter-digest.plist
launchctl list | grep newsletter-digest
```

Expected: line with the label and PID `-` (waiting for trigger).

- [ ] **Step 4: Test fire it manually (without waiting for 07:00)**

```bash
launchctl start com.example.newsletter-digest
sleep 30
tail -50 "/Users/[USERNAME]/Desktop/Second Brain/Log/.newsletter-digest.log"
```

Expected: log shows the skill ran. (If state is current, it will likely log "no new content" — that's fine, it proves the trigger works.)

- [ ] **Step 5: Enable boot catch-up**

After the first successful 07:00 run (or immediate test), edit the plist to set `RunAtLoad` to `true`, then reload:

```bash
launchctl unload ~/Library/LaunchAgents/com.example.newsletter-digest.plist
# Edit RunAtLoad to <true/>
launchctl load ~/Library/LaunchAgents/com.example.newsletter-digest.plist
```

---

## Task 13: Document in CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`

- [ ] **Step 1: Add a new section to `CLAUDE.md`**

Insert under the existing **Comandi disponibili** table, in the row order (alphabetical with the others):

```markdown
| `/daily-newsletter-digest` | Skill orchestratore: pull Substack feeds → archivio raw + digest in /Inbox con gap detection. Schedulato 07:00 via launchd. |
```

And add a new section after **Self-Heal Protocol**:

```markdown
## Daily Newsletter Digest

Pipeline quotidiana di ingestione newsletter Substack.

**Componenti:**
- Config: `/Reference/newsletters/feeds.yaml` (lista Substack user-editable)
- Fetcher: `/Reference/newsletters/fetch.py` (Python, `feedparser` + `pyyaml`)
- State: `/Reference/newsletters/.state.json` (gitignored, last-run per feed)
- Skill: `~/.claude/skills/daily-newsletter-digest/SKILL.md`
- Schedule: launchd `com.example.newsletter-digest` (07:00 daily)

**Flow:** launchd → `fetch.py` (raw archive) → vault read (VAULT-INDEX + MOC) → digest in `/Inbox/<YYYY-MM-DD>-daily-digest.md` con gap detection (NEW/KNOWN/DEEPEN) → state commit → log entry.

**Aggiungere un feed:** edita `feeds.yaml`, esegui `python3 fetch.py --dry-run` per verifica, poi è automatico al prossimo run.

**Run manuale:** `claude -p "/daily-newsletter-digest"` dalla root del vault.
```

- [ ] **Step 2: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add CLAUDE.md
git commit -m "docs: document daily-newsletter-digest pipeline in CLAUDE.md"
```

---

## Task 14: Final verification & rollout note

- [ ] **Step 1: Re-run all unit tests**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain/Reference/newsletters"
python3 -m pytest test_fetch.py -v
```

Expected: all PASS (17 tests).

- [ ] **Step 2: Verify launchd schedule status**

```bash
launchctl list | grep newsletter-digest
```

Expected: present in the list.

- [ ] **Step 3: Add a note to `Log/learning-log.md` about pipeline activation**

Append:

```markdown
- 2026-05-09 · System · Daily Newsletter Digest pipeline activated. Seed feeds: Latent Space (ai/high), Lenny's (business/medium). Schedule: launchd 07:00 + boot catch-up.
```

- [ ] **Step 4: Commit**

```bash
cd "/Users/[USERNAME]/Desktop/Second Brain"
git add Log/learning-log.md
git commit -m "ops: log daily-newsletter-digest activation"
```

- [ ] **Step 5: Monitor first 3 mornings**

For the next 3 days, after 07:00, check:
```bash
tail -20 "/Users/[USERNAME]/Desktop/Second Brain/Log/.newsletter-digest.log"
ls "/Users/[USERNAME]/Desktop/Second Brain/Inbox/" | grep daily-digest | tail -3
```

If output quality is good, expand `feeds.yaml` with more Substacks (one at a time, to evaluate signal/noise).

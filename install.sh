#!/usr/bin/env bash
# Palazzo installer
# Usage: bash <(curl -fsSL https://raw.githubusercontent.com/FedericoLuigiDOrsi/palazzo-second-brain/main/install.sh)

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo ""
echo "  ╔══════════════════════════════╗"
echo "  ║         P A L A Z Z O        ║"
echo "  ║   18 agents. One building.   ║"
echo "  ╚══════════════════════════════╝"
echo ""

# ── Prerequisites check ──────────────────────────────────────────────────────

check_command() {
  if ! command -v "$1" &>/dev/null; then
    echo -e "${RED}✗ Missing: $1${NC}"
    echo "  Install it and re-run."
    exit 1
  fi
}

echo "Checking prerequisites..."
check_command git
check_command claude

echo "Agents use your existing Claude Code login. Run 'claude' once to sign in if you have not."
echo "No API key is written to disk by this installer."
echo ""

echo -e "${GREEN}✓ Prerequisites OK${NC}"
echo ""

# ── Vault detection ───────────────────────────────────────────────────────────

if [[ -n "${VAULT_PATH:-}" ]]; then
  VAULT="$VAULT_PATH"
else
  echo "Where is your Obsidian vault?"
  echo "  (press Enter to use ~/Documents/vault)"
  read -r -p "  Vault path: " VAULT_INPUT
  VAULT="${VAULT_INPUT:-$HOME/Documents/vault}"
fi

VAULT="${VAULT/#\~/$HOME}"

if [[ ! -d "$VAULT" ]]; then
  echo -e "${RED}✗ Directory not found: $VAULT${NC}"
  exit 1
fi

echo -e "${GREEN}✓ Vault: $VAULT${NC}"
echo ""

# ── Vault structure preflight ─────────────────────────────────────────────────

echo "Checking vault structure..."

REQUIRED_DIRS=(Inbox Topics Reference Log)
MISSING=()

for dir in "${REQUIRED_DIRS[@]}"; do
  if [[ ! -d "$VAULT/$dir" ]]; then
    MISSING+=("$dir")
  fi
done

if [[ ${#MISSING[@]} -gt 0 ]]; then
  echo -e "${YELLOW}⚠  Missing directories: ${MISSING[*]}${NC}"
  echo "   Palazzo will create them. Continue? [y/N]"
  read -r -p "   " CONFIRM
  [[ "$CONFIRM" =~ ^[Yy]$ ]] || exit 0
  for dir in "${MISSING[@]}"; do
    mkdir -p "$VAULT/$dir"
    echo -e "  ${BLUE}created: $VAULT/$dir${NC}"
  done
else
  echo -e "${GREEN}✓ Vault structure OK${NC}"
fi

echo ""

# ── Install agents ────────────────────────────────────────────────────────────

AGENT_DIR="$VAULT/.claude/agents"
SKILL_DIR="$VAULT/.claude/skills"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Installing agents..."
mkdir -p "$AGENT_DIR"

if [[ -d "$SCRIPT_DIR/.claude/agents" ]]; then
  if ls "$AGENT_DIR/"*.md &>/dev/null; then
    BACKUP="$VAULT/.claude/agents.backup-$(date +%Y%m%d-%H%M%S)"
    cp -R "$AGENT_DIR" "$BACKUP"
    echo -e "${BLUE}backup of existing agents: $BACKUP${NC}"
  fi
  cp "$SCRIPT_DIR/.claude/agents/"*.md "$AGENT_DIR/"
  AGENT_COUNT=$(ls "$AGENT_DIR/"*.md 2>/dev/null | wc -l | tr -d ' ')
  echo -e "${GREEN}✓ $AGENT_COUNT agents installed → $AGENT_DIR${NC}"
else
  echo -e "${YELLOW}⚠  Agent files not found in $SCRIPT_DIR/.claude/agents/${NC}"
  echo "   Clone the full repo to use install.sh locally."
fi

echo ""
echo "Installing skills..."
mkdir -p "$SKILL_DIR"

if [[ -d "$SCRIPT_DIR/.claude/skills" ]]; then
  if ls -d "$SKILL_DIR/"*/ &>/dev/null; then
    cp -R "$SKILL_DIR" "$VAULT/.claude/skills.backup-$(date +%Y%m%d-%H%M%S)"
  fi
  cp -r "$SCRIPT_DIR/.claude/skills/"* "$SKILL_DIR/"
  SKILL_COUNT=$(ls -d "$SKILL_DIR/"*/ 2>/dev/null | wc -l | tr -d ' ')
  echo -e "${GREEN}✓ $SKILL_COUNT skills installed → $SKILL_DIR${NC}"
fi

echo ""

# ── Schedule setup ────────────────────────────────────────────────────────────

RUNNERS_DIR="$HOME/.vault-os/runners"
STATE_DIR="$HOME/.vault-os"
mkdir -p "$RUNNERS_DIR" "$STATE_DIR"

[[ -f "$STATE_DIR/state.json" ]] || echo '{"agents":{}}' > "$STATE_DIR/state.json"

setup_launchd() {
  PLIST_DIR="$HOME/Library/LaunchAgents"
  mkdir -p "$PLIST_DIR"

  SLOTS=(
    "night:03:00"
    "morning-0:07:00"
    "morning-1:07:15"
    "evening:21:30"
  )

  for entry in "${SLOTS[@]}"; do
    SLOT="${entry%%:*}"
    TIME="${entry##*:}"
    HOUR="${TIME%%:*}"
    MIN="${TIME##*:}"
    LABEL="com.palazzo.vault-os.$SLOT"
    PLIST="$PLIST_DIR/$LABEL.plist"

    cat > "$PLIST" << PLISTEOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>$RUNNERS_DIR/run-slot.sh</string>
    <string>$SLOT</string>
    <string>$VAULT</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key><integer>$HOUR</integer>
    <key>Minute</key><integer>$MIN</integer>
  </dict>
  <key>StandardOutPath</key><string>$HOME/.vault-os/$SLOT.log</string>
  <key>StandardErrorPath</key><string>$HOME/.vault-os/$SLOT.err</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>VAULT_PATH</key><string>$VAULT</string>
  </dict>
</dict>
</plist>
PLISTEOF

    launchctl load "$PLIST" 2>/dev/null || true
  done

  echo -e "${GREEN}✓ launchd agents loaded (4 slots: night, morning-0, morning-1, evening)${NC}"
}

setup_cron() {
  CRON_JOBS=(
    "0 3 * * * $RUNNERS_DIR/run-slot.sh night $VAULT"
    "0 7 * * * $RUNNERS_DIR/run-slot.sh morning-0 $VAULT"
    "15 7 * * * $RUNNERS_DIR/run-slot.sh morning-1 $VAULT"
    "30 21 * * * $RUNNERS_DIR/run-slot.sh evening $VAULT"
  )

  TMPFILE=$(mktemp)
  crontab -l 2>/dev/null | grep -v "run-slot.sh" > "$TMPFILE" || true
  for job in "${CRON_JOBS[@]}"; do
    echo "$job" >> "$TMPFILE"
  done
  crontab "$TMPFILE"
  rm "$TMPFILE"
  echo -e "${GREEN}✓ cron jobs installed (4 slots)${NC}"
}

# Install run-slot.sh runner
cat > "$RUNNERS_DIR/run-slot.sh" << 'RUNNEREOF'
#!/usr/bin/env bash
SLOT="${1:-}"
VAULT="${2:-$VAULT_PATH}"
[[ -z "$SLOT" || -z "$VAULT" ]] && { echo "Usage: run-slot.sh <slot> <vault-path>"; exit 1; }
cd "$VAULT" || exit 1
export VAULT_PATH="$VAULT"
claude --print "/orchestrate $SLOT" 2>&1
RUNNEREOF
chmod +x "$RUNNERS_DIR/run-slot.sh"

echo "Setting up schedule..."
if [[ "$OSTYPE" == "darwin"* ]]; then
  setup_launchd
else
  setup_cron
fi

echo ""

# ── First run hint ────────────────────────────────────────────────────────────

echo "────────────────────────────────────────"
echo ""
echo -e "${GREEN}Palazzo is ready.${NC}"
echo ""
echo "First run:"
echo "  claude /orchestrate status"
echo ""
echo "Enzo will introduce the building."
echo ""
echo "To suspend an agent:"
echo "  claude /orchestrate disable sofia"
echo ""
echo "Docs: https://github.com/FedericoLuigiDOrsi/palazzo-second-brain"
echo ""

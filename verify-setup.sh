#!/usr/bin/env bash

# =============================================================
# Government Visual Identity - Implementation Verification
# =============================================================

echo "🎨 Government Visual Identity System - Implementation Status"
echo "============================================================"
echo ""

# Check if CSS file exists
if [ -f "/Users/atheernamaa/Downloads/FormsSystem-4/Frontend/assets/css/gov-identity.css" ]; then
    echo "✅ CSS File: gov-identity.css exists"
    SIZE=$(wc -c < "/Users/atheernamaa/Downloads/FormsSystem-4/Frontend/assets/css/gov-identity.css")
    echo "   Size: $(( SIZE / 1024 )) KB"
else
    echo "❌ CSS File: gov-identity.css NOT FOUND"
fi

echo ""
echo "📄 HTML Pages Status:"
echo "---"

PAGES=(
    "login.html"
    "dashboard.html"
    "forms.html"
    "inbox.html"
    "outbox.html"
    "notifications.html"
    "approvals.html"
    "users.html"
    "forms-management.html"
    "form-builder.html"
    "form-fill.html"
    "home.html"
)

UPDATED=0
for page in "${PAGES[@]}"; do
    FILE="/Users/atheernamaa/Downloads/FormsSystem-4/Frontend/pages/$page"
    if [ -f "$FILE" ]; then
        if grep -q "gov-identity.css" "$FILE"; then
            echo "✅ $page - gov-identity.css linked"
            UPDATED=$((UPDATED + 1))
        else
            echo "⚠️  $page - NO CSS LINK YET"
        fi
    else
        echo "❌ $page - FILE NOT FOUND"
    fi
done

echo ""
echo "---"
echo "📊 Summary: $UPDATED / ${#PAGES[@]} pages updated"
echo ""

if [ $UPDATED -eq ${#PAGES[@]} ]; then
    echo "✨ READY TO TEST!"
    echo ""
    echo "Next steps:"
    echo "1. Start server: cd /Users/atheernamaa/Downloads/FormsSystem-4/Frontend"
    echo "2. Run: python3 -m http.server 8080"
    echo "3. Open: http://localhost:8080/pages/login.html"
    echo ""
else
    echo "⚠️  Please add gov-identity.css link to remaining pages"
fi

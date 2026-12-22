#!/bin/sh
# Builds index.html (single file, plays in any browser) from src/.
cd "$(dirname "$0")"
{ cat src/head.html src/body.html; echo '<script>'; cat src/game.js; printf '</script>\n</body>\n</html>\n'; } > index.html

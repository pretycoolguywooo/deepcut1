# Apply this patch — wires up unlimited/classic properly

Drop into your live repo:

    deepcut-backend/src/worker.js       <- replace

**DO NOT** touch anything else. wrangler.toml stays as-is.

Then:

    cd C:\Users\sigma\Downloads\deepcut-backend
    git add .
    git commit -m "wire up dive/catalog endpoints for unlimited and archive"
    git push
    cd deepcut-backend
    wrangler deploy

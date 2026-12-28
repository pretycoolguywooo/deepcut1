# Apply this patch — minimal, surgical

Two files to drop into your live repo, nothing else:

    deepcut-backend/src/worker.js       <- replace
    deepcut-backend/wrangler.toml       <- replace

**DO NOT** replace or delete anything under `deepcut-backend/data/` — your
3.77 MB bank is there and it's the source of truth.

Then:

    cd C:\Users\sigma\Downloads\deepcut-backend
    git add src/worker.js wrangler.toml
    git commit -m "wire up archive, packs, more endpoints"
    git push

Then deploy:

    deploy.bat

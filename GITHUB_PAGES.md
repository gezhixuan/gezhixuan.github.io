# Publish this homepage with GitHub Pages

The publishable website is in `docs/`. Keep this repository on your Mac,
edit locally, and push changes to GitHub when ready.

## One-time setup on macOS

1. Check whether Homebrew is installed:

   ```bash
   brew --version
   ```

   If Terminal says `command not found`, install Homebrew first:

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
   eval "$(/opt/homebrew/bin/brew shellenv)"
   ```

2. Install GitHub CLI and sign in:

   ```bash
   brew install gh
   gh auth login
   ```

   Choose `GitHub.com`, `HTTPS`, and `Login with a web browser`.

3. Go to the local repository:

   ```bash
   cd "/Users/critalisia/Documents/Playground/zhixuan-homepage"
   ```

4. Replace `YOUR_USERNAME` below with your exact GitHub username, then create
   and push the public repository:

   ```bash
   gh repo create YOUR_USERNAME.github.io --public --source=. --remote=github --push
   ```

5. Enable GitHub Pages from the `main` branch and `/docs` directory:

   ```bash
   gh api --method POST "repos/YOUR_USERNAME/YOUR_USERNAME.github.io/pages" \
     -F 'source[branch]=main' \
     -F 'source[path]=/docs'
   ```

The website will become available at:

```text
https://YOUR_USERNAME.github.io/
```

## Publish future edits

```bash
cd "/Users/critalisia/Documents/Playground/zhixuan-homepage"
git add docs
git commit -m "Update homepage"
git push github main
```

GitHub Pages normally updates within a few minutes.

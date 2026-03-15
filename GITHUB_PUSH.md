# Push this project to GitHub

## Step 1: Create the repo on GitHub

1. Open **https://github.com/new**
2. **Repository name:** type exactly: `MAA-REAL-ESTATE1`
3. Choose **Public**
4. **Do not** add README, .gitignore, or license (repo must be empty)
5. Click **Create repository**

## Step 2: Push from your PC

In Git Bash (from this project folder):

```bash
cd "c:\Users\dasha\Downloads\WhatsApp Chat with Maa Real Estate Consultant\real estate"
git remote set-url origin https://github.com/KALKI16108/MAA-REAL-ESTATE1.git
git push -u origin main
```

If Git asks for **Username**: your GitHub username is `KALKI16108`  
If Git asks for **Password**: use a **Personal Access Token**, not your GitHub password.

### Create a Personal Access Token (if push asks for password)

1. GitHub → **Settings** (your profile) → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. **Generate new token (classic)** → give it a name → enable **repo** → **Generate token**
3. Copy the token. When `git push` asks for **Password**, paste this token.

---

If you see **"Repository not found"**: the repo name on GitHub must be exactly `MAA-REAL-ESTATE1` and under the account **KALKI16108**. Check the repo URL in your browser.

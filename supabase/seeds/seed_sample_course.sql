-- Sample course: "Git & GitHub basics" (written for ASCI, 2026-11-19).
-- Owned by the first admin account; edit or delete it from the course studio.
-- Run once after 20261119030000_courses_core.sql. Re-running is a no-op (checks the slug).
do $seed$
declare
  owner uuid := (select id from public.profiles where role = 'admin' order by created_at limit 1);
  c uuid;
  m1 uuid; m2 uuid; m3 uuid; m4 uuid;
begin
  if owner is null then raise exception 'No admin profile to own the sample course'; end if;
  if exists (select 1 from public.courses where slug = 'git-and-github-basics') then return; end if;

  insert into public.courses (slug, title, subtitle, description, topic_id, level, outcomes, prerequisites, instructor_id, status)
  values (
    'git-and-github-basics',
    'Git & GitHub basics',
    'Track your code, undo mistakes, work on branches and share projects on GitHub.',
    $md$Git is the version-control tool almost every software team uses. This short, hands-on course takes you from installing Git to opening your first pull request on GitHub.

You'll type every command yourself in a terminal, so keep one open while you read. Each lesson is short and builds on the one before it.$md$,
    (select id from public.topics where slug = 'tools-workflow'),
    'beginner',
    array[
      'Explain what Git does and why teams rely on it',
      'Create a repository and record changes as commits',
      'Read history and see exactly what changed',
      'Undo mistakes without losing work',
      'Work on branches and merge them, including conflicts',
      'Publish a project on GitHub and open a pull request'
    ],
    array['You can open a terminal (Command Prompt, PowerShell, Terminal or a shell)', 'A free GitHub account for the last module'],
    owner,
    'published'
  ) returning id into c;

  insert into public.course_modules (course_id, title, position) values (c, 'Getting started', 0) returning id into m1;
  insert into public.course_modules (course_id, title, position) values (c, 'Everyday Git', 1) returning id into m2;
  insert into public.course_modules (course_id, title, position) values (c, 'Branches', 2) returning id into m3;
  insert into public.course_modules (course_id, title, position) values (c, 'Working with GitHub', 3) returning id into m4;

  -- ───────────── Module 1 ─────────────
  insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
  (c, m1, 'What Git is and why teams use it', 'reading', 0, 6, $md$## The problem Git solves

Without version control, code history looks like `project-final.zip`, `project-final-v2.zip`, `project-final-REAL.zip`. You can't easily see what changed, who changed it, or go back to the version that worked yesterday.

**Git** records snapshots of your project called **commits**. Each commit stores:

- what every tracked file looked like at that moment,
- who made it and when,
- a short message explaining *why*.

## Why teams rely on it

- **Undo with confidence.** Any commit can be revisited or reverted.
- **Work in parallel.** Branches let several people change the same project without stepping on each other.
- **Review before merging.** Changes can be discussed line by line before they reach the main code.
- **Works offline.** Every copy of a repository has the full history, so most commands need no network.

## Git vs GitHub

| Git | GitHub |
|---|---|
| A program on your computer | A website that hosts Git repositories |
| Tracks history locally | Adds sharing, pull requests, issues and reviews |
| Free and open source | One of several hosts (GitLab and Bitbucket are others) |

You'll learn Git first, then use GitHub in the last module.$md$),

  (c, m1, 'Install and configure Git', 'reading', 1, 8, $md$## Install

- **Windows:** download the installer from [git-scm.com](https://git-scm.com/downloads) and accept the defaults. It also installs *Git Bash*.
- **macOS:** run `git --version` in Terminal. If Git isn't installed, macOS offers to install the Command Line Tools.
- **Linux (Debian/Ubuntu):** `sudo apt install git`

Check it worked:

```bash
git --version
```

## Tell Git who you are

Every commit records an author. Set your name and email once per computer:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Use the same email as your GitHub account so commits link to your profile.

## Two useful defaults

```bash
# Name the first branch "main" in new repositories
git config --global init.defaultBranch main

# See your settings
git config --global --list
```

> `--global` saves the setting for your user account. Leave it out to set something for one repository only.$md$);

  -- ───────────── Module 2 ─────────────
  insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
  (c, m2, 'Your first repository: init, add, commit', 'reading', 0, 10, $md$## Create a repository

```bash
mkdir hello-git
cd hello-git
git init
```

`git init` creates a hidden `.git` folder. That folder *is* the repository: it holds all history.

## The three areas

1. **Working directory** — the files you edit.
2. **Staging area** — the changes you've chosen for the next commit.
3. **Repository** — the commits you've saved.

## Make a commit

Create a file, then stage and commit it:

```bash
echo "# Hello Git" > README.md
git status          # README.md is "untracked"
git add README.md   # stage it
git status          # now "Changes to be committed"
git commit -m "Add README"
```

`git add .` stages every change in the current folder. Staging lets you commit related changes together even if you edited several things.

## Writing good commit messages

- Start with a verb: *Add*, *Fix*, *Remove*, *Update*.
- Keep the first line short (about 50 characters).
- Say **why** when it isn't obvious: `Fix login redirect when the session expires`.

## Ignore files you never want to commit

Create a `.gitignore` file and list patterns, one per line:

```text
node_modules/
.env
*.log
```

Never commit passwords or API keys. Once a secret is in history, assume it has leaked and change it.$md$),

  (c, m2, 'Reading history: status, log and diff', 'reading', 1, 8, $md$## Where am I?

```bash
git status
```

Shows the current branch, staged changes, unstaged changes and untracked files. Run it often.

## What changed?

```bash
git diff            # unstaged changes
git diff --staged   # staged changes (what the next commit will contain)
```

Lines starting with `+` were added; lines starting with `-` were removed.

## What happened before?

```bash
git log                 # full history, newest first (press q to quit)
git log --oneline       # one line per commit
git log --oneline --graph --all   # include branches as a graph
```

Each commit has an ID (a *hash*) such as `3f2a9c1`. You only need the first 7 or so characters to refer to it.

## Look at one commit

```bash
git show 3f2a9c1
```

## Who changed this line?

```bash
git blame README.md
```

Useful for finding the commit — and its message — behind a confusing line.$md$),

  (c, m2, 'Undoing changes safely', 'reading', 2, 10, $md$Pick the command by **where** the change is.

## Not staged yet: throw away edits to a file

```bash
git restore README.md
```

This discards your uncommitted edits to that file. They can't be recovered, so check `git diff` first.

## Staged by mistake: unstage, keep the edits

```bash
git restore --staged README.md
```

## Fix the last commit (not shared yet)

Forgot a file or made a typo in the message?

```bash
git add forgotten-file.txt
git commit --amend -m "Add README and setup notes"
```

Only amend commits you haven't pushed. Amending rewrites history.

## Undo a commit that's already shared

```bash
git revert 3f2a9c1
```

`revert` creates a **new** commit that reverses the old one. History stays intact, so it's safe on shared branches.

## A note on `git reset`

`git reset --hard` moves the branch back and **deletes** uncommitted work. Avoid it until you're comfortable; `restore` and `revert` cover most everyday needs.

## Safety net

```bash
git reflog
```

Lists where your branch has pointed recently. If a commit seems lost after a reset or amend, you can usually find its hash here.$md$);

  -- ───────────── Module 3 ─────────────
  insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
  (c, m3, 'Branches and switching', 'reading', 0, 8, $md$A **branch** is a movable name pointing at a commit. Work on a branch doesn't affect other branches until you merge it.

## Create and switch

```bash
git switch -c add-contact-page   # create and switch
git branch                       # list branches; * marks the current one
git switch main                  # go back
```

> Older tutorials use `git checkout -b`. It does the same thing; `git switch` is clearer.

## A typical flow

```bash
git switch -c fix-typo
# edit files…
git add .
git commit -m "Fix typo in README"
git switch main
```

Your fix lives on `fix-typo` until you merge it.

## Name branches by purpose

`add-search`, `fix-login-redirect`, `docs-install-steps` — short, lowercase, words joined by dashes.

## Delete a finished branch

```bash
git branch -d fix-typo
```

`-d` refuses to delete a branch whose work isn't merged yet, which protects you from losing commits.$md$),

  (c, m3, 'Merging and resolving conflicts', 'reading', 1, 12, $md$## Merge a branch

Switch to the branch you want to update, then merge the other one into it:

```bash
git switch main
git merge add-contact-page
```

If `main` hasn't moved since the branch was created, Git simply moves `main` forward (a *fast-forward*). Otherwise it creates a *merge commit* joining both histories.

## When conflicts happen

A conflict means both branches changed the same lines. Git stops and marks the file:

```text
<<<<<<< HEAD
Contact us at hello@example.com
=======
Email the team: team@example.com
>>>>>>> add-contact-page
```

- The part above `=======` is what's on your current branch.
- The part below is what's coming from the other branch.

## Resolve it

1. Edit the file so it contains the final text you want and remove the marker lines.
2. Stage the file: `git add contact.md`
3. Finish the merge: `git commit`

Changed your mind half-way?

```bash
git merge --abort
```

## Fewer conflicts

- Keep branches short-lived and merge often.
- Pull the latest `main` into your branch before a big change.
- Avoid reformatting whole files in the same commit as real changes.$md$);

  -- ───────────── Module 4 ─────────────
  insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
  (c, m4, 'Push your repository to GitHub', 'reading', 0, 10, $md$## Create an empty repository on GitHub

On github.com choose **New repository**, give it a name and leave *Add a README* unticked (you already have one locally).

## Connect and push

GitHub shows the exact commands. They look like this:

```bash
git remote add origin https://github.com/your-name/hello-git.git
git push -u origin main
```

- `origin` is the conventional name for your main remote.
- `-u` remembers the connection, so later you only type `git push`.

## Signing in

GitHub doesn't accept your account password for Git over HTTPS. Use one of:

- **GitHub CLI:** install `gh`, run `gh auth login`, and follow the prompts.
- **Git Credential Manager:** included with Git for Windows; it opens a browser sign-in the first time you push.
- **SSH keys:** generate a key and add it to your GitHub settings, then use the SSH remote URL.

## Clone an existing repository

```bash
git clone https://github.com/owner/project.git
cd project
```

Cloning downloads the full history and sets up `origin` for you.

## Stay up to date

```bash
git pull
```

`pull` fetches new commits from the remote and merges them into your current branch.$md$),

  (c, m4, 'Pull requests and code review', 'reading', 1, 10, $md$A **pull request** (PR) asks to merge one branch into another, with a place to discuss the change first.

## Open one

```bash
git switch -c improve-readme
# edit README.md…
git add README.md
git commit -m "Explain how to run the project"
git push -u origin improve-readme
```

GitHub then shows a **Compare & pull request** button. Add a title and describe:

- **what** changed,
- **why** it changed,
- **how** to check it (steps, screenshots).

## Review

Reviewers can comment on specific lines, suggest edits or approve. Push more commits to the same branch to answer feedback; the PR updates automatically.

## Merge and clean up

After approval, click **Merge**. Then locally:

```bash
git switch main
git pull
git branch -d improve-readme
```

## Contributing to someone else's project

You usually can't push to their repository. Instead **fork** it (your own copy on GitHub), push your branch to the fork, and open the pull request from there.

## Where to go next

- Practise on your own projects: commit small, commit often.
- Read the free [Pro Git book](https://git-scm.com/book/en/v2) for the full picture.$md$);
end
$seed$;

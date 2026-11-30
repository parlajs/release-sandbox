# release-sandbox

Test bed for Parla's release flow: changesets, npm staged publishing, trusted publishing (OIDC).
It publishes [`@parlajs/release-probe`](https://www.npmjs.com/package/@parlajs/release-probe).

1. First release, from a local machine: `pnpm exec changeset version`, commit, then `pnpm release --no-stage`
   and `git push origin --tags`.
2. On npm, add a trusted publisher for `release.yml`, environment `release-npm`, stage only.
3. Add a changeset and merge the release PR: the push stages the version, with no tags.
4. Approve it on npm, then run the Release workflow by hand: `changeset git-tag` tags the current versions and the action
   creates their GitHub releases. It fails first if a version is not on npm yet, or was published from another commit.

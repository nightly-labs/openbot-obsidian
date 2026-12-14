# OpenBot for Obsidian

Chat with an [OpenBot](https://openbot.run) agent in the right sidebar of your vault.
Ask a question, attach the open Markdown note, or send only the text you select.
You can check the attachment before you send it. The plugin does not change your notes.

## Requirements

- Obsidian 1.11.4 or later with WebRTC support.
- An OpenBot account and access to a server with an agent. You can run the server
  on your computer or a VPS. You can also join a server.
- A network connection. The plugin has no fee. Hosting and model providers can
  charge for use. The [license](LICENSE) permits noncommercial use.

You do not need Obsidian Sync, a vault API plugin, or a copy of the vault on the server.

## Install

In **Settings → Community plugins**, select **Browse**. If **OpenBot** is available,
select **Install** and then **Enable**.

For a manual installation or update, use the [latest release](https://github.com/openbot-hub/openbot-obsidian/releases/latest).

1. Download [openbot.zip](https://github.com/openbot-hub/openbot-obsidian/releases/latest/download/openbot.zip).
2. If OpenBot is enabled, disable it before you replace the files.
3. Extract the `openbot` folder into `.obsidian/plugins/` in your vault. If you changed
   the vault configuration folder, use that folder in place of `.obsidian`.
4. Check that `main.js`, `manifest.json` and `styles.css` are directly in `plugins/openbot/`.
5. Restart Obsidian. In **Settings → Community plugins**, enable community plugins
   and turn on **OpenBot**.

## Connect

1. Select the chat icon in the ribbon or run **OpenBot: Open chat** from the command palette.
2. Enter the email address of your OpenBot account.
3. Keep the default **Account service URL** for an OpenBot account on `openbot.run`.
   This also works when your server runs on your own computer or VPS. If you run
   [your own account service](https://github.com/nightly-labs/openbot/blob/main/docs/self-hosting.md), enter its HTTPS origin,
   for example `https://api.example.com`. Check the address before you request a code.
4. Select **Send sign-in code**. Enter the eight characters from your email.
5. Choose the server and agent. The panel selects the only available option automatically.

If the list is empty, sign in to OpenBot on the host. Open **Server settings → Members**
and turn on **Publish this server**. You can also accept a server invitation in OpenBot.
Then select **Refresh servers** in the sidebar. If the server is offline, start OpenBot
on the host and select **Retry**.

## Ask about a note

- **Attach note** copies the open Markdown note, including changes in the editor.
- **Attach selection** copies only the selected text. You can also select text and run
  **OpenBot: Ask about selected text**. An empty selection clears a previous attachment.
- Open the attachment to review its contents. **Remove** clears it. If you change notes,
  the preview keeps the text you attached. Attach the new note to replace it.
- Enter a question and select **Send**. On desktop, Enter sends and Shift+Enter adds a line.
  On mobile, Enter adds a line. If the message is too long, select a shorter passage.

The message goes to the agent's main chat. You can read recent messages, follow a live reply
and copy text. The plugin does not change any note. Changing agents or servers clears the draft.

## Privacy and sign-out

The account service at `https://api.openbot.run` or the service you select handles email sign-in,
server lists and connection tickets. OpenBot Signal sets up WebRTC. A TURN relay can carry
the encrypted traffic. If WebRTC is slow to connect and both ends support the Team relay,
the plugin can use an encrypted WebSocket connection through Signal.

The plugin reads note text only when you attach it. It includes the file name and
attached text when you send the message. The plugin masks recognized secrets.
Check for other private information before you send. The server stores the message.
The agent's model provider and people with access to the chat can receive it.
Only **Copy** writes a message to the clipboard. The plugin does not read the clipboard.
The plugin does not collect analytics. See [Privacy](PRIVACY.md) for storage details
and the [OpenBot privacy notice](https://github.com/nightly-labs/openbot/blob/main/PRIVACY.md)
for account and server data use.

Closing the panel keeps you signed in. Select **Sign out** before you disable or
remove the plugin, or to change the account service. Sign-out clears the local
session and requests revocation on the account service. Sent messages stay in the chat.

## Verify a download

From version 1.0.3, the [release workflow](.github/workflows/release.yml) creates a GitHub
build attestation for each of the four downloads. To check a file, use the
[GitHub CLI](https://cli.github.com/manual/gh_attestation_verify) in the download directory.
Set the version to the tag you selected. For releases after 1.0.4:

```sh
version=1.0.5
gh attestation verify main.js --repo openbot-hub/openbot-obsidian \
  --source-ref "refs/tags/$version" \
  --signer-workflow openbot-hub/openbot-obsidian/.github/workflows/release.yml
```

Versions 1.0.3 and 1.0.4 were built before the repository moved from `nightly-labs` to
`openbot-hub`. Their attestations stay with the old owner:

```sh
version=1.0.4
gh attestation verify main.js --owner nightly-labs \
  --source-ref "refs/tags/$version" \
  --signer-workflow nightly-labs/openbot-obsidian/.github/workflows/release.yml
```

You can replace `main.js` with `styles.css`, `manifest.json` or `openbot.zip`.
Use the original download. Obsidian can add a marker to the installed JavaScript file.

## Build from source

Use Git, Node.js 22.12 or later and npm. To build a specific release, check out
the tag for that release before you install the dependencies.

```sh
git clone https://github.com/openbot-hub/openbot-obsidian.git
cd openbot-obsidian
npm ci --ignore-scripts
npm run typecheck
npm run build
```

The build writes `dist/openbot.zip` and the three files in `dist/openbot/`.
The `shared/` directory contains the OpenBot sources that the plugin uses. They are based on
[OpenBot](https://github.com/nightly-labs/openbot/tree/921680cd6e8a18e56688411de3bb6643c201e9f5/packages)
and include the WebKit and type safety changes for this plugin.
The plugin uses the Obsidian window for timers. The build reads the Unicode 17 emoji
pattern from `emoji-test-regex-pattern`. It includes the pattern in `main.js`.
The build does not need an OpenBot checkout or a desktop installation.

To update the sources, first build and test the Obsidian plugin in your OpenBot checkout.
Then run `node scripts/sync.mjs /path/to/openbot` in this repository. Check the changes,
build the plugin and compare the three files with the files in the tested build.

After installation, sign in with a test account. Attach a note and remove it.
Send a selection to a test agent, check the reply and sign out.

## Prepare a release

Check that the tag, manifest, package and lockfile use the same version. The tag must point
to the tested commit on `main`. Run the workflow for that tag.

```sh
version=$(node -p 'require("./manifest.json").version')
gh workflow run release.yml --ref "$version"
```

After both jobs pass, download the `openbot` artifact from that run.
Verify all four attestations and compare each file with the tested build.
Publish those four files on the GitHub release for the tag. The workflow does not publish releases.

## License

[PolyForm Noncommercial License 1.0.0](LICENSE). The release includes the required
notices and dependency licenses in `main.js`.

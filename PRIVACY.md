# OpenBot for Obsidian privacy notice

The [OpenBot plugin](README.md) reads text when you attach the open
Markdown note or a selection. This includes unsaved changes. It keeps a copy in the panel
until you remove it, replace it, send the message, change chats, or close the panel. It does
not index the vault, open linked files, or change notes.

When you send a message, the plugin includes the file name and the text you attached.
It masks recognized secrets before the preview and before sending. Other private information
can remain. The plugin sends the message to the selected agent's main chat. The
[Remote Team API](https://github.com/nightly-labs/openbot/blob/main/PRIVACY.md#remote-team-api) carries the chat over an encrypted connection. The server
stores the message in the chat. The agent's provider and other members with chat access
can receive the text. Removing the plugin or signing out does not delete sent messages.

The plugin writes to the clipboard only when you select **Copy**. It does not read the clipboard.

The plugin uses `https://api.openbot.run` or the service you select. It sends an email
address, the sign-in code, a random device ID and the device name `Obsidian` to sign in.
It uses the account service to list servers and get connection tickets. Signal sets up WebRTC.
A TURN relay can carry the encrypted traffic. If WebRTC is slow to connect and both ends
support the Team relay, Signal can carry the encrypted chat over WebSocket.
The plugin has no client analytics.
The [account service](https://github.com/nightly-labs/openbot/blob/main/PRIVACY.md#data-stored-by-the-central-account-service) and server handle sign-in
and chat activity as they do for other connected clients.

The plugin puts the session token, account ID, email address and service address in
Obsidian secret storage. It keeps the device ID and server public keys in local storage
for that vault. It uses the service address, account ID and server ID to find each key.
The keys let it check the server identity on later connections.
Sign-out clears the local session and requests revocation from the account service.
It leaves the device ID and server public keys in place. If the service is offline, revoke
the session in the OpenBot account settings when you have a connection.

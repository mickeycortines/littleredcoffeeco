# ntfy enquiry alerts

This integration publishes to https://ntfy.sh only. No SMS provider or phone number is used.

## Behaviour

- Alert after Gmail accepts a quote or combined enquiry email.
- No alert for updates-only signups or failed submissions.
- Fixed message only; no customer names, emails, phones, comments or event details.
- Best-effort background publish using Cloudflare Pages context.waitUntil, with a four-second timeout.
- ntfy failure does not change a successful submission or the thank-you redirect.
- No automatic retry or durable notification queue. Accepted by ntfy is not proof of phone delivery. Email remains the primary record.

## Cloudflare Pages configuration

Add these server-side environment variables/secrets to the site project, then deploy the code with that configuration:

- NTFY_ENABLED: true (set false or remove to disable)
- NTFY_TOPIC: the exact topic name, stored as a secret
- NTFY_TOKEN: optional access token, stored as a secret, for an authenticated topic

Do not put the topic/token in HTML, frontend JavaScript, git, screenshots or support logs. Enable only production; leave previews disabled unless using a separate test topic.

## Topic privacy

Prefer a reserved, access-controlled topic that denies anonymous reads and writes. A token alone does not protect a public topic. On hosted ntfy.sh, reservation availability depends on the account plan. Alternatively use an unguessable topic generated privately (for example little-red- plus at least 32 random hex characters). Anonymous topics are not private: anyone knowing the name can read or publish. Do not use a phone number, email or predictable company name as the entire topic. Topic names must be 1-64 characters from A-Z, a-z, 0-9, underscore or hyphen.

## Phone

1. Install ntfy from the Apple App Store or Google Play and allow notifications.
2. Subscribe to the exact topic, using server https://ntfy.sh. Set a friendly display name such as Little Red bookings if the app supports it.
3. For a protected topic, configure the same ntfy server account in the app and ensure it can read the topic. Keep the publishing token in the backend only.
4. Enable notification sounds/banners. Ensure Focus, Do Not Disturb, topic muting or battery restrictions are not silencing the app.
5. On Android, enable instant delivery if offered and follow any background/battery prompts. The F-Droid version uses instant delivery by default.
6. For iPhone, use the official hosted server for this integration. Self-hosting would also require iOS upstream push configuration and a code change.
7. After deployment/configuration, submit one clearly labelled test catering enquiry, lock your phone, and confirm the booking email, notification and thank-you page. Do not test customer information on a public topic.

## Tests

node tests/leads.test.mjs
node tests/ntfy.test.mjs
node tests/confirmation.test.mjs

All automated notification requests are mocked. No real alert is sent by these tests.

Official documentation:
- https://docs.ntfy.sh/publish/
- https://docs.ntfy.sh/subscribe/phone/
- https://docs.ntfy.sh/config/#access-control

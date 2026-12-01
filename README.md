# Bulk Email Verifier - MX, DNS, SPF, DMARC and Disposable Check

Verify email lists in bulk with RFC syntax validation, live DNS MX lookup, mail provider detection, SPF and DMARC policy checks, disposable domain filtering, role-account detection, and optional SMTP probing. Built for B2B lead gen, n8n, Make, and Apify MCP.

**[Run it on Apify Store](https://apify.com/kamerozkan/bulk-email-verifier)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/bulk-email-verifier); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/bulk-email-verifier).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/bulk-email-verifier) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "emails": [
    "patrick@stripe.com",
    "info@github.com",
    "test@mailinator.com",
    "bad-email@nonexistent-domain-xyz99.com"
  ],
  "checkSpfDmarc": true,
  "checkSmtp": false,
  "deduplicate": true
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/bulk-email-verifier` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~bulk-email-verifier/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "email": "contact@example.com",
    "inputEmail": "contact@example.com",
    "status": "valid",
    "deliverabilityScore": 98,
    "reason": "valid_deliverable",
    "syntaxValid": true,
    "domainExists": true,
    "hasMx": true,
    "mxRecords": [
      "aspmx.l.google.com",
      "alt1.aspmx.l.google.com",
      "alt2.aspmx.l.google.com",
      "aspmx2.googlemail.com",
      "aspmx3.googlemail.com"
    ],
    "mailProvider": "Google Workspace",
    "isDisposable": false,
    "isRoleBased": false,
    "isFreeProvider": false,
    "hasSpf": true,
    "hasDmarc": true,
    "dmarcPolicy": "reject",
    "smtpStatus": "not_checked",
    "isCatchAll": null,
    "didYouMean": null,
    "localPart": "patrick",
    "domain": "stripe.com",
    "verifiedAt": "2026-12-01T15:16:46.449824Z"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/bulk-email-verifier/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.

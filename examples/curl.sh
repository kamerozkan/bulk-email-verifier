#!/usr/bin/env bash
# Run bulk-email-verifier synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~bulk-email-verifier/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"emails": ["patrick@stripe.com", "info@github.com", "test@mailinator.com", "bad-email@nonexistent-domain-xyz99.com"], "checkSpfDmarc": true, "checkSmtp": false, "deduplicate": true}'

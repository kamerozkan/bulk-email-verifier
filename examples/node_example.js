// Run bulk-email-verifier on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "emails": [
    "patrick@stripe.com",
    "info@github.com",
    "test@mailinator.com",
    "bad-email@nonexistent-domain-xyz99.com"
  ],
  "checkSpfDmarc": true,
  "checkSmtp": false,
  "deduplicate": true
};
const run = await client.actor('kamerozkan/bulk-email-verifier').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);

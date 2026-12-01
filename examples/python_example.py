"""Run bulk-email-verifier on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'emails': ['patrick@stripe.com',
            'info@github.com',
            'test@mailinator.com',
            'bad-email@nonexistent-domain-xyz99.com'],
 'checkSpfDmarc': True,
 'checkSmtp': False,
 'deduplicate': True}
run = client.actor("kamerozkan/bulk-email-verifier").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)

## C1. How would you prove that our Xero API connection is working before checking invoices?

I would first complete the OAuth flow and call the Xero connections endpoint:

```http
GET https://api.xero.com/connections
```
if this returns 200 OK and at least one connection with a tenantID, then it proves that the connection to at least one organization.

## C2. If `/connections` works but `GET /Invoices` fails, what would you check?

I would check the status code and make decisions according to that:

- `400` I would check endpoint, query parameters and request format
- `401` I would refresh the token and then try again
- `403` token works but no permission, I would check the scopes and user permissions
- `404` check endpoint URL
- `429` rate limiting, retry after Retry-After 
- `500`/`503` retry later and monitor service status

## C3. What endpoint would you call to check invoices?

I would call:

```http
GET https://api.xero.com/api.xro/2.0/Invoices
```

## C4. How would you check one specific invoice?

If I know the invoice ID, I would call:

```http
GET https://api.xero.com/api.xro/2.0/Invoices/{InvoiceID}
```

If I only know the invoice number, I would use a filter on the invoices endpoint:

```http
GET https://api.xero.com/api.xro/2.0/Invoices?where=InvoiceNumber=="INV-001"
```

## C5. If the invoice API returns 429, how should the backend handle it?

`429` means the request has been rate limited. The backend should not keep retrying immediately. It should:

- Read the response headers, especially any retry or rate-limit information returned by Xero.
- Retry after the recommended delay when available.
- Avoid duplicate writes by making retry logic idempotent.
- Log the rate-limit event for monitoring.
- Return a user-friendly message if the action cannot be completed right away.

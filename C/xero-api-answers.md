# Task C: Xero API Questions

## C1. How would you prove that our Xero API connection is working before checking invoices?

I would first complete the OAuth flow and call the Xero connections endpoint:

```http
GET https://api.xero.com/connections
```

If the request returns a `200 OK` response with at least one tenant, it proves that the access token is valid and that the app is connected to a Xero organisation. I would then store or select the returned `tenantId`, because Accounting API calls such as invoices require it in the `xero-tenant-id` header.

I would also check that the token has the required accounting scopes, especially `accounting.transactions` or `accounting.transactions.read`, before moving on to invoice requests.

## C2. If `/connections` works but `GET /Invoices` fails, what would you check?

I would check the following:

- The request includes the correct `xero-tenant-id` header from `/connections`.
- The access token has the required invoice/accounting scopes.
- The token has not expired. If it has expired, refresh it and retry.
- The endpoint URL is correct, for example `https://api.xero.com/api.xro/2.0/Invoices`.
- The selected tenant is the right organisation and the user has permission to access invoices.
- The request headers are correct, especially `Authorization: Bearer <access_token>` and `Accept: application/json`.
- The error response body and status code, such as `401`, `403`, `404`, `429`, or `500`, to identify whether the issue is authentication, permissions, rate limiting, endpoint format, or a temporary Xero problem.

## C3. What endpoint would you call to check invoices?

I would call:

```http
GET https://api.xero.com/api.xro/2.0/Invoices
```

The request should include:

```http
Authorization: Bearer <access_token>
xero-tenant-id: <tenant_id>
Accept: application/json
```

Optional query parameters such as `where`, `order`, `page`, or `Statuses` can be used to filter or paginate invoice results.

## C4. How would you check one specific invoice?

If I know the invoice ID, I would call:

```http
GET https://api.xero.com/api.xro/2.0/Invoices/{InvoiceID}
```

If I only know the invoice number, I would use a filter on the invoices endpoint, for example:

```http
GET https://api.xero.com/api.xro/2.0/Invoices?where=InvoiceNumber=="INV-001"
```

In both cases, I would include the same `Authorization`, `xero-tenant-id`, and `Accept` headers.

## C5. If the invoice API returns 429, how should the backend handle it?

`429` means the request has been rate limited. The backend should not keep retrying immediately. It should:

- Read the response headers, especially any retry or rate-limit information returned by Xero.
- Retry after the recommended delay when available.
- Use exponential backoff with jitter if no exact retry time is provided.
- Queue or delay non-urgent invoice sync jobs instead of failing the whole system.
- Avoid duplicate writes by making retry logic idempotent.
- Log the rate-limit event for monitoring.
- Return a user-friendly message if the action cannot be completed right away.

For background syncs, I would let the job retry later. For user-triggered requests, I would tell the user the system is temporarily busy and try again automatically or ask them to retry shortly.

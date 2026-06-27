## Structure

```txt
A/
  main.py
B/
  main.py
C/
  xero-api-answers.md
frontend/
  index.html
  style.css
  script.js
  assets/
  PROJECT_WALKTHROUGH.md
```

## Task A: Mystic Waves

Python solution:

```bash
python A/main.py
```

The sequence alternates between `x` and `-x`, so the total is `0` when `n` is even and `x` when `n` is odd.

## Task B: CargoCraft Fleet

Python solution:

```bash
python B/main.py
```

The solution prints the minimum and maximum possible number of crafts using craft sizes `4` and `6`, or `-1` when the total cannot be formed.

## Task C: API Questions

Written answers are in:

```txt
C/xero-api-answers.md
```

## Task D: Frontend Coding Test

The frontend task is in:

```txt
frontend/
```

To run it, open this file directly in a browser:

```txt
frontend/index.html
```

No build step, package install, or dev server is required.

The page includes:

- product image, name, price, stock, and description
- two variant dimensions: color and size
- price and stock updates when variants change
- quantity control with stock limits
- disabled add-to-cart for out-of-stock SKUs
- mock product detail API
- mock add-to-cart API
- loading, API error, success, and failure states

More details about the frontend implementation are available in:

```txt
frontend/PROJECT_WALKTHROUGH.md
```

t = int(input())
for i in range(t):
    n = int(input())
    if n < 4 or n % 2 != 0:
        print(-1)
        continue

    x = n // 6
    left = n % 6
    if left == 2 or left == 4:
        x += 1

    y = n // 4

    print(x, y)

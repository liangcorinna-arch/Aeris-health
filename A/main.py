t = int(input())
for i in range(t):
    x, n = map(int, input().split(' '))
    print(x * (n % 2))

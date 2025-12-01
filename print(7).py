
"""""""""""""""
A= int(input())
N = int(input())
if 0 <= A <= 100:
    if 0 <= N <= 100:
        age = A + N
print(age)123
"""""""""
'''''''''
n = input()
p = []
for i in range(len(n)):
    c = int(n[i])
    p.append(c)
summa = 0
mult = 1
for i in range(len(p)):
    summa += p[i]
    mult *= p[i]
print(summa, mult)
'''
"""""""""""""""
N = int(input())
seq = []
count = 0
while count != N:
    seq.append(int(input()))
    count += 1
for i in range(len(seq)//2):
    if seq[i] != seq[len(seq) - i - 1]:
        print('NO')
else:
    print('YES')
"""""
N = int(input())
seq = list(map, int((input()).split))
newseq = seq[:N]
print(newseq)
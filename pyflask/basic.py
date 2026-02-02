import sys
from datetime import datetime, timedelta, timezone, UTC
from dotenv import load_dotenv
print(load_dotenv())
print(datetime.now().timestamp())
print(datetime.now(UTC))
print(datetime.now(timezone.utc))
print((datetime.now() + timedelta(hours=5)).timestamp())
print(datetime.now(UTC) + timedelta(hours=5))
print(datetime.now(timezone.utc) + timedelta(hours=5))

hi: int = 5
print(sys.getrefcount(hi))

hello: int = 6
print(sys.getrefcount(hello))
print("The value for the variable is " + str(hi))
print(f"The value for the variable is {hi}")
print(type(hi), hi)
hi1: str = "5"
print(type(hi1), hi1)
hi2: float = 5
print(type(hi2), hi2)
hi3: int = 5.3
print(type(hi3), hi3)
tasks: list[int] = []
print(type(tasks), tasks)
tasks.extend([1, 2, 3, 4, 5, 5])
print(type(tasks), tasks)

floatTasks: list[int] = []
print(type(floatTasks), floatTasks)
floatTasks.extend([1, 2, 3])
print(type(floatTasks), floatTasks)

floatTasks1: list[float] = []
print(type(floatTasks1), floatTasks1, id(floatTasks1))
floatTasks1.extend([1, 2, 3])
print("After: ", type(floatTasks1), floatTasks1, id(floatTasks1))

i: int = 2545678222222
j: int = 2545678222221
j: int = j + 1
print(id(i), i)
print(id(j), j)

k: int = 2545678222222
l: int = 2545678222221 + 1
print(id(k), k)
print(id(l), l)

# m:int = int(input("Enter the first number:"))
# n:int = int(input("Enter the second number:"))
# print(id(m),m)
# print(id(n),n)

m1: int = 2345678
n1: int = 2345678
print(id(m1), m1)
print(id(n1), n1)
h = 56789012345


def func():
    i = 56789012345
    print(id(i), i)


print(id(h), h)
func()

y = -6
print(f"ref count of{y}", sys.getrefcount(y))
z = -6
print(id(y), y)
print(id(z), z)

y = -6234567
print(sys.getrefcount(y))
z = -6234567
print(id(y), y)
print(id(z), z)

y = -4
print(sys.getrefcount(y))
z = int("-4")
print(id(y) == id(z))

y = 256
print(sys.getrefcount(y))
z = int("256")
print(id(y) == id(z))

tpl = (1, 2, 3)
# tpl[0] = 2
print(tpl)
# tpl.append(4)
print(tpl)

tpl = 1
print(type(tpl))

tpl = (1,)
print(type(tpl))
print(float(tpl[0]), tpl)

my_tuple = (1, [2, 3], 4)
print(id(my_tuple), my_tuple)

my_tuple[1].append(99)

print(my_tuple)
print(id(my_tuple), my_tuple)

my_tuple = (1, 2, 3)
print(id(my_tuple), my_tuple)

my_tuple_list = list(my_tuple)
my_tuple_list[1] = 0
my_tuple = tuple(my_tuple_list)
print(id(my_tuple), my_tuple)

tp3 = ()
print(type(tp3), tp3, id(tp3))
tp1 = (1, 2)
print(type(tp1), tp1, id(tp1))
tp2 = (3, 4)
tp1 = tp1 + tp2
print(type(tp1), tp1, id(tp1))

# my_tuple = (1, [2, 3], 4)
# my_dict = {my_tuple: "Daksina"}

diverse_dict = {
    "name": "Daksina",
    43: "The Answer",
    3.14: "Pi",
    2 + 3j: "Complex Number",
    True: "Boolean Key",
    None: "The Void",
    (1, 2, 3): "Tuple Key",
    range(5): "Range Object",
    frozenset([1, 2]): "Frozen Set Key",
    b"hello": "Bytes Key",
}

print(diverse_dict[(1, 2, 3)])

diverse_set = {
    "Hello",
    100,
    99.9,
    1j,
    False,
    None,
    (10, 20),
    range(3),
    frozenset({7, 8}),
    b"data",
}

print(diverse_set)

for element in diverse_set:
    print(f"Type: {type(element)}, Value: {element}")


for key, val in diverse_dict.items():
    print(f"Key Found: {key} and Value Found: {val}")

test = {1: "Integer", True: "Boolean"}
print(test)

w = -7
print(f"ref count of{w}", sys.getrefcount(w))

# print(int('s'))

a = [1, 2]
b = a
# b = list(a)
print(f"Id of a: {a} is {id(a)} and Id of b: {b} is {id(b)}")
b.append(3)
print(f"Id of a: {a} is {id(a)} and Id of b: {b} is {id(b)}")

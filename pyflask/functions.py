from typing import TypedDict, cast
from main import get_int_input

r = get_int_input("Enter the input: ")
print(r)


def func(s: str) -> int:
    return s


print(type(func(1)))


def dicts(arr1: list[str], arr2: list[object]) -> dict[str, object]:
    dict1 = dict(zip(arr1, arr2))
    return dict1


keys: list[str] = ["name", "age", "role"]
values: list[object] = ["Daksina", 22, "Admin"]

print(dicts(keys, values))


class UserProfile(TypedDict, total=False):
    name: str
    age: int
    role: str


# user: UserProfile = {
#     "name": "Daksina",
#     "age": 22,
#     "role": "Admin"
# }


def dicts(arr1: list[str], arr2: list[object]) -> UserProfile:
    return cast(UserProfile, zip(arr1, arr2))
    print("Hi", zip(arr1, arr2))
    print(type(zip(arr1, arr2)))


keys: list[str] = ["name", "age", "role"]
values: list[object] = ["Daksina", 22, "Admin"]

dicts(keys, values)
result = dicts(keys, values)
print(result)
print(type(result))

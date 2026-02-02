from typing import Union, Optional


def func(c: Union[bool | None, str] = "None", d: Optional[bool | str] = None):
    is_offer = c
    opt_offer = d
    return [c, d]


print(func())
# print(is_offer == opt_offer)
# print(type(is_offer) == type(opt_offer))


def func(*s):
    return list(s)


print(func((2,), ("3",), (4,)))

car = {"brand": "BMW", "model": "GT", "year": 2003}

x = car.items()

print(x)

bike = {}
print(type(bike))


y = bike.items()

print(y)


def parent(fun):
    def child():
        return fun().upper()

    return child


@parent
def fun():
    return "Hello"


print(fun())
print(parent(fun)())

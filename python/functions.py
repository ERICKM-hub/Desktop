#function presentation
# created a dictionary called people to carry name and place where each person resides
def f(person):
    return person["name"]

people = [
    {"name": "erick", "area": "eastleigh"},
    {"name": "peshie", "area": "kiambu"},
    {"name": "Aggie", "area": "Thika"}
]

people.sort(key=f) #or use lambda   people.sort(key=lambda)
print(people)       #               people:person["name"]

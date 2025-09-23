# class = Flight
# the maximum capacity is 3

class Flight:
    def __init__(self, capacity):
        self.capacity = capacity
        self.passengers = []

    def add_passenger(self, name):
        if not self.open_seats():
            return False
        self.passengers.append(name)
        return True

    def open_seats(self):
        return self.capacity - len(self.passengers)


# Create a flight with capacity 3
flight = Flight(5)

people = ["Erick", "Peshie", "Aggie", "Esther"]
people.append("cleo")
people.append("kim")


for person in people:
    success = flight.add_passenger(person)
    if success:
        print(f"I Added {person} to the flight successfully")
    else:
        print(f"Unfortunately there is no available seat for {person}")
        print(f"")

        #multiline comments below
"""
Defined add_passenger and open_seats inside the class (indentation was wrong).

Used flight = Flight(3) instead of flight:Flight(3) (that’s type hinting, not instantiation).

Corrected method name call: flight.add_passenger(person) instead of flight.add - passengers(person).

Fixed typo: success instead of succes.

Moved the seat check inside add_passenger so it works properly.
"""
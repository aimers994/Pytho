export interface Lesson {
  id: number
  title: string
  description: string
  code: string
  hint: string
}

export const LESSONS: Lesson[] = [
  {
    id: 1,
    title: 'Hello World',
    description: 'Your first Python program. print() shows text on screen.',
    hint: 'Try changing the text inside the quotes and run it again.',
    code: `# Lesson 1: Hello World
# The print() function shows text on screen
# Run this, then change the text and run again!

print("Hello, World!")
print("My name is Radeed")
print("I am learning Python with Pytho")
print("This is my first Python program!")`
  },
  {
    id: 2,
    title: 'Variables',
    description: 'Variables store information. Use = to save a value.',
    hint: 'Change the values and see what prints. Try adding a new variable.',
    code: `# Lesson 2: Variables
# Variables store information for you to use later
# Use the = sign to assign a value

name = "Radeed"
age = 18
city = "Mumbai"
is_learning = True
height = 5.9

# Now print them
print(name)
print(age)
print(city)
print(is_learning)
print(height)`
  },
  {
    id: 3,
    title: 'Printing Variables',
    description: 'Combine text and variables using f-strings.',
    hint: 'f-strings are the modern way to mix text and variables in Python.',
    code: `# Lesson 3: Printing Variables
# f-strings let you mix text and variables cleanly
# Put an f before the quote, then {variable} inside

name = "Radeed"
age = 18
city = "Mumbai"

# Old way (works but messy)
print("My name is " + name)

# f-string way (clean and modern)
print(f"My name is {name}")
print(f"I am {age} years old")
print(f"I live in {city}")
print(f"{name} is {age} years old and lives in {city}")`
  },
  {
    id: 4,
    title: 'Math',
    description: 'Python can do all kinds of math. Try changing the numbers.',
    hint: 'The ** operator means "to the power of". 2 ** 3 = 8.',
    code: `# Lesson 4: Math Operations
# Python can handle all kinds of math

x = 10
y = 3

print(f"{x} + {y} = {x + y}")    # Addition
print(f"{x} - {y} = {x - y}")    # Subtraction
print(f"{x} * {y} = {x * y}")    # Multiplication
print(f"{x} / {y} = {x / y}")    # Division
print(f"{x} ** {y} = {x ** y}")  # Power (10 cubed)
print(f"{x} % {y} = {x % y}")    # Remainder

# Python follows BODMAS/order of operations
result = (x + y) * 2
print(f"({x} + {y}) * 2 = {result}")`
  },
  {
    id: 5,
    title: 'Strings',
    description: 'Strings are text. Python has powerful tools to work with them.',
    hint: 'len() counts characters including spaces.',
    code: `# Lesson 5: Working with Strings

name = "Radeed Zaman"

# String methods
print(name.upper())          # ALL CAPS
print(name.lower())          # all lowercase
print(name.replace("Radeed", "Ahmed"))  # replace text
print(len(name))             # count characters
print(name[0])               # first character
print(name[-1])              # last character

# Check if something is in a string
print("Radeed" in name)      # True
print("John" in name)        # False

# Split a string into a list
words = name.split(" ")
print(words)
print(f"First name: {words[0]}")
print(f"Last name: {words[1]}")`
  },
  {
    id: 6,
    title: 'If / Else',
    description: 'Make decisions in your code based on conditions.',
    hint: 'Indentation (the spaces) matters in Python. Always use 4 spaces inside if/else.',
    code: `# Lesson 6: If / Else Statements
# Python makes decisions using if, elif, else

age = 18

if age >= 18:
    print("You can vote!")
    print("You are an adult.")
else:
    print("Too young to vote.")

print("---")

# Multiple conditions with elif
score = 85

if score >= 90:
    print(f"Score {score}: Grade A - Excellent!")
elif score >= 75:
    print(f"Score {score}: Grade B - Good job!")
elif score >= 60:
    print(f"Score {score}: Grade C - Keep going!")
else:
    print(f"Score {score}: Grade F - Study harder!")

print("---")

# Combining conditions
is_member = True
has_ticket = False

if is_member and has_ticket:
    print("Welcome in!")
elif is_member or has_ticket:
    print("Partial access granted.")
else:
    print("Sorry, no access.")`
  },
  {
    id: 7,
    title: 'Loops',
    description: 'Loops repeat code automatically. No more copy-pasting!',
    hint: 'range(5) gives you 0, 1, 2, 3, 4. range(1, 6) gives 1, 2, 3, 4, 5.',
    code: `# Lesson 7: Loops
# Loops repeat code so you don't have to

# For loop - runs a set number of times
print("Counting up:")
for i in range(5):
    print(f"  Count: {i}")

print("---")

# Loop through a list
fruits = ["apple", "mango", "banana", "strawberry"]
print("Fruits I like:")
for fruit in fruits:
    print(f"  {fruit}")

print("---")

# While loop - runs while condition is true
print("Countdown:")
count = 5
while count > 0:
    print(f"  {count}...")
    count = count - 1
print("  Blast off!")

print("---")

# Loop with calculation
total = 0
for num in range(1, 6):
    total = total + num
    print(f"  Running total: {total}")
print(f"Sum of 1 to 5 = {total}")`
  },
  {
    id: 8,
    title: 'Functions',
    description: 'Functions are reusable blocks of code you can call anytime.',
    hint: 'def defines a function. return sends a value back. Call it by name with ().',
    code: `# Lesson 8: Functions
# Functions let you write code once and reuse it

# Basic function
def greet(name):
    print(f"Hello, {name}! Welcome to Pytho.")

# Function that returns a value
def add(a, b):
    return a + b

# Function with default value
def power(base, exponent=2):
    return base ** exponent

# Function with multiple returns
def check_age(age):
    if age >= 18:
        return "adult"
    else:
        return "minor"

# --- Call the functions ---
greet("Radeed")
greet("World")

print("---")

result = add(10, 5)
print(f"10 + 5 = {result}")

print("---")

print(f"3 squared = {power(3)}")       # uses default exponent=2
print(f"2 cubed = {power(2, 3)}")      # uses exponent=3

print("---")

status = check_age(18)
print(f"Age 18 is: {status}")
status2 = check_age(15)
print(f"Age 15 is: {status2}")`
  }
]

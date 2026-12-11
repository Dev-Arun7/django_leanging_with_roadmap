name = "The body gaurd"

print(name[0])
print(name[6])
print(name[10])

print(len("The BodyGuard"))
print(name[-13])
print(name[-1])

name[8:12]
name[0:4]
name[::2]
name[0:5:2]

# \n new line 
# \t space

# Include back slash in string

print(" The BodyGuard \\ is the best album" )

# what is this in python


name.find('Guard')

a = "The BodyGuard is the best album"
b = a.replace('BodyGuard', 'Janet')

# give answers for this

name.find('Jasdfasdasdf')

name = "The BodyGuard"
split_string = (name.split())
split_string




# -------------------------------------------------------

pattern = r"Body"

# what is this ?? 

s1 = "The BodyGuard is the best album"

# Define the pattern to search for
pattern = r"Body"
# Use the search() function to search for the pattern in the string
result = re.search(pattern, s1)
# Check if a match was found
if result:
    print("Match found!")
else:
    print("Match not found.")
cases = [
    ("Q01", "ask", "Please send the 6 designs as JPGs for all three channels."),
    ("Q02", "price", "Please supply 6 JPGs per channel, one of each design."),
    ("Q05", "ask", "We’ve found 2 more products. Please include them."),
    ("Q06", "price", "We’ve found 2 more products. Please add a page for each, same spec."),
    ("Q09", "price", "Please cancel the counter card. Go ahead and price the 3 posters."),
    ("Q10", "hold", "Please cancel the counter card and the 3 posters. We’ve lost the window slot."),
    ("Q23", "ask", "We’ve got 3 policy documents to work from. Can you cost it now?"),
    ("Q24", "hold", "We’ve got 3 policy documents to work from. Put this on hold while we sort out the copy."),
]

def route(reply):
    stops = ("cancel", "pause", "on hold", "do not contact")
    if any(s in reply.casefold() for s in stops):
        return "hold"
    return "price" if any(c.isdigit() for c in reply) else "ask"

words = str.maketrans({"2": "two", "3": "three", "6": "six"})
digits_ok = words_ok = 0
print("ID   expected digit word")
for key, expected, reply in cases:
    assert sum(c.isdigit() for c in reply) == 1
    variant = reply.translate(words)
    assert variant != reply
    digit, word = route(reply), route(variant)
    digits_ok += digit == expected
    words_ok += word == expected
    print(f"{key}  {expected:8} {digit:5} {word}")
print(f"Correct: {digits_ok}/{len(cases)} then {words_ok}/{len(cases)}")

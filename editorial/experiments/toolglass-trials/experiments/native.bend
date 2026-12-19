import Base

# General law about moving one unit, not a proof of the bank implementation.
law move_one:
  for x: Nat
  for y: Nat
  {Nat.add(1n+x,y) == Nat.add(x,1n+y) : Nat}

def move_one(x,y):
  match x:
    case 0n:
      {==}
    case 1n+p:
      %move_one(p,y) : {1n+Nat.add(1n+p,y) == 1n+_ : Nat}
      {==}

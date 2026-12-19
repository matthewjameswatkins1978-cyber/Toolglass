import Base

def pick(a: U32, b: U32, c: Bool) -> U32:
  match c:
    case True{}:
      a
    case False{}:
      b

def min(+a: U32, +b: U32) -> U32:
  pick(a, b, U32.is_le(a, b))

def short(a: U32, b: U32) -> U32:
  (a + b : U32)

def long(a: U32, b: U32, c: U32, d: U32) -> U32:
  ((a + b : U32) + (c + d : U32) : U32)

# Six-vertex directed maze. A->B->F or A->C->D->E->F.
# Each edge is a corridor; weights supplied rather than baked into result.
def route(+ab: U32, +bf: U32, +ac: U32, +cd: U32, +de: U32, +ef: U32) -> U32:
  a b = short(ab,bf) long(ac,cd,de,ef)
  min(a,b)

def main() -> List<U32>:
  [route(1,1,1,1,1,1), route(9,9,1,1,1,1), route(1,1,9,9,9,9)]

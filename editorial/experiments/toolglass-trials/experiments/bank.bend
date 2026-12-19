import Base

def settle(+a: U32, +b: U32, +n: U32, ok: Bool) -> List<U32>:
  match ok:
    case True{}:
      [(a - n : U32), (b + n : U32)]
    case False{}:
      [a,b]

def transfer(+a: U32, +b: U32, +n: U32, fresh: Bool) -> List<U32>:
  match fresh:
    case True{}:
      settle(a,b,n,U32.is_le(n,a))
    case False{}:
      [a,b]

def main() -> List<List<U32>>:
  [transfer(10,5,3,True{}), transfer(10,5,11,True{}), transfer(7,8,3,False{})]

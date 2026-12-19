import Base

def alive(a: Bool, b: Bool) -> U32:
  match a b:
    case True{} True{}:
      1
    case True{} False{}:
      1
    case False{} True{}:
      1
    case False{} False{}:
      0

def rule(+old: U32, +n: U32) -> U32:
  alive(U32.is_eq(n,3),Bool.and(U32.is_eq(old,1),U32.is_eq(n,2)))

def bit(c: Bool) -> U32:
  match c:
    case True{}:
      1
    case False{}:
      0

def cell(board: U32, mask: U32) -> U32:
  bit(U32.is_ne(U32.and(board,mask),0))

def step(+board: U32) -> List<U32>:
  [
    rule(cell(board,1), ((cell(board,2) + cell(board,32) : U32) + cell(board,64) : U32)),
    rule(cell(board,2), ((((cell(board,1) + cell(board,4) : U32) + cell(board,32) : U32) + cell(board,64) : U32) + cell(board,128) : U32)),
    rule(cell(board,4), ((((cell(board,2) + cell(board,8) : U32) + cell(board,64) : U32) + cell(board,128) : U32) + cell(board,256) : U32)),
    rule(cell(board,8), ((((cell(board,4) + cell(board,16) : U32) + cell(board,128) : U32) + cell(board,256) : U32) + cell(board,512) : U32)),
    rule(cell(board,16), ((cell(board,8) + cell(board,256) : U32) + cell(board,512) : U32)),
    rule(cell(board,32), ((((cell(board,1) + cell(board,2) : U32) + cell(board,64) : U32) + cell(board,1024) : U32) + cell(board,2048) : U32)),
    rule(cell(board,64), (((((((cell(board,1) + cell(board,2) : U32) + cell(board,4) : U32) + cell(board,32) : U32) + cell(board,128) : U32) + cell(board,1024) : U32) + cell(board,2048) : U32) + cell(board,4096) : U32)),
    rule(cell(board,128), (((((((cell(board,2) + cell(board,4) : U32) + cell(board,8) : U32) + cell(board,64) : U32) + cell(board,256) : U32) + cell(board,2048) : U32) + cell(board,4096) : U32) + cell(board,8192) : U32)),
    rule(cell(board,256), (((((((cell(board,4) + cell(board,8) : U32) + cell(board,16) : U32) + cell(board,128) : U32) + cell(board,512) : U32) + cell(board,4096) : U32) + cell(board,8192) : U32) + cell(board,16384) : U32)),
    rule(cell(board,512), ((((cell(board,8) + cell(board,16) : U32) + cell(board,256) : U32) + cell(board,8192) : U32) + cell(board,16384) : U32)),
    rule(cell(board,1024), ((((cell(board,32) + cell(board,64) : U32) + cell(board,2048) : U32) + cell(board,32768) : U32) + cell(board,65536) : U32)),
    rule(cell(board,2048), (((((((cell(board,32) + cell(board,64) : U32) + cell(board,128) : U32) + cell(board,1024) : U32) + cell(board,4096) : U32) + cell(board,32768) : U32) + cell(board,65536) : U32) + cell(board,131072) : U32)),
    rule(cell(board,4096), (((((((cell(board,64) + cell(board,128) : U32) + cell(board,256) : U32) + cell(board,2048) : U32) + cell(board,8192) : U32) + cell(board,65536) : U32) + cell(board,131072) : U32) + cell(board,262144) : U32)),
    rule(cell(board,8192), (((((((cell(board,128) + cell(board,256) : U32) + cell(board,512) : U32) + cell(board,4096) : U32) + cell(board,16384) : U32) + cell(board,131072) : U32) + cell(board,262144) : U32) + cell(board,524288) : U32)),
    rule(cell(board,16384), ((((cell(board,256) + cell(board,512) : U32) + cell(board,8192) : U32) + cell(board,262144) : U32) + cell(board,524288) : U32)),
    rule(cell(board,32768), ((((cell(board,1024) + cell(board,2048) : U32) + cell(board,65536) : U32) + cell(board,1048576) : U32) + cell(board,2097152) : U32)),
    rule(cell(board,65536), (((((((cell(board,1024) + cell(board,2048) : U32) + cell(board,4096) : U32) + cell(board,32768) : U32) + cell(board,131072) : U32) + cell(board,1048576) : U32) + cell(board,2097152) : U32) + cell(board,4194304) : U32)),
    rule(cell(board,131072), (((((((cell(board,2048) + cell(board,4096) : U32) + cell(board,8192) : U32) + cell(board,65536) : U32) + cell(board,262144) : U32) + cell(board,2097152) : U32) + cell(board,4194304) : U32) + cell(board,8388608) : U32)),
    rule(cell(board,262144), (((((((cell(board,4096) + cell(board,8192) : U32) + cell(board,16384) : U32) + cell(board,131072) : U32) + cell(board,524288) : U32) + cell(board,4194304) : U32) + cell(board,8388608) : U32) + cell(board,16777216) : U32)),
    rule(cell(board,524288), ((((cell(board,8192) + cell(board,16384) : U32) + cell(board,262144) : U32) + cell(board,8388608) : U32) + cell(board,16777216) : U32)),
    rule(cell(board,1048576), ((cell(board,32768) + cell(board,65536) : U32) + cell(board,2097152) : U32)),
    rule(cell(board,2097152), ((((cell(board,32768) + cell(board,65536) : U32) + cell(board,131072) : U32) + cell(board,1048576) : U32) + cell(board,4194304) : U32)),
    rule(cell(board,4194304), ((((cell(board,65536) + cell(board,131072) : U32) + cell(board,262144) : U32) + cell(board,2097152) : U32) + cell(board,8388608) : U32)),
    rule(cell(board,8388608), ((((cell(board,131072) + cell(board,262144) : U32) + cell(board,524288) : U32) + cell(board,4194304) : U32) + cell(board,16777216) : U32)),
    rule(cell(board,16777216), ((cell(board,262144) + cell(board,524288) : U32) + cell(board,8388608) : U32))
  ]

def main() -> List<U32>:
  step(14336)

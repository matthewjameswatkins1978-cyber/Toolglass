"""Independent, deterministic Toolglass trial oracle. Python standard library only."""
import heapq, json, random
from collections import deque

def route(edges, start, finish, weighted=False):
    q=[(0,(start,))]
    best={}
    while q:
        cost,path=heapq.heappop(q)
        node=path[-1]
        if node in best: continue
        best[node]=cost
        if node==finish: return cost,list(path)
        for a,b,w in edges:
            if a==node and b not in best:
                heapq.heappush(q,(cost+(w if weighted else 1),path+(b,)))
    return None

def life(board, size=5, birth=(3,), survive=(2,3)):
    return [int(sum(board[yy*size+xx] for yy in range(max(0,y-1),min(size,y+2))
                    for xx in range(max(0,x-1),min(size,x+2)) if (xx,yy)!=(x,y))
                in (survive if board[y*size+x] else birth))
            for y in range(size) for x in range(size)]

def bank(initial, transactions):
    balances=initial.copy()
    seen=set()
    receipts=[]
    for ident,a,b,n in transactions:
        if ident in seen: status='duplicate'
        else:
            seen.add(ident)
            if not (0<=a<len(balances) and 0<=b<len(balances)) or a==b or n<=0: status='invalid'
            elif balances[a]<n: status='insufficient'
            else:
                balances[a]-=n; balances[b]+=n; status='accepted'
        assert sum(balances)==sum(initial) and min(balances)>=0
        receipts.append(status)
    return balances,receipts

def main():
    edges=[('A','B',9),('B','F',9),('A','C',1),('C','D',1),('D','E',1),('E','F',1)]
    assert route(edges,'A','F')==(2,['A','B','F'])
    assert route(edges,'A','F',True)==(4,['A','C','D','E','F'])
    assert route(edges,'F','A') is None
    swapped=[(a,b,1 if w==9 else 9) for a,b,w in edges]
    assert route(swapped,'A','F',True)[0]==2
    # Larger reproducible maze: randomly weighted bidirectional grid, each edge present with 75% probability.
    rng=random.Random(1978)
    grid=[]
    for y in range(12):
        for x in range(12):
            for dx,dy in ((1,0),(0,1)):
                if x+dx<12 and y+dy<12 and rng.randrange(4):
                    a=y*12+x;b=(y+dy)*12+x+dx;w=rng.randrange(1,10)
                    grid.extend(((a,b,w),(b,a,w)))
    grid_results=[route(grid,0,143),route(grid,0,143,True)]
    # Fixed 5x5 blinker, dead exterior, synchronous.
    board=[int(bool(14336&(1<<i))) for i in range(25)]
    first=life(board)
    assert first==[int(i in (7,12,17)) for i in range(25)]
    assert life(first)==board
    seed=random.Random(1978)
    garden=[seed.randrange(2) for _ in range(25)]
    variant=life(garden,birth=(3,6))
    for _ in range(10): garden=life(garden)
    # Hundred accounts; deterministic valid and invalid stream; replay after checkpoint
    initial=[100]*100
    rng=random.Random(1978)
    tx=[(i,rng.randrange(100),rng.randrange(100),rng.randrange(1,151)) for i in range(500)]
    tx.extend([(500,0,1,-1),(501,100,1,3),(502,0,0,3),(0,0,1,1),(503,0,1,10001)])
    balances,receipts=bank(initial,tx)
    assert len(balances)==100 and sum(balances)==10000 and min(balances)>=0
    assert receipts[-5:]==['invalid','invalid','invalid','duplicate','insufficient']
    assert bank(initial,tx)==(balances,receipts)
    pairs=[bank([10,5],[(0,0,1,3)])[0],bank([10,5],[(0,0,1,11)])[0],bank([10,5],[(0,0,1,3),(0,0,1,3)])[0]]
    report={'labyrinth':{'bend_expected':[2,4,2],'grid':grid_results},
      'garden':{'bend_expected':first,'seeded_generation_10':garden,'highlife_generation_1':variant},
      'bank':{'bend_expected':pairs,'total':sum(balances),'minimum':min(balances),'receipt_counts':{s:receipts.count(s) for s in sorted(set(receipts))}}}
    print(json.dumps(report,indent=2))
if __name__=='__main__':main()

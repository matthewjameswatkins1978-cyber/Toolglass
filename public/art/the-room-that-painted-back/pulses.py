# Fictional demonstration, not a reconstruction of CTG circuitry.
pulses=[(100,(0,-1)),(350,(1,0)),(500,(0,1))]
for threshold in (0,300,400):
    x=y=0
    accepted=[]
    for duration,(dx,dy) in pulses:
        if duration>=threshold:
            x+=dx; y+=dy
            accepted.append(duration)
    print(f"{threshold:3} ms: {accepted} -> ({x},{y})")

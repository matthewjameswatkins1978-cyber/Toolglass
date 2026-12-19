import ast,json,pathlib,subprocess,sys
root=pathlib.Path(__file__).parent
report=json.loads(subprocess.check_output([sys.executable,str(root/'reference.py')]))
for name in ('labyrinth','garden','bank'):
    lines=(root/'evidence'/f'{name}.log').read_text().splitlines()
    assert lines[0]=='CHECK PASS',name
    actual=ast.literal_eval(lines[1])
    assert actual==report[name]['bend_expected'],name
    print(f'{name}: exact fixture match')

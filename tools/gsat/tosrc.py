"""學測題庫：docx2json.py 的 JSON → src/<卷>.txt 草稿（之後對照頁面圖片手改）。用法：py -I tosrc.py <q.json> <out.txt> <c|e|ma|mb|s|n>
@p 6-8 接文章；@q 6 g=6-8 sec=單選題 接題目，再接 (A)…；表格是 | 開頭的行；要人工看的地方留 [IMG …]、[TXBX …]、[OMATH …]"""
import json, re, sys, unicodedata
sys.stdout.reconfigure(encoding='utf-8')
doc = json.load(open(sys.argv[1], encoding='utf-8')); sub = sys.argv[3]; en = sub == 'e'
VARIANT = str.maketrans('内繋宫圏奥鐡羮巿\u00a0', '內繫宮圈奧鐵羹市 ')

def tbl(t):
    out = []
    for r in t['rows']:
        cells = []
        for c in r:
            txt = ' '.join(x.strip().replace('\n', ' ') if isinstance(x, str) else '<<NESTED ' + ' // '.join(tbl(x)) + '>>' for x in c['b']).strip()
            cells.append('^' if c['vm'] == 'continue' else txt)
            cells += ['<'] * (c['span'] - 1)
        out.append('| ' + ' | '.join(cells) + ' |')
    return out

def norm(t):
    t = unicodedata.normalize('NFC', t).translate(VARIANT).replace('\uf020', ' ')
    t = t.replace('[PAGE]', '')
    t = re.sub(r'\[(/?)(?:em|box)(?::\w+)?\]', '', t)
    t = re.sub(r'\[u\][\s\u3000]*([甲乙丙丁戊①-⑳])[\s\u3000]*\[/u\]', r'__\1__', t)
    t = re.sub(r'\[u\][\s\u3000]*(\d{1,2})[\s\u3000]*\[/u\]', r'__\1__', t)
    t = re.sub(r'\[u\][\s\u3000]+\[/u\]', '____', t)
    t = re.sub(r'\[u:(\w+)\]', r'[u]', t)
    t = re.sub(r'\[u\]((?:\[b\])?)\s*\[/u\]', r'\1', t)
    t = re.sub(r'\[b\]\s*\[/b\]|\[i\]\s*\[/i\]', ' ', t)
    if en:
        t = re.sub(r' {2,}', ' ', t)
    else:
        t = re.sub(r'(?<=[\u3000-\u9fff\uff00-\uffef]) +(?=[\u3000-\u9fff\uff00-\uffef①-⑳])', '', t) if not t.startswith('|') else t
        t = re.sub(r'(?<=[\u3000-\u9fff\uff00-\uffef])─+(?=[\u3000-\u9fff\uff00-\uffef])', '——', t)
    return t.strip()

def pop(t):  # 題號前面的圖和文字框先拿開，放回題目後面
    pre = ''
    while True:
        t = t.lstrip()
        if t.startswith('[PAGE]'): t = t[6:]; continue
        if not re.match(r'\[(?:IMG|TXBX)', t): return pre, t
        d = 0
        for i, c in enumerate(t):
            d += (c == '[') - (c == ']')
            if d == 0: break
        pre += t[:i + 1]; t = t[i + 1:]

def num(t):  # Word 自動編號
    t = re.sub(r'^((?:\[(?:u|b|i)\])*)\[NUM \d+ lvl\d #(\d+) %1[.．]\]\s*', r'\1\2.[TAB]', t)
    return re.sub(r'\[NUM \d+ lvl\d #(\d+) \(%1\)\]\s*', lambda m: '(%s) ' % 'ABCDEFGHIJKL'[int(m.group(1)) - 1], t)

def cut(t):  # 在換行處切開；文字框 [TXBX …] 裡面的換行不切，改成空格
    d, o = 0, ''
    for i, c in enumerate(t):
        d += (c == '[') - (c == ']')
        o += '\0' if d <= 0 and t.startswith('\\n', i) else c
    return [x[1:] if k else x for k, x in enumerate(o.split('\0'))]

lines = []
for b in doc:
    lines += [x.replace('\\n', ' ') for x in cut(b)] if isinstance(b, str) else tbl(b)
start = next((i for i, l in enumerate(lines) if re.search(r'第壹部分', l)), 0)
out, sec, cur, g, gkey, n, skip, flags = [], '', None, None, None, 0, False, []
SEC = re.compile(r'^\s*(?:第[壹貳參]部[分份]、?\s*(混合題|非選擇題)?|([一二三四五])、\s*([^（(]+?)\s*[（(](?:占|佔).*)')
def fill():  # 文意選填、篇章結構：選項寫在文章後面，題目就是文章裡的空格
    global n
    if g and n < int(g.split('-')[0]) and re.search(r'文意選填|篇章結構', sec):
        for k in range(int(g.split('-')[0]), int(g.split('-')[1]) + 1): out.append(f'\n@q {k} g={g} sec={sec}\n空格 {k}'); n = k
for raw in lines[start:]:
    pre, raw = pop(num(raw))
    if pre and not raw.strip(): out.append(norm(pre)); continue
    plain = re.sub(r'\[/?(?:u|b|i)(?::\w+)?\]|\[PAGE\]', '', raw).strip()
    if not plain: continue
    m = SEC.match(plain)
    if m and ('占' in plain or '佔' in plain or '部分' in plain or '部份' in plain) and len(plain) < 70:
        fill(); name = m.group(3) or m.group(1)  # 先補空格題，再換大題名稱
        if name: sec = re.sub(r'\s|\[TAB\]', '', name); out.append(f'### {sec}')
        cur = g = None; skip = True; continue
    if skip and re.match(r'說明|【說明】|\d+\.\s*限|作答|◎|※', plain) and not re.match(r'\d+\.\s*\[TAB\]', plain): continue
    m = re.match(r'^第?\s*(\d+)\s*[-–—~～至]\s*(\d+)\s*題?\s*為題組', plain)
    if m:
        fill(); a, z = int(m.group(1)), int(m.group(2)); g = f'{a}-{z}'; cur = None; skip = False
        out.append(f'\n@p {g}')
        if pre: out.append(norm(pre)); pre = ''
        rest = re.sub(r'^.*?為題組[。．.]?\s*(閱讀.*?題[。：:]?)?', '', plain)
        if rest: out.append(norm(rest))
        continue
    r2 = re.sub(r'^(?:\[(?:u|b|i|PAGE)\])+(?=\s*\d{1,2}\s*[.．])', '', raw).strip()
    m = re.match(r'^(?:\[NUM[^\]]*\])?\s*(\d{1,2})\s*[.．]\s*(?:\[TAB\]|\s|(?=\D))([\s\S]*)$', r2)
    if m and int(m.group(1)) == n + 1:
        n += 1; skip = False
        ing = g if g and int(g.split('-')[0]) <= n <= int(g.split('-')[1]) else None
        out.append(f'\n@q {n}' + (f' g={ing}' if ing else '') + f' sec={sec}'); cur = n
        r2 = m.group(2)
    elif cur is None and not g:
        flags.append('skip: ' + plain[:70]); continue
    if pre: r2 += pre if n else ''
    # split options
    parts = re.split(r'(?:^|\[TAB\]|\s{1,}|\u3000|(?<=\S))(?=\([A-L]\)\s*(?:\[TAB\])?\s*\S)', r2) if re.match(r'^\s*(?:\[(?:TAB|b|u)\])*\s*\(([A-L])\)', r2) or (m and re.search(r'\(A\)', r2)) else [r2]
    for p in parts:
        p = p.strip()
        if not p: continue
        p = re.sub(r'^(?:\[TAB\]\s*)+', '', p)
        p = re.sub(r'^\(([A-L])\)\s*(?:\[TAB\])?\s*', r'(\1) ', p)
        p = re.sub(r'\s*(?:\[TAB\]\s*)+$', '', p).replace('[TAB]', ' ⇥ ')
        out.append(norm(p))
txt = '\n'.join(out)
open(sys.argv[2], 'w', encoding='utf-8', newline='\n').write(txt + '\n')
qs = re.split(r'(?m)^@q ', txt)[1:]
print(sys.argv[2].split('/')[-1], len(qs), 'questions,', len(re.findall(r'(?m)^@p ', txt)), 'passages', re.findall(r'(?m)^### (.*)', txt))
for q in qs:
    q = re.split(r'(?m)^@p |^### ', q)[0]
    opts = re.findall(r'(?m)^\(([A-L])\) ', q); s = ''.join(opts)
    marks = sorted(set(re.findall(r'\[(?:TXBX|IMG|NUM|SYM|OMATH|RUBY|strike)|⇥|<<\w+|(?m:^\|)', q)))
    if s != 'ABCD' or marks: print('  Q' + q.split('\n')[0][:30], s, marks)
for f in flags: print('  ' + f)

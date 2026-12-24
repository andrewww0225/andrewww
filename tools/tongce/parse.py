"""統測題庫第 2 步：從 JSON 切出 50 題、選項和文章。用法：py -I parse.py <in.json> <out.json>
印出來的 opts／extra／marks 是要人工看的地方。"""
import sys, json, re
sys.stdout.reconfigure(encoding='utf-8')
doc = json.load(open(sys.argv[1], encoding='utf-8'))


def tbl(t):
    lines = []
    for r in t['rows']:
        cells = []
        for c in r:
            txt = ' '.join(x.strip() if isinstance(x, str) else '<<NESTED>>' for x in c['b']).strip()
            cells.append('^' if c['vm'] == 'continue' else txt)
            cells += ['<'] * (c['span'] - 1)
        lines.append('| ' + ' | '.join(cells) + ' |')
    return lines


HEAD = re.compile(r'(?:\[b\])?\s*(?:[Ⅰ-Ⅳ]|I{1,3}|IV)[.．]\s*(?:字彙|對話|綜合|閱讀)測驗|(?:\[b\])?[一二]、')


def leaves(b):
    """巢狀表格裡每一格的文字"""
    for c in (c for r in b['rows'] for c in r):
        yield [x for x in c['b'] if isinstance(x, str) and x.strip()]
        for x in c['b']:
            if not isinstance(x, str):
                yield from leaves(x)


def flat(cell):
    """一格 → (段落, 巢狀選項表的每一格)"""
    out, inner, skip = [], [], False
    for b in cell['b']:
        if isinstance(b, str):
            if HEAD.match(b):  # 大題說明，和題目放在同一格
                skip = True
                continue
            if skip and '▲' not in b and re.fullmatch(r'\s*\[b\].*\[/b\]\s*', b):  # 說明的第二行
                continue
            skip = False
            out += b.split('\\n')
        else:
            texts = [x for x in leaves(b) if x]
            if texts and all(re.match(r'\s*\([A-D]\)\s*\S', x[0]) for x in texts):  # 只用來排選項的表格
                inner += [[l.strip() for l in x] for x in texts]
            else:
                out += tbl(b)
    return [x for x in (l.strip() for l in out) if x and x != 'ˉ'], inner


def cells(row):
    for c in row:
        lines, inner = flat(c)
        yield lines
        yield from inner


qs, ps, cur, pas, head = {}, {}, None, None, None
started = False
for b in doc:
    if isinstance(b, str):
        continue
    if not started:   # skip the cover page (its notes are also numbered 1-7)
        started = '准考證號碼' in json.dumps(b, ensure_ascii=False)
        if '准考證號碼：' not in json.dumps(b, ensure_ascii=False):
            started = False
        continue
    for row in b['rows']:
        for lines in cells(row):
            if not lines:
                continue
            j = '\n'.join(lines)
            j = re.sub(r'^\[NUM \d+ lvl0 #(\d+) %1\.\]\s*', r'\1. ', j)  # 有些題號是 Word 自動編號
            box = re.match(r'(\[TXBX (?:\[[^\]]*\]|[^\[\]])*\])\s*', j)   # floating note anchored in front of the text
            if box:
                j = j[box.end():] + '\n' + box.group(1)
            m = re.match(r'(?:\[b\])?▲', j) or re.search(r'▲', j)
            if m and re.search(r'第\s*(\d+)\s*[-−–]\s*(\d+)\s*題', j[m.start():]):
                r = re.search(r'第\s*(\d+)\s*[-−–]\s*(\d+)\s*題', j[m.start():])
                pas = r.group(1) + '-' + r.group(2)
                ps[pas] = []
                cur = None
                continue
            m = re.match(r'(\d{1,2})\.\s*(?:\[TAB\])?\s*([\s\S]*)', j)
            if m and int(m.group(1)) == len(qs) + 1:
                cur = int(m.group(1))
                g = next((k for k in ps if int(k.split('-')[0]) <= cur <= int(k.split('-')[1])), None)
                qs[cur] = {'n': cur, 'g': g, 'q': m.group(2).strip(), 'opts': [], 'extra': []}
                continue
            m = re.match(r'(?:\[NUM[^\]]*\]\s*)?\(([A-D])\)\s*([\s\S]*)', j) or re.match(r'(\[NUM[^\]]*\(%1\)\])\s*([\s\S]*)', j)
            if m and cur:
                qs[cur]['opts'].append(m.group(2).strip())
                continue
            if cur is None and pas:
                ps[pas].append(j)
            elif cur:
                qs[cur]['extra'].append(j)
out = {'q': [qs[k] for k in sorted(qs)], 'p': {k: '\n'.join(v) for k, v in ps.items()}}
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(qs), 'questions', len(ps), 'passages', list(ps))
for k, q in sorted(qs.items()):
    t = q['q'] + ' '.join(q['opts']) + ' '.join(q['extra'])
    marks = sorted(set(re.findall(r'\[(?:TAB|TXBX|IMG|NUM|SYM|OMATH|PAGE|RUBY)', t)))
    if len(q['opts']) != 4 or q['extra'] or marks:
        print('  Q%d opts=%d extra=%d %s' % (k, len(q['opts']), len(q['extra']), marks))
for k, v in out['p'].items():
    marks = sorted(set(re.findall(r'\[(?:TAB|TXBX|IMG|NUM|SYM|OMATH|PAGE|RUBY)', v)))
    if marks or not v:
        print('  P%s len=%d %s' % (k, len(v), marks))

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


def flat(cell):
    out = []
    for b in cell['b']:
        if isinstance(b, str):
            out += b.split('\\n')
        else:
            out += tbl(b)
    return [x for x in (l.strip() for l in out) if x and x != 'ˉ']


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
        for cell in row:
            lines = flat(cell)
            if not lines:
                continue
            j = '\n'.join(lines)
            box = re.match(r'(\[TXBX [^\]]*\])\s*', j)   # floating note anchored in front of the text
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

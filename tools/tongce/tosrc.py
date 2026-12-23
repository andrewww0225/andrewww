"""統測題庫第 3 步：寫成 src/<卷>.txt（一題一段，格式見 build.py）。用法：py -I tosrc.py <draft.json> <out.txt> <zh|en>
檔案裡的 <<EXTRA>>、[IMG …]、[NUM …] 要對照頁面圖片手動改掉：表格寫成 | 開頭的行，圖片裁好放 figs/ 並寫 [img:檔名.jpg]。"""
import sys, json, re
d = json.load(open(sys.argv[1], encoding='utf-8'))
zh = sys.argv[3] == 'zh'
CIRC = '①②③④⑤⑥'


def norm(t, base=None):
    # dialogue: a line that starts with a tab continues the previous line
    t = re.sub(r'\n(?:\[TAB\]\s*)+(?!\[u\][^\[]*\[/u\]\s*\n)', ' ', t)
    t = re.sub(r'\s*(?:\[TAB\]\s*)+', ' ', t)
    # blanks: underlined spaces (some carry a white full stop inside)
    if base:
        t = re.sub(r'\[u\][\s\u3000]*(\d{2})[\s\u3000]*\[/u\]', lambda m: '__%s__' % CIRC[int(m.group(1)) - base], t)
    t = re.sub(r'\[u\][\s\u3000]*([甲乙丙丁①②③④])[\s\u3000]*\[/u\]', r'__\1__', t)
    t = re.sub(r'\[u\][\s\u3000]+(\.?)\[/u\]', '____', t)
    t = t.replace('____________', '____')
    t = re.sub(r'\[u:double\](?:\[b\])?(.*?)(?:\[/b\])?\[/u\]', r'[uu]\1[/uu]', t)
    if zh:
        t = re.sub(r'\(\s*(?=[^)]*[\u4e00-\u9fff])([^()]*?)\s*\)', r'（\1）', t)
        t = re.sub(r'(?<=[《〈「『（])\s+|\s+(?=[》〉」』）。，、；：？！])', '', t)
        t = re.sub(r'(?<=[\u3000-\u9fff\uff00-\uffef]) +(?=[\u3000-\u9fff\uff00-\uffef①-⑳])', '', t) if '|' not in t else t
        t = t.replace('／ ', '／').replace(' ／', '／')
    else:
        t = re.sub(r'\(\s+', '(', t)
        t = re.sub(r'\s+\)', ')', t)
        t = re.sub(r' {2,}', ' ', t)
        t = t.replace('\u3000\u3000', '')
    return '\n'.join(l.strip() for l in t.split('\n')).strip()


out = []
seen = set()
for q in d['q']:
    g = q['g']
    if g and g not in seen:
        seen.add(g)
        out.append('@p %s\n%s\n' % (g, norm(d['p'][g], int(g.split('-')[0]))))
    s = '@q %d%s\n%s\n' % (q['n'], (' g=' + g) if g else '', norm(q['q']))
    for k, o in zip('ABCD', q['opts']):
        s += '(%s) %s\n' % (k, norm(o))
    for e in q['extra']:
        s += '<<EXTRA>>\n' + norm(e) + '\n'
    out.append(s)
open(sys.argv[2], 'w', encoding='utf-8', newline='\n').write('\n'.join(out))

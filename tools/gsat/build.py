"""學測題庫：把題目、官方答案、詳解合成 quiz/data/gsat-<科>-<學年>.js。
用法：py -I tools/gsat/build.py <工作資料夾> 113c 114c 113e …（科：c 國綜、e 英文、ma 數學A、mb 數學B、s 社會、n 自然）

工作資料夾要有：
  src/<卷>.txt   題目。@p 6-8 接文章；@q 6 g=6-8 sec=單選題 接題目，再接 (A) (B)…。文意選填的選項寫在文章最後面，題目不用寫選項。
                 @q 後面可以加：multi（答案只有一個的多選題）、keep（選項不打亂）、no=1（另外編號，例如中譯英）、
                 as=A（考卷上印的編號）、alt=BC（官方公布也算對的另一組答案）。
                 非選擇題：題目後面加一行 =SOL，再接參考答案。
  keys.json      官方答案 {"113c": ["A", …, "ABC", "／"]}；選填題寫整串，例如 "-12"
  exp/<卷>.txt   詳解。@q 6 接詳解；@p 6-8 接「T: 文章標題」，下面可以再接翻譯或大意
  figs/          附圖，題目裡寫 [img:gsat-113c-6.jpg]
  skip.json      沒收的題目 {"113n": [59]}（可以沒有這個檔）
資料檔產生之後就是正本，要改錯字直接改資料檔；重跑這支會蓋掉手改的內容。
"""
import json, os, re, shutil, struct, sys

sys.stdout.reconfigure(encoding='utf-8')
WORK = sys.argv[1]
QUIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'quiz')
SUBJECT = {'c': ('國綜', '白話翻譯'), 'e': ('英文', '文章中文大意'), 'ma': ('數學A', ''), 'mb': ('數學B', ''), 'm': ('數學', ''), 's': ('社會', '補充'), 'n': ('自然', '補充')}
MATH = ('ma', 'mb', 'm', 'n')


def blocks(path):
    out, cur = {}, None
    for line in open(path, encoding='utf-8').read().split('\n'):
        m = re.match(r'@([pq]) (\S+)(.*)$', line)
        if m:
            opt = dict((x.split('=', 1) + ['1'])[:2] for x in m.group(3).split())
            key = m.group(1) + (opt['sec'] + opt['no'] if opt.get('no') else m.group(2))
            if key in out:
                sys.exit(f'{path} 重複的 {key}')
            cur = out[key] = {'opt': opt, 'text': []}
        elif cur is not None and not line.startswith('###'):
            cur['text'].append(line)
    return {k: {'opt': v['opt'], 'text': '\n'.join(v['text']).strip()} for k, v in out.items()}


def jpeg_size(path):
    b, i = open(path, 'rb').read(), 2
    while b[i + 1] not in (0xC0, 0xC1, 0xC2):
        i += 2 + struct.unpack('>H', b[i + 2:i + 4])[0]
    h, w = struct.unpack('>HH', b[i + 5:i + 9])
    return f'{w}x{h}'


def js(s):  # 有換行或反斜線的用反引號（數學式不用寫兩次反斜線）
    if '\\' in s and '`' not in s and '${' not in s:
        return 'R`' + s + '`'
    if '\n' in s:
        return '`' + s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${') + '`'
    return json.dumps(s, ensure_ascii=False)


def fig(m):
    src = os.path.join(WORK, 'figs', m.group(1))
    dst = os.path.join(QUIZ, 'img', 'gsat')
    os.makedirs(dst, exist_ok=True)
    shutil.copyfile(src, os.path.join(dst, m.group(1)))
    return f'[img:{m.group(1)} {jpeg_size(src)}]'


figs = lambda t: re.sub(r'\[img:([\w.-]+)\]', fig, t)


plain = lambda t: len(re.sub(r'\\[a-zA-Z]+|[{}^_ ]', '', t))


def split_top(t):
    parts, cur, depth = [], '', 0
    for k in re.findall(r'\\(?:begin|end)\{\w+\}|\\[a-zA-Z]+|\\.|.', t, re.S):
        if depth == 0 and k in '+-' and plain(cur) > 6:
            parts.append(cur)
            cur = ''
        if k in '{([' or k == r'\left' or k == r'\{' or k.startswith(r'\begin'):
            depth += 1
        elif k in '})]' or k == r'\right' or k == r'\}' or k.startswith(r'\end'):
            depth -= 1
        cur += k
    return parts + [cur]


def split_math(m):  # 數學式不會自己換行，手機放不下。太長的在最外層的 = < > 這類符號前面拆成幾段，中間放零寬空格
    t = m.group(1)
    if plain(t) < 14:
        return m.group(0)
    parts, cur, depth = [], '', 0
    for k in re.findall(r'\\(?:begin|end)\{\w+\}|\\[a-zA-Z]+|\\.|.', t, re.S):
        if k in '{([' or k == r'\left' or k == r'\{' or k.startswith(r'\begin'):
            depth += 1
        elif k in '})]' or k == r'\right' or k == r'\}' or k.startswith(r'\end'):
            depth -= 1
        if depth == 0 and cur.strip() and k in ('=', '<', '>', r'\le', r'\ge', r'\approx', r'\Rightarrow', r'\ne'):
            parts.append(cur)
            cur = ''
        cur += k
    parts.append(cur)
    if depth == 0:  # 拆完還是太長的，再從最外層的 ＋ － 前面拆
        parts = [y for x in parts for y in (split_top(x) if plain(x) > 20 else [x])]
    return '\u200b'.join(f'${x.strip()}$' for x in parts) if depth == 0 else m.group(0)


wrap = lambda t: re.sub(r'(?<![\\$])\$(?!\$)((?:\\.|[^$\\])+)\$(?!\$)', split_math, t)
keys = json.load(open(os.path.join(WORK, 'keys.json'), encoding='utf-8'))
skips = json.load(open(os.path.join(WORK, 'skip.json'), encoding='utf-8')) if os.path.exists(os.path.join(WORK, 'skip.json')) else {}
for paper in sys.argv[2:]:
    year, sub = paper[:3], paper[3:]
    name, trname = SUBJECT[sub]
    src, exp = blocks(f'{WORK}/src/{paper}.txt'), blocks(f'{WORK}/exp/{paper}.txt')
    key, bad, pas, qs, secs, banks = keys[paper], [], [], [], [], {}
    for k in [k for k in src if k[0] == 'p']:
        head, _, tr = exp.get(k, {'text': ''})['text'].partition('\n')
        if not head.startswith('T: '):
            bad.append(f'{k} 沒有標題')
        text, *bank = re.split(r'(?m)^\([A-L]\) ', src[k]['text'])
        banks[k[1:]] = bank
        pas.append(f'    {json.dumps(k[1:])}: {{title: {js(head[3:].strip())}, text: {js(figs(text.strip()))}' + (f',\n      bank: [{", ".join(js(o.strip()) for o in bank)}]' if bank else '')
                   + (f',\n      tr: {js(tr.strip())}' if tr.strip() else '') + '}')
    order = [v['opt']['sec'] for k, v in src.items() if k[0] == 'q']
    if sum(a != b for a, b in zip(order, order[1:])) > 5:  # 111 起的自然：單選、多選混著排，考卷上是同一大題「選擇題」
        for v in src.values():
            if v['opt'].get('sec') == '多選題':
                v['opt']['multi'] = '1'
            if v['opt'].get('sec') in ('單選題', '多選題'):
                v['opt']['sec'] = '選擇題'
    last = 0
    for k in [k for k in src if k[0] == 'q']:
        o, g = src[k]['opt'], src[k]['opt'].get('g')
        stem, _, sol = src[k]['text'].partition('\n=SOL\n')
        stem, *opts = re.split(r'(?m)^\([A-L]\) ', stem)
        e, f = exp.get(k, {'text': ''})['text'], []
        if o.get('no'):
            f.append(f'no: {o["no"]}')
        else:
            n = int(k[1:])
            inside = [x[1:] for x in src if x[0] == 'p' and int(x[1:].split('-')[0]) <= n <= int(x[1:].split('-')[1])]
            if inside != ([g] if g else []):
                bad.append(f'第 {n} 題的文章不對：{g} {inside}')
            if n != last + 1:
                f.append(f'n: {n}')
            last = n
            if o.get('as'):
                f.append(f'as: "{o["as"]}"')
        if g:
            f.append(f'g: "{g}"')
        f.append(f'q: {js(figs(stem.strip()))}')
        body = []
        if sol:
            body.append(f'sol: {js(figs(sol.strip()))}')
        elif re.fullmatch(r'[-±0-9]+', key[n - 1]):
            body.append(f'fill: "{key[n - 1]}"')
        else:
            if opts:
                body.append(f'opts: [{", ".join(js(figs(x.strip())) for x in opts)}]')
            elif not banks.get(g):
                bad.append(f'{k} 沒有選項也沒有 =SOL')
            body.append(f'ans: "{key[n - 1]}"' + (', multi: true' if o.get('multi') or (o['sec'] == '多選題' and len(key[n - 1]) == 1) else '') + (f', alt: "{o["alt"]}"' if o.get('alt') else '') + (', keep: true' if o.get('keep') else ''))
        if not e:
            bad.append(f'{k} 沒有詳解')
        if not secs or secs[-1][0] != o['sec']:
            secs.append([o['sec'], k[1:], k[1:]])
        secs[-1][2] = k[1:]
        qs.append(f'    // {k[1:]}\n    {{sec: "{o["sec"]}", {", ".join(f)},\n     {", ".join(body)},\n     exp: {js(e)}}}')
    if bad:
        sys.exit('\n'.join([paper] + bad))
    skip = skips.get(paper, [])
    if sub in MATH:
        pas, qs = [[wrap(x) for x in a] for a in (pas, qs)]
    raw = any('R`' in x for x in pas + qs)
    out = f'''// 學科能力測驗 {name} {year} 學年度，{len(qs)} 題。題目和答案出自大學入學考試中心 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634
// 詳解（exp）、文章標題（title）和翻譯、大意（tr）由 Claude 撰寫；非選擇題的 sol 照大考中心的參考答案與評分原則整理。文字標記見 app.js 的 rich()
// key 是官方答案（／ 是非選擇題），tools/check-bank.ps1 會拿來核對每題；詳解不要寫選項字母，因為選項順序會打亂
{"(R => " if raw else ""}QUIZ.register({{
  zone: "gsat", group: "gsat-{sub}", groupName: "學測{name}",
  id: "gsat-{sub}-{year}", name: "{year} 學年度", rich: true, {"math: true, " if sub in MATH else ""}needExp: true, trName: "{trname}",
  key: {json.dumps(key, ensure_ascii=False)},{(chr(10) + "  skip: " + json.dumps(skip) + ", // 沒收的題目，原因見 CLAUDE.md") if skip else ""}
  passages: {{
{(',' + chr(10)).join(pas)}
  }},
  questions: [
{(',' + chr(10)).join(qs)}
  ]
}}){")(String.raw)" if raw else ""};
'''
    path = os.path.join(QUIZ, 'data', f'gsat-{sub}-{year}.js')
    open(path, 'w', encoding='utf-8', newline='\n').write(out)
    print(paper, '->', os.path.basename(path), os.path.getsize(path) // 1024, 'KB', len(qs), '題', len(pas), '篇文章', '、'.join(f'{a} {b}-{c}' for a, b, c in secs))

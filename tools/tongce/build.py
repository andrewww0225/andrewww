"""統測題庫：把題目、官方答案、詳解合成 quiz/data/tongce-<科>-<學年>.js。
用法：py -I tools/tongce/build.py <工作資料夾> 115c 114c 115e 114e

工作資料夾要有（<卷> = 學年＋c 國文／e 英文，例如 115c）：
  src/<卷>.txt   題目。@p 19-20 接文章；@q 19 g=19-20 接題目，再接 (A) (B) (C) (D) 四行。標記見 quiz/app.js 的 rich()
  keys.json      官方標準答案 {"115c": "50 個字母"}
  exp/<卷>.txt   詳解。@q 19 接詳解；@p 19-20 接「T: 文章標題」，下面可以再接翻譯或大意
  figs/          題目附圖，題目裡寫 [img:115c-18.jpg]
資料檔產生之後就是正本，要改錯字直接改資料檔；重跑這支會蓋掉手改的內容。
"""
import json, os, re, shutil, struct, sys

sys.stdout.reconfigure(encoding='utf-8')
WORK = sys.argv[1]
QUIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'quiz')
SUBJECT = {
    'c': {'id': 'tongce-c', 'name': '統測國文', 'tr': '白話翻譯', 'labels': ['【理由】', '【其他選項】']},
    'e': {'id': 'tongce-e', 'name': '統測英文', 'tr': '文章中文大意', 'labels': ['【題意】', '【理由】', '【其他選項】']},
}


def section(sub, n, g, stem):  # 大題。每年的題號範圍不同，所以看題目的樣子判斷；產生後會印出範圍，要和考卷上寫的一樣
    if sub == 'c':
        return '題組' if g else '單題'
    if not g:
        return '字彙測驗' if n <= 15 else '對話測驗'
    return '閱讀測驗' if stem else '綜合測驗'  # 克漏字沒有題目文字


def blocks(path):
    out, cur = {}, None
    for line in open(path, encoding='utf-8').read().split('\n'):
        m = re.match(r'@([pq]) (\d+(?:-\d+)?)(?: g=(\S+))?$', line)
        if m:
            cur = out[m.group(1) + m.group(2)] = {'g': m.group(3), 'text': []}
        elif cur is not None:
            cur['text'].append(line)
    return {k: {'g': v['g'], 'text': '\n'.join(v['text']).strip()} for k, v in out.items()}


def jpeg_size(path):
    b, i = open(path, 'rb').read(), 2
    while b[i + 1] not in (0xC0, 0xC1, 0xC2):
        i += 2 + struct.unpack('>H', b[i + 2:i + 4])[0]
    h, w = struct.unpack('>HH', b[i + 5:i + 9])
    return f'{w}x{h}'


def js(s):  # 多行的用反引號，資料檔才好讀、好改
    if '\n' in s:
        return '`' + s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${') + '`'
    return json.dumps(s, ensure_ascii=False)


def fig(m):
    src = os.path.join(WORK, 'figs', m.group(1))
    dst = os.path.join(QUIZ, 'img', 'tongce')
    os.makedirs(dst, exist_ok=True)
    shutil.copyfile(src, os.path.join(dst, m.group(1)))
    return f'[img:{m.group(1)} {jpeg_size(src)}]'


keys = json.load(open(os.path.join(WORK, 'keys.json'), encoding='utf-8'))
for paper in sys.argv[2:]:
    year, sub = paper[:3], SUBJECT[paper[3]]
    src, exp = blocks(f'{WORK}/src/{paper}.txt'), blocks(f'{WORK}/exp/{paper}.txt')
    key = keys[paper]
    bad = []
    pas = []
    secs = []
    for k in [k for k in src if k[0] == 'p']:
        head, _, tr = exp[k]['text'].partition('\n')
        if not head.startswith('T: '):
            bad.append(f'{k} 沒有標題')
        text = re.sub(r'\[img:([\w.-]+)\]', fig, src[k]['text'])
        pas.append(f'    {json.dumps(k[1:])}: {{title: {js(head[3:].strip())}, text: {js(text)}' + (f',\n      tr: {js(tr.strip())}' if tr.strip() else '') + '}')
    qs = []
    for n in range(1, 51):
        b = src[f'q{n}']
        stem, *opts = re.split(r'(?m)^\([ABCD]\) ', b['text'])
        stem, opts = re.sub(r'\[img:([\w.-]+)\]', fig, stem.strip()), [o.strip() for o in opts]
        g = b['g']
        inside = [k[1:] for k in src if k[0] == 'p' and int(k[1:].split('-')[0]) <= n <= int(k[1:].split('-')[1])]
        if len(opts) != 4 or inside != ([g] if g else []):
            bad.append(f'第 {n} 題選項或文章不對：{len(opts)} {g} {inside}')
        sec = section(paper[3], n, g, stem)
        if not secs or secs[-1][0] != sec:
            secs.append([sec, n, n])
        secs[-1][2] = n
        if not stem:  # 克漏字沒有題目文字，寫成「空格 ①」
            stem = '空格 ' + '①②③④⑤'[n - int(g.split('-')[0])]
        e = exp.get(f'q{n}', {'text': ''})['text']
        if not all(x in e for x in sub['labels']):
            bad.append(f'第 {n} 題詳解少了 {sub["labels"]} 其中一項')
        qs.append(f'    // {n}\n    {{sec: "{sec}", ' + (f'g: "{g}", ' if g else '') + f'q: {js(stem)},\n     opts: [{", ".join(js(o) for o in opts)}], ans: "{key[n - 1]}",\n     exp: {js(e)}}}')
    if bad or len(key) != 50:
        sys.exit('\n'.join([paper] + bad))
    out = f'''// 二技統測共同科目 {sub['name'][2:]} {year} 學年度，50 題。題目和答案出自技專校院入學測驗中心 https://web1.tcte.edu.tw/EXAM/{year}_2y/
// 詳解（exp）、文章標題（title）和翻譯（tr）由 Claude 撰寫。文字標記見 app.js 的 rich()
// key 是官方標準答案，tools/check-bank.ps1 會拿來核對每題的 ans；詳解不要寫選項字母，因為選項順序會打亂
QUIZ.register({{
  zone: "tongce", group: "{sub['id']}", groupName: "{sub['name']}",
  id: "{sub['id']}-{year}", name: "{year} 學年度", rich: true, needExp: true, trName: "{sub['tr']}",
  key: "{key}",
  passages: {{
{(',' + chr(10)).join(pas)}
  }},
  questions: [
{(',' + chr(10)).join(qs)}
  ]
}});
'''
    path = os.path.join(QUIZ, 'data', f"{sub['id']}-{year}.js")
    open(path, 'w', encoding='utf-8', newline='\n').write(out)
    print(paper, '->', os.path.basename(path), os.path.getsize(path) // 1024, 'KB', len(pas), '篇文章', '、'.join(f'{name} {a}-{z}' for name, a, z in secs))

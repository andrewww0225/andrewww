"""統測題庫第 4 步：轉出來的題目和答案跟官方 PDF 核對。用法：py -I check_src.py <工作資料夾> 115c 114c …
工作資料夾的 tcte/ 放官方檔（檔名照官網，例如 115-2y-00-c.pdf、115-2y-00-c-standard.pdf）。
1. keys.json 的 50 個答案要和標準答案 PDF 逐題一致。
2. src/<卷>.txt 的每一小段文字都要在試題 PDF 裡找得到；找不到的會印出來，要對照頁面圖片看（底線、表格、圖說常會這樣）。
"""
import json, re, subprocess, sys, unicodedata

sys.stdout.reconfigure(encoding='utf-8')
WORK = sys.argv[1]
keys = json.load(open(WORK + '/keys.json', encoding='utf-8'))
VARIANT = str.maketrans('内繋宫圏奥鐡羮巿\u00a0', '內繫宮圈奧鐵羹市 ')  # 和 tosrc.py 一樣


def pdf(name, *opt):
    return subprocess.run(['pdftotext', '-enc', 'UTF-8', *opt, f'{WORK}/tcte/{name}.pdf', '-'], capture_output=True, check=True).stdout.decode('utf-8', 'replace')


def norm(t):
    t = re.sub(r'\[/?(?:u|uu|b|i)\]', '', unicodedata.normalize('NFKC', t).translate(VARIANT))
    t = re.sub(r"[‘’'′＇]", "'", re.sub(r'[“”"]', '"', t))
    t = re.sub(r'[•‧·・．]', '.', re.sub(r'[‐‑‒–—−─-]+', '-', t))
    return re.sub(r'[\s\u3000\u200b_]+', '', t)


for p in sys.argv[2:]:
    name = f'{p[:3]}-2y-00-{p[3]}'
    got = {}
    for line in pdf(name + '-standard', '-layout').split('\n'):
        t = re.findall(r'(?<!\S)(\d{1,2}|[ABCD])(?!\S)', line)
        if len(t) > 1 and t[0].isalpha() and t[1].isdigit():  # 每張表有一列最左邊的題號會掉到下一行，用右邊那題減 10 推回來
            t.insert(0, str(int(t[1]) - 10))
        got.update({int(n): a for n, a in zip(t[::2], t[1::2]) if n.isdigit() and a.isalpha()})
    bad = [n for n in range(1, 51) if got.get(n) != keys[p][n - 1]]
    print(p, '答案', len(got), '題，和 keys.json 不同：', bad or '無')
    text = norm(pdf(name)) + '\n' + norm(pdf(name, '-layout'))
    total = miss = 0
    where = ''
    for line in open(f'{WORK}/src/{p}.txt', encoding='utf-8').read().split('\n'):
        if line.startswith('@'):
            where = line
            continue
        line = re.sub(r'\[img:[^\]]*\]', '', re.sub(r'^\([ABCD]\) ', '', line))
        for piece in re.split(r'(?<=[，。；：？！、」』）])|__[①-⑳甲乙丙丁]__|____|\||(?<=[.?!,;:]) ', line):
            k = norm(piece.strip().lstrip('!^<'))
            if len(k) < 2:
                continue
            total += 1
            if k not in text:
                miss += 1
                print('  找不到', where, '|', piece.strip()[:90])
    print(p, '文字', total, '段，找不到', miss, '段')

"""統測題庫第 1 步：把官方 Word 試題轉成 JSON，保留出題會用到的格式。

用法：py -I docx2json.py <試題.docx> <out.json> [放圖片的資料夾]
標記： [u]..[/u] underline (with style if not single), [b]..[/b] bold, [i]..[/i] italic,
[em]..[/em] emphasis dots, [sup]/[sub], [IMG name], [TABLE] rows, [TAB], [OMATH ..], [TXBX ..].
"""
import sys, zipfile, os
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
M = '{http://schemas.openxmlformats.org/officeDocument/2006/math}'
V = '{urn:schemas-microsoft-com:vml}'
MC = '{http://schemas.openxmlformats.org/markup-compatibility/2006}'

src, out = sys.argv[1], sys.argv[2]
media = sys.argv[3] if len(sys.argv) > 3 else None
z = zipfile.ZipFile(src)
# refuse XML with a DTD (entity tricks); Word never writes one
for _n in z.namelist():
    if _n.endswith(('.xml', '.rels')) and b'<!DOCTYPE' in z.read(_n)[:2000]:
        sys.exit('DTD found in ' + _n)
rels = {}
for r in ET.fromstring(z.read('word/_rels/document.xml.rels')):
    rels[r.get('Id')] = r.get('Target')
if media:
    os.makedirs(media, exist_ok=True)
    for n in z.namelist():
        if n.startswith('word/media/'):
            with open(os.path.join(media, os.path.basename(n)), 'wb') as f:
                f.write(z.read(n))

# numbering definitions: numId -> {ilvl: (fmt, text, start)}
nums = {}
if 'word/numbering.xml' in z.namelist():
    root = ET.fromstring(z.read('word/numbering.xml'))
    absn = {}
    for a in root.findall(W + 'abstractNum'):
        lv = {}
        for l in a.findall(W + 'lvl'):
            fmt = l.find(W + 'numFmt'); txt = l.find(W + 'lvlText'); st = l.find(W + 'start')
            lv[l.get(W + 'ilvl')] = (fmt.get(W + 'val') if fmt is not None else '', txt.get(W + 'val') if txt is not None else '', int(st.get(W + 'val')) if st is not None else 1)
        absn[a.get(W + 'abstractNumId')] = lv
    for n in root.findall(W + 'num'):
        nums[n.get(W + 'numId')] = absn.get(n.find(W + 'abstractNumId').get(W + 'val'), {})
counters = {}


def on(rpr, tag):
    e = rpr.find(W + tag) if rpr is not None else None
    if e is None:
        return None
    v = e.get(W + 'val')
    return None if v in ('0', 'false', 'none') else (v or 'on')


def run_text(r):
    s = ''
    for c in r:
        t = c.tag
        if t == W + 't':
            s += c.text or ''
        elif t == W + 'tab':
            s += '[TAB]'
        elif t in (W + 'br', W + 'cr'):
            s += '[PAGE]' if c.get(W + 'type') == 'page' else '\\n'
        elif t == W + 'sym':
            s += '[SYM %s %s]' % (c.get(W + 'font'), c.get(W + 'char'))
        elif t in (W + 'drawing', W + 'pict', W + 'object', MC + 'AlternateContent'):
            s += drawing(c)
        elif t == W + 'noBreakHyphen':
            s += '-'
        elif t == W + 'ruby':
            base = ''.join(x.text or '' for x in c.iter(W + 't') if True)
            s += '[RUBY %s]' % base
    return s


def drawing(c):
    s = ''
    if c.tag == MC + 'AlternateContent':
        ch = c.find(MC + 'Choice')
        return ''.join(drawing(x) for x in (ch if ch is not None else c))
    for b in c.iter(A + 'blip'):
        s += '[IMG %s]' % os.path.basename(rels.get(b.get(R + 'embed'), '?'))
    for b in c.iter(V + 'imagedata'):
        s += '[IMG %s]' % os.path.basename(rels.get(b.get(R + 'id'), '?'))
    for b in c.iter('{http://schemas.openxmlformats.org/drawingml/2006/chart}chart'):  # Word 圖表沒有圖檔，要從 PDF 裁
        s += '[IMG chart]'
    for tx in c.iter(W + 'txbxContent'):
        s += '[TXBX ' + ' / '.join(para(p) for p in tx.iter(W + 'p')) + ']'
    return s


def para(p):
    s = ''
    ppr = p.find(W + 'pPr')
    if ppr is not None and ppr.find(W + 'numPr') is not None:
        np = ppr.find(W + 'numPr')
        nid = np.find(W + 'numId'); il = np.find(W + 'ilvl')
        nid = nid.get(W + 'val') if nid is not None else '?'; il = il.get(W + 'val') if il is not None else '0'
        fmt, txt, st = nums.get(nid, {}).get(il, ('', '', 1))
        k = (nid, il)
        counters[k] = counters.get(k, st - 1) + 1
        s += '[NUM %s lvl%s #%d %s]' % (nid, il, counters[k], txt)

    def walk(node):
        nonlocal s
        for c in node:
            if c.tag == W + 'r':
                rpr = c.find(W + 'rPr')
                t = run_text(c)
                if not t:
                    continue
                marks = []
                u = on(rpr, 'u')
                if u:
                    marks.append('u' if u in ('single', 'on') else 'u:' + u)
                if on(rpr, 'b'):
                    marks.append('b')
                if on(rpr, 'i'):
                    marks.append('i')
                em = on(rpr, 'em')
                if em:
                    marks.append('em:' + em)
                bd = rpr.find(W + 'bdr') if rpr is not None else None
                if bd is not None and bd.get(W + 'val') not in ('nil', 'none'):
                    marks.append('box')
                va = rpr.find(W + 'vertAlign') if rpr is not None else None
                if va is not None and va.get(W + 'val') in ('superscript', 'subscript'):
                    marks.append('sup' if va.get(W + 'val') == 'superscript' else 'sub')
                if on(rpr, 'strike'):
                    marks.append('strike')
                for m in marks:
                    s += '[%s]' % m
                s += t
                for m in reversed(marks):
                    s += '[/%s]' % m.split(':')[0]
            elif c.tag.startswith(M):
                s += '[OMATH ' + ''.join(x.text or '' for x in c.iter(M + 't')) + ']'
            elif c.tag in (W + 'hyperlink', W + 'ins', W + 'smartTag', W + 'sdt', W + 'sdtContent', W + 'fldSimple'):
                walk(c)
    walk(p)
    # merge adjacent identical marks
    for m in ('u', 'b', 'i', 'box'):
        s = s.replace('[/%s][%s]' % (m, m), '')
    return s


def blocks(node):
    out = []
    for c in node:
        if c.tag == W + 'p':
            out.append(para(c))
        elif c.tag == W + 'tbl':
            rows = []
            for tr in c.findall(W + 'tr'):
                cells = []
                for tc in tr.findall(W + 'tc'):
                    pr = tc.find(W + 'tcPr'); span = pr.find(W + 'gridSpan') if pr is not None else None; vm = pr.find(W + 'vMerge') if pr is not None else None
                    cells.append({'b': blocks(tc), 'span': int(span.get(W + 'val')) if span is not None else 1,
                                  'vm': None if vm is None else (vm.get(W + 'val') or 'continue')})
                rows.append(cells)
            out.append({'rows': rows})
        elif c.tag == W + 'sdt':
            out += blocks(c.find(W + 'sdtContent'))
    return out


import json
doc = ET.fromstring(z.read('word/document.xml'))
json.dump(blocks(doc.find(W + 'body')), open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok', out)

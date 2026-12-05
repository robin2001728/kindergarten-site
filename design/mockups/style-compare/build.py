"""生成 3 个首页首屏风格对比稿：python -I build.py"""
from pathlib import Path

OUT = Path(__file__).parent

THEMES = {
    'a': dict(
        name='A 暖阳童趣', bg='#FFF8EC', text='#3B2A1A', text2='#6B5640',
        btn='#F28C28', btnText='#2E1E0F', eyebrow='#B85310',
        hl='#FFD66B', navBg='rgba(255,255,255,.8)',
        cards=['#FFE3C2', '#DDF2D0', '#D6EEF8', '#FFE0E6'], icons=['#E0701F', '#4E9A3A', '#2C88B5', '#D9506F'],
        strip='#FFEFD3', radius='28px', font='"Nunito","PingFang SC","Microsoft YaHei",sans-serif',
    ),
    'b': dict(
        name='B 森林自然', bg='#F4EFE6', text='#2F3A2C', text2='#5C6656',
        btn='#467349', btnText='#FFFFFF', eyebrow='#8A5A2B',
        hl='#E8D3B0', navBg='rgba(255,253,248,.8)',
        cards=['#E4EBDD', '#F0E4D3', '#E7E0EF', '#F5E1D7'], icons=['#467349', '#8A5A2B', '#6B5A8E', '#B5603E'],
        strip='#E9E2D4', radius='20px', font='"PingFang SC","Microsoft YaHei",sans-serif',
    ),
    'c': dict(
        name='C 糖果彩虹', bg='#FFFFFF', text='#2B2350', text2='#5A5478',
        btn='#6A4FD8', btnText='#FFFFFF', eyebrow='#C9304A',
        hl='#FFE66D', navBg='rgba(255,255,255,.85)',
        cards=['#FF8A7A', '#FFD23F', '#47D1C9', '#A08CF5'], icons=['#FFFFFF', '#2B2350', '#FFFFFF', '#FFFFFF'],
        strip='#F3F0FF', radius='32px', font='"Nunito","PingFang SC","Microsoft YaHei",sans-serif',
    ),
}

ILLUS = {
    'a': """<svg viewBox="0 0 480 400" aria-hidden="true">
  <rect width="480" height="400" rx="40" fill="#FFE9B8"/>
  <circle cx="370" cy="96" r="48" fill="#FFC93C"/>
  <g stroke="#FFC93C" stroke-width="8" stroke-linecap="round"><path d="M370 20v18M370 154v18M294 96h18M428 96h18M316 42l13 13M411 137l13 13M316 150l13-13M411 55l13-13"/></g>
  <g fill="#fff"><ellipse cx="110" cy="80" rx="46" ry="20"/><ellipse cx="140" cy="68" rx="30" ry="22"/><ellipse cx="230" cy="130" rx="34" ry="14"/></g>
  <path d="M0 290 Q120 210 250 270 T480 250 V400 H0Z" fill="#9BD27A"/>
  <path d="M0 330 Q160 270 300 320 T480 300 V400 H0Z" fill="#6BBF59"/>
  <rect x="150" y="200" width="150" height="110" rx="10" fill="#fff"/>
  <path d="M135 210 L225 140 L315 210Z" fill="#F28C28"/>
  <rect x="205" y="250" width="40" height="60" rx="20" fill="#7EC8E3"/>
  <circle cx="180" cy="238" r="14" fill="#FFD66B"/><circle cx="270" cy="238" r="14" fill="#FFD66B"/>
  <rect x="370" y="230" width="12" height="70" rx="6" fill="#9A6B3F"/><circle cx="376" cy="220" r="36" fill="#4E9A3A"/>
  <rect x="70" y="250" width="10" height="56" rx="5" fill="#9A6B3F"/><circle cx="75" cy="244" r="28" fill="#4E9A3A"/>
 </svg>""",
    'b': """<svg viewBox="0 0 480 400" aria-hidden="true">
  <rect width="480" height="400" rx="28" fill="#E4EBDD"/>
  <circle cx="360" cy="90" r="40" fill="#F6D9A6"/>
  <path d="M0 260 Q90 200 180 240 T360 220 T480 240 V400 H0Z" fill="#C9D8BC"/>
  <path d="M0 310 Q120 260 240 300 T480 290 V400 H0Z" fill="#A7BF96"/>
  <g fill="#467349"><path d="M80 300 C40 240 70 170 100 140 C130 170 160 240 120 300Z"/><path d="M400 300 C370 250 390 190 415 160 C440 190 460 250 430 300Z"/></g>
  <g stroke="#7A5A3A" stroke-width="6" stroke-linecap="round"><path d="M100 300v40M415 300v40"/></g>
  <rect x="170" y="200" width="150" height="120" rx="60" fill="#FFFDF8" stroke="#C89F6E" stroke-width="6"/>
  <circle cx="245" cy="250" r="22" fill="#F6D9A6"/><rect x="230" y="285" width="30" height="35" rx="15" fill="#C89F6E"/>
  <g fill="none" stroke="#5C6656" stroke-width="3" stroke-linecap="round"><path d="M120 90 q10 -10 20 0 q10 -10 20 0"/><path d="M200 60 q8 -8 16 0 q8 -8 16 0"/></g>
  <g fill="#B5603E"><circle cx="300" cy="350" r="6"/><circle cx="330" cy="360" r="5"/><circle cx="150" cy="355" r="5"/></g>
 </svg>""",
    'c': """<svg viewBox="0 0 480 400" aria-hidden="true">
  <rect width="480" height="400" rx="48" fill="#F3F0FF"/>
  <g fill="none" stroke-width="26" stroke-linecap="round">
   <path d="M90 300 A150 150 0 0 1 390 300" stroke="#FF8A7A"/>
   <path d="M118 300 A122 122 0 0 1 362 300" stroke="#FFD23F"/>
   <path d="M146 300 A94 94 0 0 1 334 300" stroke="#47D1C9"/>
   <path d="M174 300 A66 66 0 0 1 306 300" stroke="#A08CF5"/>
  </g>
  <g fill="#fff"><ellipse cx="95" cy="300" rx="60" ry="26"/><ellipse cx="385" cy="300" rx="60" ry="26"/></g>
  <rect x="60" y="330" width="70" height="50" rx="10" fill="#FF8A7A"/>
  <rect x="140" y="320" width="60" height="60" rx="10" fill="#47D1C9"/>
  <path d="M210 380 L245 318 L280 380Z" fill="#FFD23F"/>
  <rect x="290" y="335" width="80" height="45" rx="10" fill="#A08CF5"/>
  <circle cx="400" cy="355" r="24" fill="#FF8A7A"/>
  <g fill="#FFD23F"><path d="M80 80 l8 18 20 2 -15 13 5 19 -18-10 -18 10 5-19 -15-13 20-2z"/><path d="M400 60 l6 13 14 1 -11 9 4 14 -13-7 -13 7 4-14 -11-9 14-1z"/></g>
  <circle cx="240" cy="110" r="10" fill="#A08CF5"/><circle cx="330" cy="140" r="7" fill="#47D1C9"/><circle cx="150" cy="150" r="7" fill="#FF8A7A"/>
 </svg>""",
}

ICONS = [
    '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><circle cx="16.5" cy="16.5" r="3.5"/>',
    '<path d="M4 6h16v10H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
]
PROMISES = [
    ('安全放在第一位', '门禁、接送核验、晨检和消毒，每天按制度执行。'),
    ('老师认得每一个孩子', '小班额，老师记得孩子的习惯、喜好和情绪变化。'),
    ('在游戏和生活里学习', '依据《3 至 6 岁儿童学习与发展指南》安排一日活动。'),
    ('家长随时知道孩子的情况', '孩子在园的点滴，通过固定的方式和家长分享。'),
]
STATS = ['班级数', '平均师生比', '户外活动面积', '教师持证率']

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:%(font)s;background:%(bg)s;color:%(text)s;-webkit-font-smoothing:antialiased}
.wrap{max-width:1152px;margin:0 auto;padding:0 24px}
nav{position:sticky;top:12px;z-index:5;margin:12px auto 0;max-width:1100px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:8px 8px 8px 16px;border-radius:999px;background:%(navBg)s;backdrop-filter:blur(16px);box-shadow:0 4px 24px rgba(0,0,0,.06)}
.brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px}
.logo{width:32px;height:32px;border-radius:10px;background:%(btn)s;display:grid;place-items:center}
.logo i{width:14px;height:14px;border-radius:50%%;background:%(btnText)s}
.links{display:flex;gap:4px;font-size:14px;color:%(text2)s}
.links a{padding:8px 12px;border-radius:999px;color:inherit}
.links a.on{background:%(strip)s;color:%(text)s;font-weight:600}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:%(btn)s;color:%(btnText)s;font-weight:700;font-size:16px;text-decoration:none;box-shadow:0 6px 16px rgba(0,0,0,.08)}
.btn.sm{padding:8px 16px;font-size:14px}
.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;align-items:center;padding:64px 0 48px}
.eyebrow{font-size:14px;font-weight:700;color:%(eyebrow)s;letter-spacing:.04em}
h1{font-size:52px;line-height:1.18;font-weight:800;margin:16px 0 20px}
h1 mark{background:linear-gradient(transparent 58%%,%(hl)s 58%%);color:inherit;padding:0 4px}
.sub{font-size:18px;line-height:1.7;color:%(text2)s;max-width:520px}
.row{display:flex;align-items:center;gap:16px;margin-top:32px;flex-wrap:wrap}
.hint{font-size:14px;color:%(text2)s}
.ill{border-radius:%(radius)s;overflow:hidden}
.ill svg{width:100%%;height:auto;display:block}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;background:%(strip)s;border-radius:%(radius)s;padding:24px;margin-bottom:64px}
.stat{display:flex;flex-direction:column;gap:4px;align-items:center}
.num{font-size:30px;font-weight:800;color:%(eyebrow)s}
.lab{font-size:14px;color:%(text2)s}
h2{font-size:32px;font-weight:800;margin:12px 0 32px}
.cards{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding-bottom:48px}
.card{border-radius:%(radius)s;padding:24px;display:flex;flex-direction:column;gap:12px}
.ic{width:48px;height:48px;border-radius:16px;background:rgba(255,255,255,.65);display:grid;place-items:center}
.ic svg{width:26px;height:26px}
.card h3{font-size:18px;font-weight:700;color:%(text)s}
.card p{font-size:14px;line-height:1.6;color:%(text)s;opacity:.85}
.note{font-size:12px;color:%(text2)s;padding-bottom:40px}
@media (max-width:900px){.links{display:none}.hero{grid-template-columns:1fr;gap:32px;padding-top:40px}h1{font-size:36px}.stats{grid-template-columns:repeat(2,1fr)}.cards{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.cards{grid-template-columns:1fr}nav .btn{display:none}}
"""


def page(key, t):
    cards = ''.join(
        f'<li class="card" style="background:{t["cards"][i]}">'
        f'<span class="ic" style="color:{t["icons"][i]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        f'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{ICONS[i]}</svg></span>'
        f'<h3>{h}</h3><p>{p}</p></li>'
        for i, (h, p) in enumerate(PROMISES)
    )
    stats = ''.join(f'<div class="stat"><span class="num">—</span><span class="lab">{s}</span></div>' for s in STATS)
    return f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['name']} · 云时代传承幼儿园</title><style>{CSS % t}</style></head><body>
<nav><div class="brand"><span class="logo"><i></i></span>云时代传承幼儿园</div>
<div class="links"><a class="on">首页</a><a>走进我们</a><a>课程与生活</a><a>师资团队</a><a>安全健康</a><a>招生入园</a><a>联系我们</a></div>
<a class="btn sm">预约来园参观</a></nav>
<main class="wrap">
<section class="hero"><div>
<p class="eyebrow">长沙市岳麓区 · 云时代传承幼儿园</p>
<h1>给孩子一个<br>每天都<mark>想去</mark>的幼儿园</h1>
<p class="sub">来园里走一走，看看教室、操场和老师们怎样陪孩子度过一天。</p>
<div class="row"><a class="btn">预约来园参观</a><span class="hint">填写约需 1 分钟，招生老师会电话和您确认时间</span></div>
</div><div class="ill">{ILLUS[key]}</div></section>
<div class="stats">{stats}</div>
<p class="eyebrow">我们在意的事</p><h2>把孩子交给我们，您最关心的四件事</h2>
<ul class="cards">{cards}</ul>
<p class="note">对比稿说明：数据“—”为占位，园所资料到位后替换。</p>
</main></body></html>"""


for k, t in THEMES.items():
    (OUT / f'{k}.html').write_text(page(k, t), encoding='utf-8')
print('ok')

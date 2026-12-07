from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

doc = Document()
for section in doc.sections:
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

def set_cell_bg(cell, hex_color):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_color)
    tcPr.append(shd)

def add_h1(doc, text):
    h = doc.add_heading(text, 1)
    h.paragraph_format.space_before = Pt(18)
    h.paragraph_format.space_after = Pt(6)
    for run in h.runs:
        run.font.color.rgb = RGBColor(0x14, 0x26, 0x1D)
        run.font.size = Pt(14)

def add_note(doc, text):
    p = doc.add_paragraph(text)
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(6)
    for run in p.runs:
        run.font.size = Pt(9)
        run.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
        run.font.italic = True

HEADERS = ['场景描述', '拍摄内容说明', '最少张数', '备注（授权 / 复用 / 更新）']
COL_WIDTHS_CM = [4.0, 7.0, 1.8, 6.0]

def add_table(doc, rows):
    table = doc.add_table(rows=1, cols=4)
    table.style = 'Table Grid'
    # header
    hdr = table.rows[0]
    for i, (cell, w) in enumerate(zip(hdr.cells, COL_WIDTHS_CM)):
        cell.text = HEADERS[i]
        cell.width = Cm(w)
        set_cell_bg(cell, '14261D')
        for para in cell.paragraphs:
            for run in para.runs:
                run.font.bold = True
                run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
                run.font.size = Pt(9)
    # data rows
    for ri, row_data in enumerate(rows):
        row = table.add_row()
        fill = 'F7F3EC' if ri % 2 == 0 else 'FFFFFF'
        for i, (cell, w) in enumerate(zip(row.cells, COL_WIDTHS_CM)):
            cell.text = row_data[i]
            cell.width = Cm(w)
            set_cell_bg(cell, fill)
            for para in cell.paragraphs:
                for run in para.runs:
                    run.font.size = Pt(9)
    doc.add_paragraph()

# ── 标题 ──
title = doc.add_heading('云时代传承幼儿园 — 官网照片清单', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
for run in title.runs:
    run.font.color.rgb = RGBColor(0x14, 0x26, 0x1D)
sub = doc.add_paragraph('请幼儿园方按以下分类准备照片，图片文件命名建议附场景说明，完成后交给技术人员。涉及教职人员及儿童照片请提前取得本人/家长书面授权。')
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
for run in sub.runs:
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(0x66, 0x66, 0x66)

# ── 一、首页轮播 ──
add_h1(doc, '一、首页轮播图（CurvedCarousel）')
add_note(doc, '最少 6 张，每张对应一个轮播位，横向排列自动滚动。')
add_table(doc, [
    ['园所环境一角',     '园区整体外观或内部环境代表性角落',         '1', '可复用走进我们页封面'],
    ['孩子日常活动环境', '幼儿在室内进行日常学习或游戏的环境',       '1', '含可识别儿童需家长肖像授权'],
    ['户外活动空间',     '操场、沙坑、跑道等户外区域全貌',           '1', '含可识别儿童需家长肖像授权'],
    ['特色活动现场',     '园所特色课程或节日活动的活动现场',         '1', '含可识别儿童需家长肖像授权'],
    ['教室环境',         '班级教室内部陈设与区角布置',               '1', '可复用走进我们·环境设施'],
    ['师生互动',         '教师与幼儿的互动场景',                     '1', '儿童需家长授权；教师需本人书面同意'],
])

# ── 二、首页各区块 ──
add_h1(doc, '二、首页各区块配图')
add_note(doc, '共 4 个区块，各有独立图片位，部分场景可与其他分类照片复用。')
add_table(doc, [
    ['办园理念区（GalleryStack）', '园所空间、日常环境、户外空间、特色活动，共4个卡片位', '4', '可与轮播图及环境设施照片复用'],
    ['入园流程区（CardStack）',   '参观环境、家长交流现场、教室展示、户外空间，共4张',   '4', '可复用环境照片；家长若可识别需本人同意'],
    ['园内生活区（CardStack）',   '晨间活动、区域探究、户外运动、午餐与午休，共4张',     '4', '含可识别儿童需家长肖像授权；可复用课程活动图'],
    ['课程卡配图',                '健康与体能、语言与社会、科学与探索、艺术与创造，每类1张', '4', '可与课程与生活页复用；儿童需家长肖像授权'],
])

# ── 三、走进我们 ──
add_h1(doc, '三、走进我们页（关于页）')
add_note(doc, '封面 GalleryStack 3 张 + 环境设施 5 类各 1 张，合计最少 8 张。')
add_table(doc, [
    ['关于页封面（GalleryStack）', '园所环境全景、室内环境、户外活动场地，共3张', '3', '可与首页轮播图复用；儿童若可识别需家长授权'],
    ['教室',       '各班级教室室内环境陈设', '1', '纯环境无需人物授权；有儿童则需授权'],
    ['户外活动场地', '操场及户外游乐设施全貌', '1', '同上'],
    ['功能室',     '美工室、科探室、体能馆等功能空间', '1', '同上'],
    ['餐厅',       '园内餐厅或进餐区域环境', '1', '同上'],
    ['午睡室',     '幼儿午睡寝室环境', '1', '同上'],
])

# ── 四、课程与生活 ──
add_h1(doc, '四、课程与生活页')
add_note(doc, '五大领域当前有 4 个图片位（"社会"领域源码暂未设图片位）；特色活动按类别各 1 张起。')
add_table(doc, [
    ['健康与体能课程活动', '体能训练或健康活动现场',         '1', '儿童需家长肖像授权；可与首页课程卡复用'],
    ['语言与阅读课程活动', '阅读、讲故事或语言互动现场',     '1', '同上'],
    ['艺术与创造课程活动', '绘画、手工或音乐表演现场',       '1', '同上'],
    ['科学与探索课程活动', '科学实验或自然探索现场',         '1', '同上'],
    ['传统节日活动',       '元旦、春节、端午、中秋等节日活动现场', '各1张', '按活动定期补充；儿童需家长肖像授权'],
    ['开学与毕业典礼',     '开学或毕业典礼现场',             '各1张', '儿童需家长肖像授权'],
    ['亲子活动',           '亲子共同参与的活动现场',         '1',    '儿童及家长若可识别均需本人同意'],
])

# ── 五、师资团队 ──
add_h1(doc, '五、师资团队照片（需本人书面同意）')
add_note(doc, '当前占位 9 人，实际人数以园所名单为准，每人 1 张肖像或工作照。')
add_table(doc, [
    ['园长',               '个人正面肖像或工作照', '1', '需本人书面同意；首页师资区可复用'],
    ['保教主任',           '个人正面肖像或工作照', '1', '需本人书面同意'],
    ['主班老师（当前3位）', '每人1张个人肖像或工作照', '3', '需每位本人书面同意；详情页可复用'],
    ['配班老师（当前2位）', '每人1张个人肖像或工作照', '2', '需每位本人书面同意'],
    ['保育老师（当前2位）', '每人1张个人肖像或工作照', '2', '需每位本人书面同意'],
])

# ── 六、园所动态 ──
add_h1(doc, '六、园所动态（按文章数量提供）')
add_note(doc, '每篇新闻 / 活动文章配 1 张主题图，动态更新时随文章一起提供。')
add_table(doc, [
    ['活动剪影',   '活动主题配图，每篇文章1张', '按文章数', '文章发布时同步提供；儿童需家长肖像授权'],
    ['特色活动',   '特色活动主题配图，每篇1张', '按文章数', '同上'],
    ['家长开放日', '开放日活动配图，每篇1张',   '按文章数', '家长若可识别需本人同意'],
    ['通知公告',   '可选封面图，非强制',         '可选',     '有图时提供即可'],
])

# ── 七、联系我们 ──
add_h1(doc, '七、联系我们页')
add_table(doc, [
    ['地图与交通指引', '园所周边地图截图或实拍交通指引图', '1', '无人物授权需求；建议附文字说明公交/地铁路线'],
])

# ── 八、二维码 ──
add_h1(doc, '八、二维码图片（非照片，单独整理）')
add_note(doc, '二维码为截图/导出图片，非摄影照片，无肖像授权要求。')
add_table(doc, [
    ['园所公众号二维码',       '公众号的二维码图片', '1', '提供 PNG 或 JPG 文件'],
    ['招生咨询老师微信二维码', '招生老师微信的二维码图片', '1', '提供 PNG 或 JPG 文件'],
])

# ── 备注 ──
doc.add_paragraph()
note_p = doc.add_paragraph()
note_p.add_run('备注：').bold = True
for text in [
    '• 本清单固定图片位合计最少 42 张（不含动态文章配图和实际增加的教师人数）。',
    '• 儿童照片（含可识别面部的所有照片）须取得每位儿童家长的书面授权，授权前只使用纯环境照片。',
    '• 教职人员照片须取得本人书面同意后方可公开展示。',
    '• 照片建议分辨率不低于 1200×900px，提供 JPG 或 PNG 格式。',
    '• 园所动态配图随文章内容持续更新，实际总数不在本清单计入。',
]:
    p = doc.add_paragraph(text)
    p.paragraph_format.left_indent = Cm(0.5)
    p.paragraph_format.space_after = Pt(2)
    for run in p.runs:
        run.font.size = Pt(9)
        run.font.color.rgb = RGBColor(0x66, 0x66, 0x66)

out = r'D:\ORCA\workspace\幼儿园官网\云时代传承幼儿园-官网照片清单.docx'
doc.save(out)
print('saved:', out)

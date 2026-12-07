from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = Document()

# Page margins
for section in doc.sections:
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

# Title
title = doc.add_heading('云时代传承幼儿园 — 官网信息清单', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
title.runs[0].font.color.rgb = RGBColor(0x14, 0x26, 0x1D)

sub = doc.add_paragraph('请幼儿园方按以下分类填写，完成后交给技术人员即可更新至网站 | 本清单不含图片，图片将单独整理')
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub.runs[0].font.size = Pt(9)
sub.runs[0].font.color.rgb = RGBColor(0x66, 0x66, 0x66)

def add_h2(doc, text):
    h = doc.add_heading(text, 1)
    h.runs[0].font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    h.paragraph_format.space_before = Pt(16)

def add_h3(doc, text):
    h = doc.add_heading(text, 2)
    h.runs[0].font.color.rgb = RGBColor(0x14, 0x26, 0x1D)
    h.paragraph_format.space_before = Pt(10)

def add_item(doc, num, label, hint='', lines=1):
    p = doc.add_paragraph()
    run = p.add_run(f'{num}. {label}')
    run.bold = True
    run.font.size = Pt(11)
    if hint:
        h = p.add_run(f'（{hint}）')
        h.font.size = Pt(10)
        h.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
    for _ in range(lines):
        ans = doc.add_paragraph('答：_______________________________________________')
        ans.paragraph_format.left_indent = Cm(0.5)
        ans.paragraph_format.space_after = Pt(2)

# ── 一、基本信息 ──
add_h2(doc, '一、基本信息（全站通用）')
add_item(doc, 1, '详细地址', '如：长沙市岳麓区某某路某某号')
add_item(doc, 2, '招生咨询电话')
add_item(doc, 3, '电子邮箱')
add_item(doc, 4, '接待时间', '如：周一至周五 8:30—17:30')
add_item(doc, 5, 'ICP 备案号')
add_item(doc, 6, '园所公众号二维码图片', '提供图片文件')
add_item(doc, 7, '招生咨询老师微信二维码图片', '提供图片文件')
add_item(doc, 8, '招生咨询老师称呼', '如：王老师')
add_item(doc, 9, '招生咨询老师接受咨询的时间', '如：每天 9:00—18:00')
add_item(doc, 10, '社交媒体账号或主页链接', '用于页脚社交媒体入口；没有可不填')

# ── 二、走进我们 ──
add_h2(doc, '二、走进我们（关于页）')
add_h3(doc, '园所介绍')
add_item(doc, 11, '建园时间')
add_item(doc, 12, '办园性质', '如：民办、公办、普惠性民办')
add_item(doc, 13, '目前班级规模', '总班级数、各年龄班数量')
add_item(doc, 14, '在园幼儿人数', '用于园所概况数据')
add_item(doc, 15, '园长署名寄语', '200字以内', lines=3)
add_h3(doc, '办园理念')
add_item(doc, 16, '园所使命', '一句话')
add_item(doc, 17, '园所愿景', '一句话')
add_item(doc, 18, '价值观', '3—5条，每条附简短说明', lines=3)
add_item(doc, 19, '教育方法与家园协作方式', '观察与倾听、回应不同年龄段需要、家园沟通与协作安排', lines=2)
add_h3(doc, '发展历程与荣誉')
add_item(doc, 20, '重要里程碑', '年份+事件，如：2015年 建园开办', lines=2)
add_item(doc, 21, '所获荣誉', '荣誉名称、颁发单位、年份', lines=2)
add_h3(doc, '环境设施数据')
add_item(doc, 22, '建筑面积', '㎡')
add_item(doc, 23, '户外活动面积', '㎡')
add_item(doc, 24, '绿化面积', '㎡')
add_item(doc, 25, '教室数量')
add_item(doc, 26, '园所环境照片场景', '教室、户外活动场地、功能室、餐厅、午睡室、园区全景；图片文件另行整理')

# ── 三、课程与生活 ──
add_h2(doc, '三、课程与生活')
add_h3(doc, '特色课程')
add_item(doc, 27, '园本特色课程名称与简介', '如：自然探索课、国学启蒙、体能训练等；含首页艺术与创造卡片所需介绍', lines=2)
add_item(doc, 28, '课程领域详情', '健康、语言、社会、科学、艺术各领域的适用年龄、课程目标、主题活动与安排、日常活动示例、观察记录及家园沟通方式', lines=3)
add_h3(doc, '年龄班设置')
add_item(doc, 29, '托班', '是否开设？招生年龄范围？每班班额？培养重点？')
add_item(doc, 30, '小班', '招生年龄范围？每班班额？培养重点？')
add_item(doc, 31, '中班', '招生年龄范围？每班班额？培养重点？')
add_item(doc, 32, '大班', '招生年龄范围？每班班额？培养重点？')
add_h3(doc, '一日作息')
add_item(doc, 33, '一日时间安排', '入园、晨间活动、集体活动、户外、午餐、午休、午点、离园的具体时间', lines=2)
add_item(doc, 34, '首页日常活动与陪伴方式', '日常陪伴、小组互动、家园沟通、户外探索等具体做法', lines=2)
add_h3(doc, '每周食谱')
add_item(doc, 35, '本周食谱', '早餐、午餐、午点，可提供图片或文字，每周更新')
add_item(doc, 36, '食材来源与营养搭配原则', '简短说明')
add_h3(doc, '特色活动')
add_item(doc, 37, '传统节日活动介绍', '元旦、春节、端午、中秋等，各一两句', lines=2)
add_item(doc, 38, '开学典礼 / 毕业典礼介绍')
add_item(doc, 39, '亲子活动介绍')

# ── 四、师资团队 ──
add_h2(doc, '四、师资团队')
add_h3(doc, '团队概况数据')
add_item(doc, 40, '教师人数及持证率', '人数、持证率（%）')
add_item(doc, 41, '学历构成', '如：本科及以上 xx%，大专 xx%')
add_item(doc, 42, '教师平均教龄', '年')
add_item(doc, 43, '师生比例', '教师与幼儿人数比例')
add_h3(doc, '园长与管理团队')
add_item(doc, 44, '园长', '姓名、从教经历（2—3句）', lines=2)
add_item(doc, 45, '保教主任', '姓名、从教经历（2—3句）', lines=2)
add_h3(doc, '一线教师（每位需本人同意后公开）')
add_item(doc, 46, '各班主班老师', '姓名、岗位、持有证书、一句话教育观', lines=2)
add_item(doc, 47, '各班配班老师', '姓名、岗位、持有证书、一句话教育观', lines=2)
add_item(doc, 48, '保育老师', '姓名、岗位、一句话介绍')
add_item(doc, 49, '教师详情页资料', '每位教师的专长领域、日常工作内容、家园沟通方式、教育理念及家长评价；评价需取得家长同意', lines=3)
add_h3(doc, '教师培养')
add_item(doc, 50, '教研活动安排', '如：每周一次园内教研，每月外出培训')
add_item(doc, 51, '教师培训制度', '简短说明')
add_item(doc, 52, '教师团队招聘信息', '招聘岗位、任职要求与应聘方式')

# ── 五、安全健康 ──
add_h2(doc, '五、安全健康')
add_h3(doc, '安全管理')
add_item(doc, 53, '门禁方式与访客登记制度', '如：人脸识别、刷卡')
add_item(doc, 54, '接送制度', '接送卡规则、身份核验方式、代接流程')
add_item(doc, 55, '监控覆盖范围与每日巡查安排')
add_item(doc, 56, '应急演练安排', '消防、防震等演练频次')
add_h3(doc, '卫生保健')
add_item(doc, 57, '晨检内容与流程')
add_item(doc, 58, '午检内容与流程')
add_item(doc, 59, '消毒范围与消毒频次')
add_item(doc, 60, '发热、传染病的处理与家长通知流程')
add_item(doc, 61, '保健医配备情况', '人数、资质')
add_h3(doc, '膳食安全')
add_item(doc, 62, '食材来源', '如：定点采购、当日新鲜配送')
add_item(doc, 63, '食品留样制度', '留样时间与保存方式')

# ── 六、园所动态 ──
add_h2(doc, '六、园所动态（持续更新内容）')
add_item(doc, 64, '新闻活动', '分类、标题、发布日期、摘要与正文，每次活动后提供', lines=3)
add_item(doc, 65, '通知公告', '标题、发布日期与正文，包括放假通知、致家长的信、招生通知等', lines=2)

# ── 七、招生入园 ──
add_h2(doc, '七、招生入园')
add_h3(doc, '招生简章')
add_item(doc, 66, '招生年龄范围', '如：2岁半—6岁')
add_item(doc, 67, '各班级招生名额')
add_item(doc, 68, '本年度报名开始时间')
add_item(doc, 69, '本年度报名截止时间')
add_item(doc, 70, '当前招生状态', '是否正在招生，以及当前报名是否开放；与首页招生提示一致')
add_h3(doc, '入园流程')
add_item(doc, 71, '面谈安排', '时间、地点、形式')
add_item(doc, 72, '入园体检要求', '在哪里体检、需要哪些检查项目')
add_item(doc, 73, '录取通知方式及通知时间', '电话、短信、公众号')
add_item(doc, 74, '缴费方式与入园手续说明')
add_item(doc, 75, '新生适应期安排', '几天、怎么过渡')
add_h3(doc, '报名所需材料')
add_item(doc, 76, '完整材料清单', '如：户口本、出生证明、预防接种证、入园体检表等', lines=2)
add_h3(doc, '收费说明')
add_item(doc, 77, '保教费标准', '元/学期 或 元/月')
add_item(doc, 78, '伙食费标准', '元/天 或 元/月')
add_item(doc, 79, '其他费用', '如校服费、活动费等')
add_item(doc, 80, '退费规则')
add_h3(doc, '招生常见问题')
add_item(doc, 81, '插班、试读、接送与特殊饮食安排', '分别说明中途插班政策、试读安排、每日接送时间、过敏或特殊饮食处理方式', lines=3)

# ── 八、联系我们 ──
add_h2(doc, '八、联系我们')
add_item(doc, 82, '园所地图定位链接', '高德地图或百度地图分享链接；地图与交通指引图片另行整理')
add_item(doc, 83, '停车指引', '附近停车场或园所是否有停车位')
add_item(doc, 84, '公交 / 地铁到达方式')
add_item(doc, 85, '留言回复时间与跟进安排', '回复时限、受理方式、联系家长的方式与后续处理流程')
add_h2(doc, '九、首页内容与家长评价')
add_item(doc, 86, '首页家长评价', '提供 3 条真实评价内容、家长称呼及班级信息；确认综合评分与评价数量，并取得公开授权', lines=3)
add_item(doc, 87, '首页常见问题答复', '分别答复招生年龄、预约参观流程、报名资料、课程与招生咨询方式；可引用本清单对应信息', lines=3)
add_h2(doc, '十、隐私政策与使用条款')
add_item(doc, 88, '隐私政策正式文本与个人信息处理规则', '确认信息保存期限、删除方式及联系渠道；隐私政策和使用条款正式文本需园所与法务确认', lines=3)

# 备注
doc.add_paragraph()
note = doc.add_paragraph()
note.add_run('备注：').bold = True
items = [
    '本清单共 88 项，图片需求将单独整理，本次只列需要准备的图片场景名称。',
    '涉及教师个人信息（照片、姓名等），请提前取得本人书面同意。',
    '收费信息请以园所当年最新价格为准，每学年更新一次。',
    '各项信息确认无误后，联系技术人员即可更新至网站。',
]
for item in items:
    p = doc.add_paragraph(f'• {item}')
    p.paragraph_format.left_indent = Cm(0.5)
    p.runs[0].font.size = Pt(10)

out = r'D:\ORCA\workspace\幼儿园官网\云时代传承幼儿园-官网信息清单.docx'
doc.save(out)
print('saved:', out)

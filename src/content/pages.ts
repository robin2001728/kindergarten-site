/**
 * 栏目页内容骨架，结构来自 docs/site-outline.md。
 * items 里的 fact 表示这一项需要园所提供的资料，页面会显示占位；text 是可以先写的通用说明。
 */
export type OutlineItem = { title: string; text?: string; fact?: string; media?: boolean }
export type OutlineSection = { id: string; title: string; intro?: string; items: OutlineItem[]; cols?: 2 | 3 }
export type OutlinePageData = {
  eyebrow: string
  title: string
  description: string
  metaTitle: string
  sections: OutlineSection[]
}

export const pages: Record<string, OutlinePageData> = {
  about: {
    eyebrow: '走进我们',
    title: '认识云时代传承幼儿园',
    description: '我们是谁、相信什么，以及孩子每天生活的地方。',
    metaTitle: '走进我们',
    sections: [
      {
        id: 'intro',
        title: '园所介绍',
        items: [
          { title: '基本情况', fact: '建园时间、办园性质、班级规模' },
          { title: '园长寄语', fact: '园长署名寄语与照片' },
        ],
      },
      {
        id: 'philosophy',
        title: '办园理念',
        intro: '使命、愿景和价值观，决定了我们每天怎样陪伴孩子。',
        cols: 3,
        items: [
          { title: '使命', fact: '一句话使命' },
          { title: '愿景', fact: '一句话愿景' },
          { title: '价值观', fact: '三到五条价值观及说明' },
        ],
      },
      {
        id: 'history',
        title: '发展历程与荣誉',
        items: [
          { title: '发展历程', fact: '关键年份与事件' },
          { title: '所获荣誉', fact: '荣誉名称、颁发单位与年份' },
        ],
      },
      {
        id: 'spaces',
        title: '环境设施',
        intro: '照片仅展示环境与设施。',
        cols: 3,
        items: [
          { title: '教室', media: true },
          { title: '户外活动场地', media: true },
          { title: '功能室', media: true },
          { title: '餐厅', media: true },
          { title: '午睡室', media: true },
          { title: '园区数据', fact: '建筑面积、户外面积、绿化面积、教室数' },
        ],
      },
    ],
  },

  curriculum: {
    eyebrow: '课程与生活',
    title: '在游戏和生活里学习',
    description: '课程依据《3 至 6 岁儿童学习与发展指南》，覆盖健康、语言、社会、科学、艺术五大领域。',
    metaTitle: '课程与生活',
    sections: [
      {
        id: 'system',
        title: '课程体系',
        cols: 3,
        items: [
          { title: '健康', text: '身体动作、生活习惯与安全意识。' },
          { title: '语言', text: '倾听、表达，喜欢阅读和讲故事。' },
          { title: '社会', text: '交朋友、守规则，学会关心别人。' },
          { title: '艺术', text: '用画画、音乐和表演表达感受。' },
          { title: '科学', text: '观察、提问，在动手中发现规律。' },
          { title: '特色课程', fact: '园本特色课程名称与介绍' },
        ],
      },
      {
        id: 'classes',
        title: '年龄班设置',
        intro: '年龄段按通行学段划分，以当年招生简章为准。',
        items: [
          { title: '托班', fact: '是否开设、招生年龄、班额与培养重点' },
          { title: '小班', fact: '招生年龄、班额与培养重点' },
          { title: '中班', fact: '招生年龄、班额与培养重点' },
          { title: '大班', fact: '招生年龄、班额与培养重点' },
        ],
      },
      {
        id: 'day',
        title: '一日作息',
        intro: '孩子视角的一天见首页，这里是对应的时间安排。',
        items: [{ title: '作息时间表', fact: '入园、晨间活动、集体活动、户外、午餐、午休、午点、离园的具体时间' }],
      },
      {
        id: 'menu',
        title: '每周食谱',
        items: [
          { title: '本周食谱', fact: '按周更新的早餐、午餐、午点' },
          { title: '营养说明', fact: '食材来源与营养搭配原则' },
        ],
      },
      {
        id: 'events',
        title: '特色活动',
        cols: 3,
        items: [
          { title: '传统节日', fact: '活动介绍与照片' },
          { title: '开学与毕业典礼', fact: '活动介绍与照片' },
          { title: '亲子活动', fact: '活动介绍与照片' },
        ],
      },
    ],
  },

  teachers: {
    eyebrow: '师资团队',
    title: '陪伴孩子的老师们',
    description: '老师是孩子在园里最信任的人。',
    metaTitle: '师资团队',
    sections: [
      {
        id: 'overview',
        title: '团队概况',
        cols: 3,
        items: [
          { title: '教师持证率', fact: '数字' },
          { title: '学历构成', fact: '数字' },
          { title: '平均教龄', fact: '数字' },
        ],
      },
      {
        id: 'leaders',
        title: '园长与管理团队',
        items: [
          { title: '园长', fact: '姓名、照片、从教经历' },
          { title: '保教主任', fact: '姓名、照片、从教经历' },
        ],
      },
      {
        id: 'staff',
        title: '教师风采',
        intro: '每位老师的照片、岗位、资质和一句话教育观，需本人同意后公开。',
        cols: 3,
        items: [
          { title: '主班老师', fact: '教师信息' },
          { title: '配班老师', fact: '教师信息' },
          { title: '保育老师', fact: '教师信息' },
        ],
      },
      {
        id: 'growth',
        title: '教师培养',
        items: [{ title: '教研与培训', fact: '教研活动与培训制度' }],
      },
    ],
  },

  safety: {
    eyebrow: '安全健康',
    title: '安全和健康，每天都按制度来',
    description: '这是家长最关心的部分，我们把具体做法写清楚。',
    metaTitle: '安全健康',
    sections: [
      {
        id: 'security',
        title: '安全管理',
        items: [
          { title: '门禁与访客', fact: '门禁方式与访客登记制度' },
          { title: '接送制度', fact: '接送卡、身份核验、代接流程' },
          { title: '监控与巡查', fact: '监控覆盖与巡查安排' },
          { title: '应急演练', fact: '消防、防震等演练频次' },
        ],
      },
      {
        id: 'health',
        title: '卫生保健',
        items: [
          { title: '晨检与午检', fact: '检查内容与流程' },
          { title: '消毒制度', fact: '消毒范围与频次' },
          { title: '疾病处理', fact: '发热、传染病的处理与通知流程' },
          { title: '保健医', fact: '保健医配备情况' },
        ],
      },
      {
        id: 'food',
        title: '膳食营养',
        items: [
          { title: '食材与留样', fact: '食材来源与留样制度' },
          { title: '每周食谱', text: '每周食谱在「课程与生活」页面更新。' },
        ],
      },
    ],
  },

  news: {
    eyebrow: '园所动态',
    title: '最近在园里发生的事',
    description: '新闻活动和通知公告都会在这里发布。',
    metaTitle: '园所动态',
    sections: [
      {
        id: 'news',
        title: '新闻活动',
        cols: 3,
        items: [
          { title: '活动剪影', media: true, fact: '新闻标题与日期' },
          { title: '特色活动', media: true, fact: '新闻标题与日期' },
          { title: '家长开放日', media: true, fact: '新闻标题与日期' },
        ],
      },
      {
        id: 'notices',
        title: '通知公告',
        items: [
          { title: '放假通知', fact: '通知标题与日期' },
          { title: '致家长的信', fact: '通知标题与日期' },
          { title: '招生通知', fact: '通知标题与日期' },
        ],
      },
    ],
  },

  admissions: {
    eyebrow: '招生入园',
    title: '入园流程和准备事项',
    description: '先来园里看看，再决定是否报名。以下信息以园所当年招生简章为准。',
    metaTitle: '招生入园',
    sections: [
      {
        id: 'brochure',
        title: '招生简章',
        cols: 3,
        items: [
          { title: '招生对象与年龄', fact: '招收年龄范围' },
          { title: '班级与名额', fact: '各班级招生名额' },
          { title: '报名时间', fact: '报名开始与截止时间' },
        ],
      },
      {
        id: 'flow',
        title: '入园流程',
        cols: 3,
        items: [
          { title: '第 1 步 预约参观', text: '在线填写预约，招生老师电话确认时间。' },
          { title: '第 2 步 提交报名', text: '参观后在线提交入园报名。' },
          { title: '第 3 步 面谈与体检', fact: '面谈安排与入园体检要求' },
          { title: '第 4 步 录取通知', fact: '通知方式与时间' },
          { title: '第 5 步 办理入园', fact: '缴费与入园手续' },
          { title: '第 6 步 入园适应', fact: '新生适应期安排' },
        ],
      },
      {
        id: 'materials',
        title: '所需材料',
        items: [{ title: '材料清单', fact: '如户口本、出生证明、预防接种证、入园体检表等，以园所通知为准' }],
      },
      {
        id: 'fees',
        title: '收费说明',
        items: [
          { title: '保教费', fact: '收费标准' },
          { title: '伙食费', fact: '收费标准' },
          { title: '其他费用与退费规则', fact: '其他费用与退费规则' },
        ],
      },
    ],
  },
}

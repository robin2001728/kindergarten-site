/**
 * 站点配置：园所事实信息集中在这里。
 * 值为 null 表示园所尚未提供，页面会显示"待园所提供"占位，不要填编造的内容。
 * 拿到真实资料后只改这个文件即可。
 */
export const site = {
  name: '云时代传承幼儿园',
  shortName: '云时代传承',
  city: '长沙市',
  district: '岳麓区',

  /** 详细地址，如"长沙市岳麓区某某路某某号" */
  address: '湖南省长沙市岳麓区岳麓西大道158号（长房·云时代小区内）',
  /** 招生咨询电话，纯数字或带区号，如 "0731xxxxxxxx" */
  phone: '13341316394',
  email: null as string | null,
  /** 接待时间，如"周一至周五 8:30 至 17:30" */
  receptionHours: '上午 9:00—11:00，下午 14:30—16:00',
  /** ICP 备案号 */
  icp: null as string | null,

  qr: {
    /** 园所公众号二维码图片路径，放到 public/qr/ 下，如 "/qr/official-account.png" */
    officialAccount: null as string | null,
    /** 招生咨询老师微信二维码 */
    admissionsTeacher: null as string | null,
    /** 招生老师称呼，如"王老师" */
    admissionsTeacherName: '汪老师',
    /** 招生老师咨询时间 */
    admissionsTeacherHours: '上午 9:00—11:00，下午 14:30—16:00',
  },

  /**
   * 表单接口路径前缀，如 /api/forms 或 https://api.example.com/api/forms。
   * 为 null 时表单仍可填写校验，但会告知家长"暂未发送"。
   */
  formsApi: '/api/forms' as string | null,
}

export const nav = [
  { to: '/', label: '首页' },
  { to: '/about', label: '走进我们' },
  { to: '/curriculum', label: '课程与生活' },
  { to: '/teachers', label: '师资团队' },
  { to: '/safety', label: '安全健康' },
  { to: '/news', label: '园所动态' },
  { to: '/admissions', label: '招生入园' },
  { to: '/contact', label: '联系我们' },
] as const

export const primaryCta = { to: '/admissions/visit', label: '预约来园参观' } as const

/* =========================================================
   中山·剑士公会 — 站点脚本
   内容数据 + 双语切换 + 交互
   ========================================================= */
(function () {
  'use strict';

  var LANG = /[?&]lang=en/.test(location.search) ? 'en' : 'zh';

  /* ---------------------------------------------------------
     静态文案 i18n
     --------------------------------------------------------- */
  var I18N = {
    zh: {
      brand: '中山·剑士公会',
      brand_sub: 'HEMA · EST. 2022',
      nav_home: '首页', nav_about: '关于', nav_coaches: '教练', nav_courses: '课程',
      nav_fees: '收费', nav_gallery: '学员风采', nav_events: '活动时间线',
      nav_contact: '预约体验',

      hero_kicker: 'ZHONGSHAN · HISTORICAL EUROPEAN MARTIAL ARTS',
      hero_title: '中山·剑士公会',
      hero_sub: '中山 HEMA 历史剑术俱乐部',
      hero_slogan: '以武会友，交剑知爱',
      hero_cta1: '预约首次体验',
      hero_cta2: '了解课程体系',
      hp1: '历史复原', hp2: '体系训练', hp3: '安全解压', hp4: '交友娱乐',

      q1_t: '课程体系', q1_d: '长剑、军刀、迅捷剑与体能训练',
      q2_t: '教练团队', q2_d: '两位常驻教练，赛事与教学经验',
      q3_t: '学员风采', q3_d: '比赛、表演与日常训练合影',
      q4_t: '联系预约', q4_d: '地址、开放时间与体验课预约',
      recent_title: '近期活动', recent_more: '全部活动记录 →',

      about_title: '关于我们',
      about_lead: '2022 年 11 月成立于中山石岐，专注历史欧洲武技（HEMA）的复原与教学。',
      about_p1: '中山剑士公会，中山首家且唯一专注于历史武技复原的专业剑术研习机构，2022 年 11 月 30 日正式成立。公会系统研习长剑（Langschwert）、军刀（Military Sabre）与迅捷剑（Rapier）三大核心体系，致力于为爱好者构建严谨、规范且充满活力的研习平台。',
      about_p2: '前身为「中山剑术研习会」，彼时条件简陋，仅依托合租场地、四柄钢剑与一套公用护具维系同好交流。志同道合者日渐众多，2022 年 6 月，创始团队决意打造专业化训练空间，最终落户石岐拱辰路石岐灯饰文化广场（原拱辰小学教学楼）——虽无电梯之便，其独特空间结构倒也自然成就了训练前的有效热身。',
      about_p3: '公会深知身心兼修之道。除核心剑术研习外，亦提供传统棋艺（象棋、围棋）、精选策略桌游、VR 设备与主流游戏主机，助力会员于高强度训练后放松身心。护具精良，教练团队坐镇，辅以十余位资深常驻会员及独特的「四员」喵星人伙伴。',
      about_p4: '专业、热忱、互助——这是中山剑士公会努力营造的氛围。我们虽是一家小型俱乐部，却力求在技艺传承与社群建设上做到极致。大门敞开，诚邀对历史剑术怀抱真诚兴趣的朋友前来交流、体验。',
      about_cap: '馆内剑架 · 训练用剑',

      p1_t: '历史复原', p1_d: '依据 14–19 世纪欧洲剑术文献复原技术，每一条动作都能追溯到出处，可以复现，也可以在对练中验证。',
      p2_t: '体系训练', p2_d: '从站架、步法与基本斩击开始，按大纲推进到缠剑（Binden）、距离控制与自由对练，每一阶段都有明确的达标要求。',
      p3_t: '安全解压', p3_d: '全程佩戴护具、控制对抗强度、教练在场带训；练完可以在馆内下棋、打游戏、撸猫，把一周的紧绷卸下来。',
      p4_t: '交友娱乐', p4_d: '馆内备有棋具、策略桌游、VR 与游戏主机，训练之外也是聚会的地方，会员之间大多处成了朋友。',

      coach_title: '教练团队',
      coach_lead: '两位常驻教练，负责日常课程、对练指导与赛事带队。',
      coach_record: '主要战绩',
      coach_years: '年教龄',
      coach_empty: '照片待补',

      disc_title: '课程体系',
      disc_lead: '三条剑术脉络与体能训练，另设每周固定课程与自由练习时间。',
      sched_title: '每周课表',
      sched_more: '收费与体验课详情 →',
      sched_note: '场馆开放：周二至周日 15:30 – 23:30',
      wb_closed: '闭馆',
      wb_open: '自由练习',
      wb_open_note: '可自行对练',
      wb_open_note2: '可预约对练',
      wb_lg_gold: '长剑课',
      wb_lg_plum: '迅捷剑课',
      wb_lg_open: '开放练习',
      wb_lg_off: '闭馆日',

      fee_title: '收费',
      fee_lead: '首次体验 68 元，会员卡按期计费，护具可租。',
      trial_tag: '首次体验',
      trial_unit: ' / 单次',
      trial_note: '不含钢制护具租金 · 需提前一天预约',
      trial_cta: '微信预约',
      extra_title: '其他',

      gal_title: '学员风采',
      gal_lead: '2022 年以来的部分活动合影。',

      tl_title: '活动时间线',
      tl_lead: '2022 年 11 月成立至今的活动记录。',

      ct_title: '联系与预约',
      ct_lead: '首次到访建议提前一天联系，说明想来的日期即可。',
      ct_person: '预约联系人', ct_phone: '电话', ct_wechat: '微信',
      ct_mp: '微信公众号', ct_mp_v: '中山剑士公会',
      ct_bili: 'B 站 · 训练录像', ct_bili_v: '@爱喝可乐的大丁丁',
      ct_bili_btn: '在 B 站看训练录像',
      ct_mail: '邮箱',
      ct_hours: '开放时间', ct_hours_v: '周二至周日 15:30 – 23:30',
      ct_addr: '广东省中山市石岐街道拱辰路 42 号<br>灯饰文化广场 五楼',
      ct_map: '在高德地图中打开',
      ct_notice_t: '到访须知',
      ct_n1: '穿运动服和运动鞋，别穿牛仔裤',
      ct_n2: '自带水和毛巾，提前 10 分钟到',
      ct_n3: '第一次来不用买装备，护具可租',
      ct_n4: '16 岁以上，零基础可来',
      qr_mp: '微信公众号', qr_mp_note: '扫码关注',
      qr_wx: '个人微信', qr_wx_note: '微信号 ZSHEMA',
      qr_ph: '二维码<br>待补',

      faq_title: '常见问题',
      foot_rights: '本站图片版权归本会所有，未经许可请勿转载'
    },
    en: {
      brand: 'Swordsmen\u2019s Guild',
      brand_sub: 'ZHONGSHAN · HEMA',
      nav_home: 'Home', nav_about: 'About', nav_coaches: 'Coaches', nav_courses: 'Classes',
      nav_fees: 'Fees', nav_gallery: 'Members', nav_events: 'Timeline',
      nav_contact: 'Book a Visit',

      hero_kicker: 'ZHONGSHAN · HISTORICAL EUROPEAN MARTIAL ARTS',
      hero_title: 'Swordsmen\u2019s Guild',
      hero_sub: 'Historical European Martial Arts · Zhongshan',
      hero_slogan: 'Meet by arms, befriend by the blade',
      hero_cta1: 'Book Your First Class',
      hero_cta2: 'Explore Disciplines',
      hp1: 'Treatise-based', hp2: 'Structured', hp3: 'Safe & relaxing', hp4: 'Friends & fun',

      q1_t: 'Classes', q1_d: 'Longsword, sabre, rapier and conditioning',
      q2_t: 'Coaches', q2_d: 'Two resident coaches, competition and teaching experience',
      q3_t: 'Members', q3_d: 'Tournaments, shows and training photographs',
      q4_t: 'Visit', q4_d: 'Address, opening hours and trial booking',
      recent_title: 'Recent Events', recent_more: 'All events →',

      about_title: 'About Us',
      about_lead: 'Founded in Shiqi, Zhongshan in November 2022 — a club devoted to the reconstruction and teaching of historical European martial arts.',
      about_p1: 'Zhongshan Swordsmen\u2019s Guild is the city\u2019s first and only institution devoted to the reconstruction of historical European martial arts, formally established on 30 November 2022. We study three core systems — the longsword (Langschwert), the military sabre, and the rapier — building a rigorous, structured and lively platform for enthusiasts.',
      about_p2: 'Our predecessor was the Zhongshan Historical Fencing Study Group, when a shared rented space, four steel swords and one set of communal gear were enough to keep the conversation going. As more like-minded people joined, in June 2022 the founding team resolved to build a dedicated training hall — finally settling on the fifth floor of the Lighting Culture Plaza on Gongchen Road (formerly the Gongchen Primary School building). There is no lift; the stairs make a fine warm-up.',
      about_p3: 'We believe training sharpens both body and mind. Beyond the sword, the hall offers Chinese chess and Go, a curated shelf of strategy board games, VR equipment and consoles — a place to unwind after hard sparring. Good gear, coaches on the floor, a dozen long-standing members, and four resident cats.',
      about_p4: 'Professional, warm, mutual aid — that is the atmosphere we work to keep. We are a small club, but we try to do both craft and community to the fullest. The door is open: if you carry a genuine interest in historical fencing, come and try.',
      about_cap: 'The rack · Training swords',

      p1_t: 'Historical Reconstruction', p1_d: 'Technique rebuilt from 14th–19th century European treatises — every action traceable to a source, reproducible, and testable in sparring.',
      p2_t: 'Structured Training', p2_d: 'From stance, footwork and basic cuts, through bind work (Binden) and measure, to free sparring — each stage has a clear standard to meet.',
      p3_t: 'Safe & Relaxing', p3_d: 'Full gear, controlled intensity and a coach on the floor. Afterwards: chess, games and cats — the week comes off with the mask.',
      p4_t: 'Friends & Fun', p4_d: 'Chess sets, strategy board games, VR and consoles. The hall is a place to gather as much as to train, and most members become friends.',

      coach_title: 'Coaches',
      coach_lead: 'Two resident coaches, handling weekly classes, sparring supervision and tournament teams.',
      coach_record: 'Competitive Record',
      coach_years: 'yrs teaching',
      coach_empty: 'Photo pending',

      disc_title: 'Disciplines',
      disc_lead: 'Three sword lineages plus conditioning, with fixed weekly classes and open practice.',
      sched_title: 'Weekly Schedule',
      sched_more: 'Fees & trial class \u2192',
      sched_note: 'Hall open: Tue – Sun, 15:30 – 23:30',
      wb_closed: 'Closed',
      wb_open: 'Open floor',
      wb_open_note: 'Train on your own',
      wb_open_note2: 'Sparring by booking',
      wb_lg_gold: 'Longsword class',
      wb_lg_plum: 'Rapier class',
      wb_lg_open: 'Open practice',
      wb_lg_off: 'Closed day',

      fee_title: 'Membership',
      fee_lead: 'First trial ¥68; memberships are billed by period; gear rental available.',
      trial_tag: 'First Trial',
      trial_unit: ' / session',
      trial_note: 'Steel gear rental not included · Book one day ahead',
      trial_cta: 'Book on WeChat',
      extra_title: 'Extras',

      gal_title: 'Members',
      gal_lead: 'A selection of group photographs from our events since 2022.',

      tl_title: 'Timeline',
      tl_lead: 'Events since the club was founded in November 2022.',

      ct_title: 'Visit & Book',
      ct_lead: 'Message us a day ahead for your first visit, with the date you have in mind.',
      ct_person: 'Contact', ct_phone: 'Phone', ct_wechat: 'WeChat',
      ct_mp: 'Official Account', ct_mp_v: 'Zhongshan Swordsmen\u2019s Guild',
      ct_bili: 'Bilibili · Training footage', ct_bili_v: '@爱喝可乐的大丁丁',
      ct_bili_btn: 'Training footage on Bilibili',
      ct_mail: 'Email',
      ct_hours: 'Opening Hours', ct_hours_v: 'Tue – Sun, 15:30 – 23:30',
      ct_addr: '5F, Lighting Culture Plaza, 42 Gongchen Rd,<br>Shiqi District, Zhongshan, Guangdong',
      ct_map: 'Open in Amap',
      ct_notice_t: 'Before You Come',
      ct_n1: 'Sportswear and trainers — no jeans',
      ct_n2: 'Bring water and a towel; arrive 10 minutes early',
      ct_n3: 'No gear needed at first — rental available',
      ct_n4: 'Ages 16+, absolute beginners welcome',
      qr_mp: 'WeChat Official', qr_mp_note: 'Scan to follow',
      qr_wx: 'WeChat', qr_wx_note: 'ID: ZSHEMA',
      qr_ph: 'QR code<br>pending',

      faq_title: 'FAQ',
      foot_rights: 'All photographs © Zhongshan Swordsmen\u2019s Guild. Please do not reuse without permission.'
    }
  };

  /* ---------------------------------------------------------
     内容数据
     --------------------------------------------------------- */
  var COACHES = [
    {
      zh: '巫师', en: 'Wizard',
      roleZh: '教练', roleEn: 'Coach',
      sysZh: '早期德剑 · 西班牙迅捷剑', sysEn: 'Early German Longsword · Spanish Rapier',
      years: 4,
      photo: 'assets/img/coach-wushi.jpg',
      bioZh: '2020 年练习 HEMA 至今，期间游历各地学习多种武术系统。',
      bioEn: 'Training HEMA since 2020, travelling widely to study a range of martial systems.',
      recordZh: [
        '海南剑士新人赛 冠军',
        '中山尚高国际击剑团体赛 冠军',
        '东莞赛剑杯 殿军',
        '深圳龙岗武协认证 短兵教练员 / 裁判员（师从阮文翩）',
        '武汉「大学之城」杯 主裁'
      ],
      recordEn: [
        'Champion — Hainan Swordsmen Rookie Cup',
        'Champion — Zhongshan Shanggao International Fencing (Team)',
        '4th place — Dongguan Saijian Cup',
        'Certified short-weapon coach & referee, Shenzhen Longgang Wushu Association (under Ruan Wenpian)',
        'Head referee — Wuhan \u201cCity of Universities\u201d Cup'
      ]
    },
    {
      zh: '董蕴坤（阿坤）', en: 'Dong Yunkun (Kun)',
      roleZh: '教练', roleEn: 'Coach',
      sysZh: '梅耶长剑 · 法布里斯迅捷剑', sysEn: 'Meyer Longsword · Fabris Rapier',
      years: 3,
      photo: '',
      bioZh: '2022 年练习 HEMA 至今，跟随知名剑客阿喵学习长剑与迅捷剑体系。',
      bioEn: 'Training HEMA since 2022, studying longsword and rapier under the well-known fencer Amiao.',
      recordZh: [
        '深圳红鱼杯 冠军',
        '深圳龙岗武协认证 短兵教练员 / 裁判员（师从阮文翩）'
      ],
      recordEn: [
        'Champion — Shenzhen Red Fish Cup',
        'Certified short-weapon coach & referee, Shenzhen Longgang Wushu Association (under Ruan Wenpian)'
      ]
    }
  ];

  var DISCIPLINES = [
    {
      latin: 'Langschwert',
      zh: '长剑', en: 'Longsword',
      descZh: '以利希特瑙尔（Liechtenauer）至梅耶（Meyer）一系的剑术文献为据，用训练剑 federschwert 练习。内容涵盖架势、斩击（Hau）、缠剑（Binden）、距离与时机，是一套完整、可验证的攻防体系。',
      descEn: 'The Liechtenauer–Meyer lineage of treatise longsword, trained with the federschwert: guards, cuts (Hau), bind work (Binden), measure and timing — a complete, testable system.'
    },
    {
      latin: 'Military Sabre',
      zh: '军刀', en: 'Military Sabre',
      descZh: '19 世纪军中刀术，以 Hutton、Waite 等人的教材为据，动作直接、节奏明快。对新手友好，是进入对抗与建立体能的入口。',
      descEn: 'Nineteenth-century military sword drill after Hutton and Waite — direct and fast. An approachable entry into sparring and conditioning.'
    },
    {
      latin: 'Fabris · Destreza',
      zh: '迅捷剑', en: 'Rapier',
      descZh: '馆内并行两条刺剑脉络：法布里斯（Fabris）体系讲求线路、步法与距离的直接控制；至高之术（Destreza）以几何与圆构建攻防。两者是不同的流派，由不同教练分别带课，入门时选定一条即可。',
      descEn: 'Two parallel rapier lineages: the Fabris method, built on line, footwork and direct control of measure; and La Verdadera Destreza, built on geometry and the circle. They are distinct schools taught by different coaches — pick one to begin with.'
    },
    {
      latin: 'Conditioning',
      zh: '体能训练', en: 'Conditioning',
      descZh: '步法、体能、条件对练（conditioned sparring）与教学复盘，补足主体系之外的能力，也是新人建立距离感与身体协调的起点。',
      descEn: 'Footwork, conditioning, conditioned sparring and review — the supporting work that builds distance, coordination and good habits in a beginner.'
    }
  ];

  var WEEK = [
    { dayZh: '周一', dayEn: 'Mon', off: true },
    { dayZh: '周二', dayEn: 'Tue', open: true },
    { dayZh: '周三', dayEn: 'Wed', open: true },
    { dayZh: '周四', dayEn: 'Thu', open: true },
    { dayZh: '周五', dayEn: 'Fri',
      course: {
        nameZh: '梅耶长剑', name2Zh: '法布里斯迅捷剑',
        nameEn: 'Meyer Longsword', name2En: 'Fabris Rapier',
        coachZh: '阿坤', coachEn: 'Kun', mins: 90, time: '15:30–17:00', tone: 'is-gold'
      } },
    { dayZh: '周六', dayEn: 'Sat',
      course: {
        nameZh: '迅捷剑', name2Zh: '至高之术 Destreza',
        nameEn: 'Rapier', name2En: 'Destreza',
        coachZh: '巫师', coachEn: 'Wizard', mins: 90, time: '15:30–17:00', tone: 'is-plum'
      } },
    { dayZh: '周日', dayEn: 'Sun', open: true, bookable: true }
  ];

  var FEES = [
    { zh: '单次卡', en: 'Single', price: '¥98', unitZh: '/ 次', unitEn: '/ session',
      metaZh: '不含护具租金', metaEn: 'Gear rental not included', feature: false },
    { zh: '十次卡', en: '10-Session Card', price: '¥980', unitZh: '/ 10 次', unitEn: '/ 10 sessions',
      metaZh: '含护具租金', metaEn: 'Gear rental included', feature: true },
    { zh: '月卡', en: 'Monthly', price: '¥880', unitZh: '/ 30 天', unitEn: '/ 30 days',
      metaZh: '不限次数', metaEn: 'Unlimited sessions', feature: false },
    { zh: '月卡 · 学生', en: 'Monthly · Student', price: '¥660', unitZh: '/ 30 天', unitEn: '/ 30 days',
      metaZh: '需出示学生证', metaEn: 'Student ID required', feature: false },
    { zh: '季卡', en: 'Quarterly', price: '¥2,100', unitZh: '/ 90 天', unitEn: '/ 90 days',
      metaZh: '不限次数', metaEn: 'Unlimited sessions', feature: false },
    { zh: '年卡', en: 'Annual', price: '¥7,200', unitZh: '/ 365 天', unitEn: '/ 365 days',
      metaZh: '不限次数，长期最划算', metaEn: 'Unlimited — best long-term value', feature: false }
  ];

  var EXTRAS = [
    { zh: '护具租用', en: 'Gear rental', price: '¥50', noteZh: '当天不计件', noteEn: 'per day, unlimited items' },
    { zh: '储物柜', en: 'Locker', price: '¥100', noteZh: '每月', noteEn: 'per month' }
  ];

  var GALLERY = [
    { img: 'gallery-01.jpg', zh: '天悦城新人赛', en: 'Tianyue City Rookie Cup', date: '2023.06' },
    { img: 'gallery-02.jpg', zh: 'HEMA 兵击格斗邀请赛', en: 'HEMA Invitational', date: '2023.08' },
    { img: 'gallery-03.jpg', zh: '天悦城剑术宣讲会', en: 'Tianyue City Talk', date: '2023.12' },
    { img: 'gallery-04.jpg', zh: '天下第一武道会', en: 'Under-Heaven Martial Meet', date: '2024.05' },
    { img: 'gallery-05.jpg', zh: '第一届珠江杯', en: 'Pearl River Cup I', date: '2024.07' },
    { img: 'gallery-06.jpg', zh: '意大利长剑公开课', en: 'Italian Longsword Workshop', date: '2025.10' },
    { img: 'gallery-07.jpg', zh: '第二届珠江杯 · 颁奖', en: 'Pearl River Cup II · Podium', date: '2025.10' },
    { img: 'gallery-08.jpg', zh: '大师长剑集训', en: 'Master Longsword Camp', date: '2025.11' },
    { img: 'gallery-09.jpg', zh: '心屿杯', en: 'Xinyu Cup', date: '2026.01' },
    { img: 'gallery-10.jpg', zh: '第三届珠江杯', en: 'Pearl River Cup III', date: '2026.07' },
    { img: 'gallery-11.jpg', zh: '广州幻声公园迅捷剑挑战赛', en: 'Guangzhou Huansheng Rapier Challenge', date: '2026.09' },
    { img: 'gallery-12.jpg', zh: '兴中广场圣诞交流赛', en: 'Xingzhong Christmas Exchange', date: '2023.12' }
  ];

  var TIMELINE = [
    { date: '2023.06', zh: '天悦城新人赛', en: 'Tianyue City Rookie Cup', typeZh: '比赛', typeEn: 'Tournament', img: 'timeline-02.jpg' },
    { date: '2023.07', zh: '剑与舞剑术表演赛', en: 'Sword & Dance Showcase', typeZh: '表演赛', typeEn: 'Showcase', img: 'timeline-03.jpg' },
    { date: '2023.08', zh: 'HEMA 兵击格斗邀请赛', en: 'HEMA Invitational', typeZh: '邀请赛', typeEn: 'Invitational', img: 'timeline-05.jpg' },
    { date: '2023.12', zh: '兴中广场圣诞交流赛', en: 'Xingzhong Christmas Exchange', typeZh: '交流赛', typeEn: 'Exchange', img: 'timeline-06.jpg' },
    { date: '2023.12', zh: '天悦城剑术宣讲会', en: 'Tianyue City Talk', typeZh: '宣讲', typeEn: 'Talk', img: 'timeline-07.jpg' },
    { date: '2024.02', zh: '俱乐部野营团聚', en: 'Club Camp Gathering', typeZh: '团建', typeEn: 'Social', img: 'timeline-08.jpg' },
    { date: '2024.05', zh: '「天下第一武道会」', en: 'Under-Heaven Martial Meet', typeZh: '比赛', typeEn: 'Tournament', img: 'timeline-09.jpg' },
    { date: '2024.07', zh: '第一届珠江杯', en: 'Pearl River Cup I', typeZh: '比赛', typeEn: 'Tournament', img: 'timeline-10.jpg' },
    { date: '2024.10', zh: '攻防战团建活动', en: 'Attack & Defence Team Day', typeZh: '团建', typeEn: 'Social', img: 'timeline-11.jpg' },
    { date: '2024.12', zh: 'VVpark 表演赛', en: 'VVpark Showcase', typeZh: '表演赛', typeEn: 'Showcase', img: 'timeline-12.jpg' },
    { date: '2025.06', zh: '小榄读书会', en: 'Xiaolan Reading Session', typeZh: '社群活动', typeEn: 'Community', img: 'timeline-13.jpg' },
    { date: '2025.07', zh: 'VVpark 冷锋鉴赏', en: 'VVpark Cold Steel Showcase', typeZh: '鉴赏赛', typeEn: 'Showcase', img: 'timeline-14.jpg' },
    { date: '2025.10', zh: '意大利长剑公开课', en: 'Italian Longsword Workshop', typeZh: '公开课', typeEn: 'Workshop', img: 'timeline-15.jpg' },
    { date: '2025.10', zh: '第二届珠江杯', en: 'Pearl River Cup II', typeZh: '比赛', typeEn: 'Tournament', img: 'timeline-16.jpg' },
    { date: '2025.11', zh: '大师长剑集训', en: 'Master Longsword Camp', typeZh: '集训', typeEn: 'Camp', img: 'timeline-17.jpg' },
    { date: '2026.01', zh: '心屿杯', en: 'Xinyu Cup', typeZh: '比赛', typeEn: 'Tournament', img: 'timeline-18.jpg' },
    { date: '2026.07', zh: '第三届珠江杯', en: 'Pearl River Cup III', typeZh: '比赛', typeEn: 'Tournament', img: 'timeline-19.jpg' },
    { date: '2026.09', zh: '广州幻声公园迅捷剑挑战赛', en: 'Guangzhou Rapier Challenge', typeZh: '挑战赛', typeEn: 'Challenge', img: 'timeline-20.jpg' },
    { date: '2026.11', zh: '华发商都表演赛', en: 'Huafa Mall Showcase', typeZh: '表演赛', typeEn: 'Showcase', img: 'timeline-21.jpg' }
  ];

  var FAQ = [
    { qZh: '零基础可以来吗？', qEn: 'Can I join with zero experience?',
      aZh: '可以。课程从最基础的站架、步法和握剑开始，绝大多数会员都是零基础入门。教练按你的进度带，不需要任何武术底子。',
      aEn: 'Absolutely. We start from stance, footwork and how to hold a sword. Most of our members began with no background at all. The coach works at your pace.' },
    { qZh: '需要自己买装备吗？大概多少钱？', qEn: 'Do I need my own gear? How much?',
      aZh: '前期不用。社团有公用护具可借（租金 50 元/天），长剑也可以先借用。练到稳定阶段再逐步配齐：面罩、护甲衣、手套、护裆是必买项，具体型号可以直接问教练。',
      aEn: 'Not at first. Communal gear is available (¥50/day), and longswords can be borrowed. Build your kit as you settle in — mask, jacket, gloves and groin guard are the essentials. Ask the coach for specific models.' },
    { qZh: '会不会很危险？容易受伤吗？', qEn: 'Is it dangerous? Do people get hurt?',
      aZh: '任何对抗性运动都有风险，HEMA 的安全取决于训练规范。我们要求全程佩戴护具、控制对抗强度、教练在场带训；新手先练动作与距离，达到要求才进入自由对练。',
      aEn: 'Any combat sport carries risk; safety in HEMA depends on how you train. We require full gear, controlled intensity and a coach on the floor. Beginners drill technique and distance first, and only spar once they are ready.' },
    { qZh: '多大年龄可以练？有上限吗？', qEn: 'Is there an age limit?',
      aZh: '16 岁以上可以参加常规训练。年龄上限没有硬性限制，体能可以循序渐进建立，社团里也有三十多岁的会员。',
      aEn: 'Regular training starts at 16. There is no hard upper limit — conditioning is built gradually, and we have members in their thirties.' },
    { qZh: '女生可以练吗？', qEn: 'Can women train here?',
      aZh: '可以，女生会员不少。护具男女款都有，训练强度按个人情况调整。',
      aEn: 'Yes — we have a good number of female members. Gear comes in both cuts, and intensity is adjusted per person.' },
    { qZh: '一次训练多久？强度大吗？会很累吗？', qEn: 'How long is a session? How hard is it?',
      aZh: '单次课程 90 分钟。前半小时热身与基本功，中段技术讲解与操练，后段条件对练。强度中等偏上，会出汗，但可以按自己的节奏来。',
      aEn: 'Ninety minutes. Half an hour of warm-up and fundamentals, then technique work, then conditioned sparring. Moderately demanding — you will sweat, but you set your own pace.' },
    { qZh: '练多久能上手对练？', qEn: 'How long before I can spar?',
      aZh: '一般 1–2 个月能完成基础动作与安全规范，开始在教练监督下做条件对练；3–6 个月可以参与自由对练。进度因人而异。',
      aEn: 'Typically one to two months to cover the basics and safety rules, then supervised conditioned sparring. Free sparring usually comes at three to six months. Everyone moves at a different speed.' },
    { qZh: '体验课怎么约？收费吗？', qEn: 'How do I book a trial? Is it paid?',
      aZh: '首次体验 68 元 / 单次（不含钢制护具租金）。加微信 ZSHEMA 或致电 199 6634 2371 预约，说明想来的日期即可，建议提前一天。',
      aEn: 'The first trial is ¥68 per session (steel gear rental not included). Add WeChat ZSHEMA or call 199 6634 2371 with the date you would like — one day ahead is best.' },
    { qZh: '需要什么体能基础？要先健身吗？', qEn: 'Do I need a fitness base first?',
      aZh: '不需要。零基础直接来就行，体能会在训练中自然建立。如果有旧伤或特殊情况，提前告诉教练。',
      aEn: 'No. Come as you are — conditioning builds through training. If you have old injuries or special circumstances, just tell the coach beforehand.' },
    { qZh: '社团有比赛吗？新人能参加吗？', qEn: 'Do you compete? Can beginners join?',
      aZh: '有。社团每年参加珠三角多场 HEMA 赛事，也自办珠江杯。新人可以先观赛、做后勤，达到安全要求后由教练带着报名新人组。',
      aEn: 'Yes. We enter several HEMA events around the Pearl River Delta each year and host the Pearl River Cup ourselves. Beginners can watch or help out first, then enter rookie brackets once they meet the safety requirements.' },
    { qZh: '一周来几次比较合适？', qEn: 'How often should I come?',
      aZh: '建议每周 1–2 次起步，先建立动作记忆；进阶阶段 2–3 次。按自己的时间安排，不必勉强。',
      aEn: 'One to two sessions a week to begin with, to build muscle memory; two to three once you progress. Fit it around your life — no need to force it.' },
    { qZh: '训练完能洗澡吗？有更衣室吗？', qEn: 'Are there changing rooms or showers?',
      aZh: '场馆可以更衣，建议自带毛巾和替换衣物。淋浴设施的具体情况到场确认，或提前微信问一句。',
      aEn: 'There is space to change — bring a towel and a spare shirt. For shower facilities, please check on site or ask us on WeChat beforehand.' }
  ];

  /* ---------------------------------------------------------
     工具
     --------------------------------------------------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function pick(o, k) { return o[k + (LANG === 'zh' ? 'Zh' : 'En')]; }
  function t(key) { return (I18N[LANG] && I18N[LANG][key]) || (I18N.zh[key] || ''); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  var PHOTO_BASE = 'assets/img/';

  /* ---------------------------------------------------------
     渲染
     --------------------------------------------------------- */
  function renderCoaches() {
    var box = $('#coachGrid');
    if (!box) return;
    box.innerHTML = '';
    COACHES.forEach(function (c) {
      var name = LANG === 'zh' ? c.zh : c.en;
      var card = el('article', 'coach reveal');
      var portrait = c.photo
        ? '<div class="coach-portrait"><img src="' + c.photo + '" alt="' + name + '" loading="lazy"></div>'
        : '<div class="coach-portrait is-empty"><span>' + t('coach_empty') + '</span></div>';
      var recs = (LANG === 'zh' ? c.recordZh : c.recordEn).map(function (r) {
        return '<li>' + r + '</li>';
      }).join('');
      card.innerHTML =
        portrait +
        '<div class="coach-body">' +
          '<h3 class="coach-name">' + name + '</h3>' +
          '<span class="coach-role">' + (LANG === 'zh' ? c.roleZh : c.roleEn) +
            ' · ' + c.years + ' ' + t('coach_years') + '</span>' +
          '<p class="coach-sys">' + (LANG === 'zh' ? c.sysZh : c.sysEn) + '</p>' +
          '<p class="coach-bio">' + (LANG === 'zh' ? c.bioZh : c.bioEn) + '</p>' +
          '<div class="coach-record"><h4>' + t('coach_record') + '</h4><ul>' + recs + '</ul></div>' +
        '</div>';
      box.appendChild(card);
    });
  }

  function renderDisciplines() {
    var box = $('#discGrid');
    if (!box) return;
    box.innerHTML = '';
    DISCIPLINES.forEach(function (d, i) {
      var row = el('div', 'disc-row reveal');
      var title = LANG === 'zh' ? d.zh : d.en;
      var latin = d.latin.toLowerCase() === title.toLowerCase() ? '' : d.latin;
      row.innerHTML =
        '<span class="disc-no">' + ('0' + (i + 1)).slice(-2) + '</span>' +
        '<div>' +
          '<div class="disc-head">' +
            '<h3>' + title + '</h3>' +
            (latin ? '<span class="disc-latin">' + latin + '</span>' : '') +
          '</div>' +
          '<p>' + (LANG === 'zh' ? d.descZh : d.descEn) + '</p>' +
        '</div>';
      box.appendChild(row);
    });
  }

  function renderSchedule() {
    ['#weekBoard', '#homeWeekBoard'].forEach(function (sel) {
      var box = $(sel);
      if (!box) return;
      box.innerHTML = '';
      WEEK.forEach(function (d) {
        var col = el('div', 'wb-col' + (d.off ? ' is-off' : ''));
        var body;
        if (d.course) {
          var c = d.course;
          body = '<div class="wb-body is-course ' + c.tone + '">' +
            '<div class="wb-course-top"><b>' + (LANG === 'zh' ? c.coachZh : c.coachEn) + '</b><i>' + c.mins + '\u2032</i></div>' +
            '<div class="wb-course-main">' +
              '<strong>' + (LANG === 'zh' ? c.nameZh : c.nameEn) + '</strong>' +
              ((LANG === 'zh' ? c.name2Zh : c.name2En)
                ? '<strong class="is-sub">' + (LANG === 'zh' ? c.name2Zh : c.name2En) + '</strong>'
                : '') +
              '<span>' + c.time + '</span>' +
            '</div>' +
          '</div>';
        } else if (d.off) {
          body = '<div class="wb-body is-off"><span>' + t('wb_closed') + '</span></div>';
        } else {
          body = '<div class="wb-body is-open">' +
            '<div><b>' + t('wb_open') + '</b><i>15:30–23:30</i></div>' +
            '<div class="wb-open-note">' + t(d.bookable ? 'wb_open_note2' : 'wb_open_note') + '</div>' +
          '</div>';
        }
        col.innerHTML = '<div class="wb-day">' + (LANG === 'zh' ? d.dayZh : d.dayEn) + '</div>' + body;
        box.appendChild(col);
      });
    });
    ['#weekNote', '#homeWeekNote'].forEach(function (sel) {
      var note = $(sel);
      if (!note) return;
      note.innerHTML =
        '<span>' + t('wb_lg_gold') + '</span>' +
        '<span class="n-plum">' + t('wb_lg_plum') + '</span>' +
        '<span class="n-open">' + t('wb_lg_open') + '</span>' +
        '<span class="n-off">' + t('wb_lg_off') + '</span>';
    });
  }

  function renderFees() {
    var box = $('#feeGrid');
    if (box) {
      box.innerHTML = '';
      FEES.forEach(function (f) {
        var card = el('article', 'fee' + (f.feature ? ' is-feature' : '') + ' reveal');
        card.innerHTML =
          (f.feature ? '<span class="fee-tag">' + (LANG === 'zh' ? '推荐' : 'POPULAR') + '</span>' : '') +
          '<h3 class="fee-name">' + (LANG === 'zh' ? f.zh : f.en) + '</h3>' +
          '<p class="fee-price">' + f.price + '<em>' + (LANG === 'zh' ? f.unitZh : f.unitEn) + '</em></p>' +
          '<p class="fee-meta">' + (LANG === 'zh' ? f.metaZh : f.metaEn) + '</p>';
        box.appendChild(card);
      });
    }
    var ex = $('#extraList');
    if (ex) {
      ex.innerHTML = '';
      EXTRAS.forEach(function (x) {
        var li = el('li', '');
        li.innerHTML = '<span>' + (LANG === 'zh' ? x.zh : x.en) + '　<span style="opacity:.55">' +
          (LANG === 'zh' ? x.noteZh : x.noteEn) + '</span></span><b>' + x.price + '</b>';
        ex.appendChild(li);
      });
    }
  }

  function renderGallery() {
    var box = $('#galleryGrid');
    if (!box) return;
    box.innerHTML = '';
    GALLERY.forEach(function (g, i) {
      var fig = el('figure', 'gal reveal');
      fig.innerHTML =
        '<img src="' + PHOTO_BASE + g.img + '" alt="' + (LANG === 'zh' ? g.zh : g.en) + '" loading="lazy" data-idx="' + i + '">' +
        '<span>' + g.date + '</span>' +
        '<figcaption>' + (LANG === 'zh' ? g.zh : g.en) + '</figcaption>';
      box.appendChild(fig);
    });
  }

  function renderTimeline() {
    var box = $('#timelineList');
    if (!box) return;
    box.innerHTML = '';
    TIMELINE.forEach(function (m) {
      var li = el('li', 'tl-item');
      li.innerHTML =
        '<div class="tl-time">' + m.date + '</div>' +
        '<div class="tl-card">' +
          '<img src="' + PHOTO_BASE + m.img + '" alt="' + (LANG === 'zh' ? m.zh : m.en) + '" loading="lazy">' +
          '<div class="tl-body">' +
            '<h3 class="tl-name">' + (LANG === 'zh' ? m.zh : m.en) + '</h3>' +
          '</div>' +
        '</div>';
      box.appendChild(li);
    });
  }

  function renderRecent() {
    var box = $('#recentGrid');
    if (!box) return;
    box.innerHTML = '';
    TIMELINE.slice(-3).reverse().forEach(function (m) {
      var card = el('article', 'recent-card reveal');
      card.innerHTML =
        '<a href="#/events"><img src="' + PHOTO_BASE + m.img + '" alt="' + (LANG === 'zh' ? m.zh : m.en) + '" loading="lazy"></a>' +
        '<div class="recent-body">' +
          '<div class="recent-meta">' + m.date + '</div>' +
          '<h3>' + (LANG === 'zh' ? m.zh : m.en) + '</h3>' +
        '</div>';
      box.appendChild(card);
    });
  }

  function renderFaq() {
    var box = $('#faqList');
    if (!box) return;
    box.innerHTML = '';
    FAQ.forEach(function (f, i) {
      var d = document.createElement('details');
      if (i === 0) d.open = true;
      d.innerHTML =
        '<summary>' + (LANG === 'zh' ? f.qZh : f.qEn) + '</summary>' +
        '<p>' + (LANG === 'zh' ? f.aZh : f.aEn) + '</p>';
      box.appendChild(d);
    });
  }

  function applyI18n() {
    $$('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      var v = t(k);
      if (v) n.innerHTML = v;
    });
    document.documentElement.lang = LANG === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('data-lang', LANG);
    var btn = $('#langBtn');
    if (btn) btn.textContent = LANG === 'zh' ? 'EN' : '中';
  }

  function renderAll() {
    applyI18n();
    renderCoaches();
    renderDisciplines();
    renderSchedule();
    renderFees();
    renderGallery();
    renderTimeline();
    renderRecent();
    renderFaq();
    observeReveals();
    showPage(pageFromHash(), true);
  }

  /* ---------------------------------------------------------
     交互
     --------------------------------------------------------- */
  // 导航滚动态
  var nav = $('#nav'), toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('is-solid', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- 标签页切换（hash 路由） ---------------- */
  var PAGES = ['home', 'about', 'coaches', 'courses', 'fees', 'gallery', 'events', 'contact'];
  var PAGE_TITLE = {
    home: 'brand', about: 'about_title', coaches: 'coach_title', courses: 'disc_title',
    fees: 'fee_title', gallery: 'gal_title', events: 'tl_title',
    contact: 'ct_title'
  };

  function pageFromHash() {
    var h = (location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');
    return PAGES.indexOf(h) >= 0 ? h : 'home';
  }

  function revealInView() {
    var vh = window.innerHeight;
    $$('.page.is-active .reveal').forEach(function (n) {
      if (n.getBoundingClientRect().top < vh - 40) n.classList.add('in');
    });
  }

  function showPage(name, skipScroll) {
    $$('.page').forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-page') === name);
    });
    $$('[data-page-link]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-page-link') === name);
    });
    if (!skipScroll) {
      var root = document.documentElement;
      var prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      root.style.scrollBehavior = prev;
    }
    if (name === 'home') {
      document.title = LANG === 'zh'
        ? '中山·剑士公会官网'
        : 'Zhongshan Swordsmen\u2019s Guild';
    } else {
      document.title = t(PAGE_TITLE[name]) + ' | ' + (LANG === 'zh' ? '中山·剑士公会官网' : t('brand'));
    }
    setTimeout(revealInView, 60);
  }

  window.addEventListener('hashchange', function () {
    showPage(pageFromHash());
  });

  // 汉堡菜单
  var burger = $('#burger'), navLinks = $('#navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // 语言切换
  var langBtn = $('#langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      LANG = LANG === 'zh' ? 'en' : 'zh';
      renderAll();
    });
  }

  // 滚动进场
  var io = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (n) { n.classList.add('in'); });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
    $$('.reveal').forEach(function (n, i) {
      n.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(n);
    });
  }

  // 灯箱
  var lb = el('div', 'lightbox');
  lb.innerHTML = '<button class="lightbox-close" aria-label="Close">×</button><img alt=""><p class="lightbox-cap"></p>';
  document.body.appendChild(lb);

  function openLightbox(src, cap) {
    lb.querySelector('img').src = src;
    lb.querySelector('.lightbox-cap').textContent = cap || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.classList.contains('lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('open')) closeLightbox();
  });

  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest('.gal img');
    if (img) {
      var idx = parseInt(img.getAttribute('data-idx'), 10);
      var g = GALLERY[idx];
      openLightbox(img.src, g ? (LANG === 'zh' ? g.zh : g.en) + ' · ' + g.date : '');
    }
  });

  // 复制微信号
  document.addEventListener('click', function (e) {
    var n = e.target.closest && e.target.closest('.copyable');
    if (!n) return;
    var txt = n.getAttribute('data-copy') || n.textContent.trim();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(txt).then(function () {
        var old = n.textContent;
        n.textContent = LANG === 'zh' ? '已复制' : 'Copied';
        setTimeout(function () { n.textContent = old; }, 1400);
      });
    }
  });

  // 初始化
  renderAll();
})();

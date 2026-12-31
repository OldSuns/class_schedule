/**
 * 课程表数据
 * 第五临床医学院 临床医学 2023级 6班7班（湖州市中心医院）
 *
 * 每条课程显式保留 note/location 的 default 与 weeks，便于逐周维护。
 */

export const scheduleData = [
  {
    day: "Monday",
    periods: [
      {
        period: 1,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [11],
            group: null,
            note: { default: "钟晓敬｜糖尿病（下）、非毒性甲状腺肿", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [9],
            group: null,
            note: { default: "钟晓敬｜糖尿病（上）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [7],
            group: null,
            note: { default: "赵辉｜消化道出血", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [5],
            group: null,
            note: { default: "何卫美｜消化性溃疡", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [16],
            group: null,
            note: { default: "王国荣｜非化脓性关节炎，股骨头坏死", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [10],
            group: null,
            note: { default: "李炜｜上肢骨、关节损伤，手外伤及断肢（指）再植（二）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [8],
            group: null,
            note: { default: "蔡立成｜良性前列腺增生，泌尿系统结石", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [6],
            group: null,
            note: { default: "施田力｜泌尿、男生殖系统疾病总论，泌尿、男生殖系统肿瘤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [3],
            group: null,
            note: { default: "刘鹤｜呼吸功能的监测和临床应用，血流动力学监测", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 2,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [11],
            group: null,
            note: { default: "钟晓敬｜糖尿病（下）、非毒性甲状腺肿", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [9],
            group: null,
            note: { default: "钟晓敬｜糖尿病（上）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [7],
            group: null,
            note: { default: "赵辉｜消化道出血", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [5],
            group: null,
            note: { default: "何卫美｜消化性溃疡", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [16],
            group: null,
            note: { default: "王国荣｜非化脓性关节炎，股骨头坏死", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [10],
            group: null,
            note: { default: "李炜｜上肢骨、关节损伤，手外伤及断肢（指）再植（二）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [8],
            group: null,
            note: { default: "蔡立成｜良性前列腺增生，泌尿系统结石", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [6],
            group: null,
            note: { default: "施田力｜泌尿、男生殖系统疾病总论，泌尿、男生殖系统肿瘤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [3],
            group: null,
            note: { default: "刘鹤｜呼吸功能的监测和临床应用，血流动力学监测", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 3,
        courses: [
          {
            name: "眼科学",
            weeks: [1, 2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [13],
            group: null,
            note: { default: "单将成｜青光眼", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [12],
            group: null,
            note: { default: "单将成｜晶状体病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [11],
            group: null,
            note: { default: "马俊杰｜眼眶病、视路疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [10],
            group: null,
            note: { default: "何峰英｜常见全身疾病的眼部表现", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [9],
            group: null,
            note: { default: "马俊杰｜眼外伤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [8],
            group: null,
            note: { default: "王媛媛｜屈光不正与老视、斜视与弱视", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [7],
            group: null,
            note: { default: "单将成｜视网膜病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [6],
            group: null,
            note: { default: "单将成｜葡萄膜疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [5],
            group: null,
            note: { default: "何峰英｜角膜疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [3],
            group: null,
            note: { default: "何峰英｜结膜疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 4,
        courses: [
          {
            name: "眼科学",
            weeks: [1, 2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [13],
            group: null,
            note: { default: "单将成｜青光眼", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [12],
            group: null,
            note: { default: "单将成｜晶状体病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [11],
            group: null,
            note: { default: "马俊杰｜眼眶病、视路疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [10],
            group: null,
            note: { default: "何峰英｜常见全身疾病的眼部表现", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [9],
            group: null,
            note: { default: "马俊杰｜眼外伤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [8],
            group: null,
            note: { default: "王媛媛｜屈光不正与老视、斜视与弱视", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [7],
            group: null,
            note: { default: "单将成｜视网膜病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [6],
            group: null,
            note: { default: "单将成｜葡萄膜疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [5],
            group: null,
            note: { default: "何峰英｜角膜疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "眼科学",
            weeks: [3],
            group: null,
            note: { default: "何峰英｜结膜疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 5,
        courses: []
      },
      {
        period: 6,
        courses: [
          {
            name: "内科学见习",
            weeks: [6],
            group: "6班A组",
            note: { default: "吴国栋｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [3],
            group: "6班A组",
            note: { default: "吴国栋｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "7班C组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [11],
            group: "7班C组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [8],
            group: "7班C组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "7班C组",
            note: { default: "彭礼清｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [7],
            group: "6班A组",
            note: { default: "张健｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "6班A组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [16],
            group: "6班A组",
            note: { default: "莫占峰｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼的6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [17],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "1期6号楼10楼的610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼6楼的706病区示教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "吴锋锋｜下肢骨、关节损伤（二）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 7,
        courses: [
          {
            name: "内科学见习",
            weeks: [6],
            group: "6班A组",
            note: { default: "吴国栋｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [3],
            group: "6班A组",
            note: { default: "吴国栋｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "7班C组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [11],
            group: "7班C组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [8],
            group: "7班C组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "7班C组",
            note: { default: "彭礼清｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [7],
            group: "6班A组",
            note: { default: "张健｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "6班A组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [16],
            group: "6班A组",
            note: { default: "莫占峰｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼的6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [17],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "1期6号楼10楼的610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼6楼的706病区示教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "吴锋锋｜下肢骨、关节损伤（二）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 8,
        courses: [
          {
            name: "内科学见习",
            weeks: [6],
            group: "6班A组",
            note: { default: "吴国栋｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [3],
            group: "6班A组",
            note: { default: "吴国栋｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "7班C组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [11],
            group: "7班C组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [8],
            group: "7班C组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "7班C组",
            note: { default: "彭礼清｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [7],
            group: "6班A组",
            note: { default: "张健｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "6班A组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [16],
            group: "6班A组",
            note: { default: "莫占峰｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼的6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [17],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "1期6号楼10楼的610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼6楼的706病区示教室", weeks: {} }
          }
        ]
      },
      {
        period: 9,
        courses: [
          {
            name: "外科学见习",
            weeks: [16],
            group: "6班A组",
            note: { default: "莫占峰｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼的6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [17],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "1期6号楼10楼的610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "郑华｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "1期7号楼6楼的706病区示教室", weeks: {} }
          }
        ]
      },
      {
        period: 10,
        courses: []
      },
      {
        period: 11,
        courses: []
      },
      {
        period: 12,
        courses: []
      },
      {
        period: 13,
        courses: []
      }
    ]
  },
  {
    day: "Tuesday",
    periods: [
      {
        period: 1,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [16],
            group: null,
            note: { default: "闵婕｜中毒、中暑", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [8],
            group: null,
            note: { default: "何卫美｜功能性胃肠病、胃癌", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [6],
            group: null,
            note: { default: "钟晓敏｜内分泌总论、水电解质代谢和酸碱平衡", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [3],
            group: null,
            note: { default: "赵辉｜胰腺炎", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [12],
            group: null,
            note: { default: "王钱荣｜麻醉相关并发症及其防治", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [10],
            group: null,
            note: { default: "刘洋｜全身麻醉", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [7],
            group: null,
            note: { default: "刘洋｜局部麻醉", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 2,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [16],
            group: null,
            note: { default: "闵婕｜中毒、中暑", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [8],
            group: null,
            note: { default: "何卫美｜功能性胃肠病、胃癌", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [6],
            group: null,
            note: { default: "钟晓敏｜内分泌总论、水电解质代谢和酸碱平衡", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [3],
            group: null,
            note: { default: "赵辉｜胰腺炎", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [12],
            group: null,
            note: { default: "王钱荣｜麻醉相关并发症及其防治", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [10],
            group: null,
            note: { default: "刘洋｜全身麻醉", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [7],
            group: null,
            note: { default: "刘洋｜局部麻醉", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 3,
        courses: [
          {
            name: "外科学A(Ⅱ)",
            weeks: [15],
            group: null,
            note: { default: "朱根锐｜骨与关节化脓性感染，骨与关节结核", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [14],
            group: null,
            note: { default: "陆骞｜颈、腰椎退行性疾病，骨肿瘤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [13],
            group: null,
            note: { default: "王国荣｜运动系统慢性损伤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学(Ⅱ)",
            weeks: [9],
            group: null,
            note: { default: "李炜｜上肢骨、关节损伤，手外伤及断肢（指）再植（一）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [7],
            group: null,
            note: { default: "蔡立成｜泌尿、男生殖系统感染", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [5],
            group: null,
            note: { default: "张津瑜｜消化道大出血的诊断与外科处理原则，急腹症的诊断与鉴别", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [3],
            group: null,
            note: { default: "孙旭｜门静脉高压症，胆道疾病(二)", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [6],
            group: null,
            note: { default: "王士良｜抑郁障碍、焦虑或恐惧性相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 4,
        courses: [
          {
            name: "外科学A(Ⅱ)",
            weeks: [15],
            group: null,
            note: { default: "朱根锐｜骨与关节化脓性感染，骨与关节结核", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [14],
            group: null,
            note: { default: "陆骞｜颈、腰椎退行性疾病，骨肿瘤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [13],
            group: null,
            note: { default: "王国荣｜运动系统慢性损伤", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学(Ⅱ)",
            weeks: [9],
            group: null,
            note: { default: "李炜｜上肢骨、关节损伤，手外伤及断肢（指）再植（一）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [7],
            group: null,
            note: { default: "蔡立成｜泌尿、男生殖系统感染", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [5],
            group: null,
            note: { default: "张津瑜｜消化道大出血的诊断与外科处理原则，急腹症的诊断与鉴别", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [3],
            group: null,
            note: { default: "孙旭｜门静脉高压症，胆道疾病(二)", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [6],
            group: null,
            note: { default: "王士良｜抑郁障碍、焦虑或恐惧性相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 5,
        courses: [
          {
            name: "精神病学",
            weeks: [6],
            group: null,
            note: { default: "王士良｜抑郁障碍、焦虑或恐惧性相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 6,
        courses: [
          {
            name: "外科学见习",
            weeks: [8],
            group: "7班C组",
            note: { default: "潘治平｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [6],
            group: "7班C组",
            note: { default: "曹国良｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [5],
            group: "6班B组",
            note: { default: "吴国栋｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [3],
            group: "6班B组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [17],
            group: "7班D组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "二期8号楼17楼的817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "费菊萍｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [12],
            group: "7班D组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [10],
            group: "7班D组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [9],
            group: "7班D组",
            note: { default: "彭礼清、吴国栋｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "7班C组",
            note: { default: "王国荣｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心AHA培训室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          }
        ]
      },
      {
        period: 7,
        courses: [
          {
            name: "外科学见习",
            weeks: [8],
            group: "7班C组",
            note: { default: "潘治平｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [6],
            group: "7班C组",
            note: { default: "曹国良｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [5],
            group: "6班B组",
            note: { default: "吴国栋｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [3],
            group: "6班B组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [17],
            group: "7班D组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "二期8号楼17楼的817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "费菊萍｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [12],
            group: "7班D组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [10],
            group: "7班D组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [9],
            group: "7班D组",
            note: { default: "彭礼清、吴国栋｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "7班C组",
            note: { default: "王国荣｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心AHA培训室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          }
        ]
      },
      {
        period: 8,
        courses: [
          {
            name: "外科学见习",
            weeks: [8],
            group: "7班C组",
            note: { default: "潘治平｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [6],
            group: "7班C组",
            note: { default: "曹国良｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [5],
            group: "6班B组",
            note: { default: "吴国栋｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [3],
            group: "6班B组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [17],
            group: "7班D组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "二期8号楼17楼的817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "费菊萍｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [12],
            group: "7班D组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [10],
            group: "7班D组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [9],
            group: "7班D组",
            note: { default: "彭礼清、吴国栋｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [14],
            group: "7班C组",
            note: { default: "王国荣｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心AHA培训室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          }
        ]
      },
      {
        period: 9,
        courses: [
          {
            name: "外科学见习",
            weeks: [14],
            group: "7班C组",
            note: { default: "王国荣｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "蔡立成｜泌尿系统疾病见习", weeks: {} },
            location: { default: "7号楼6楼706病区示教室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "胡永贺｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心AHA培训室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "王雅洁｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          }
        ]
      },
      {
        period: 10,
        courses: []
      },
      {
        period: 11,
        courses: []
      },
      {
        period: 12,
        courses: []
      },
      {
        period: 13,
        courses: []
      }
    ]
  },
  {
    day: "Wednesday",
    periods: [
      {
        period: 1,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [14],
            group: null,
            note: { default: "曹丹｜淋巴瘤、再障", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "曹丹｜白血病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [10],
            group: null,
            note: { default: "张燕｜血液系统总论、贫血概述、缺铁性贫血", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [9],
            group: null,
            note: { default: "陈浙丽｜物质使用及成瘾行为所致障碍、神经认知障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [3],
            group: null,
            note: { default: "赵徐东｜神经发育障碍、应激相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 2,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [14],
            group: null,
            note: { default: "曹丹｜淋巴瘤、再障", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "曹丹｜白血病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [10],
            group: null,
            note: { default: "张燕｜血液系统总论、贫血概述、缺铁性贫血", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [9],
            group: null,
            note: { default: "陈浙丽｜物质使用及成瘾行为所致障碍、神经认知障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [3],
            group: null,
            note: { default: "赵徐东｜神经发育障碍、应激相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 3,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [14],
            group: null,
            note: { default: "曹丹｜淋巴瘤、再障", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "曹丹｜白血病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [10],
            group: null,
            note: { default: "张燕｜血液系统总论、贫血概述、缺铁性贫血", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [9],
            group: null,
            note: { default: "陈浙丽｜物质使用及成瘾行为所致障碍、神经认知障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [3],
            group: null,
            note: { default: "赵徐东｜神经发育障碍、应激相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [13],
            group: null,
            note: { default: "郑华｜脊柱、脊髓损伤，骨盆、髋臼骨折", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [11],
            group: null,
            note: { default: "吴锋锋｜下肢骨、关节损伤（一）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 4,
        courses: [
          {
            name: "外科学A(Ⅱ)",
            weeks: [13],
            group: null,
            note: { default: "郑华｜脊柱、脊髓损伤，骨盆、髋臼骨折", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [11],
            group: null,
            note: { default: "吴锋锋｜下肢骨、关节损伤（一）", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 5,
        courses: []
      },
      {
        period: 6,
        courses: [
          {
            name: "形势与政策",
            weeks: [4],
            group: null,
            note: { default: "陈超怡", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [7],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜蛋白定量检测 / 免疫组化", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [9],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论+实操｜蛋白表达案例 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [11, 13],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "实操｜RNA抽提 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [6],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜腹穿与骨穿实训", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [8],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜导尿术、气管插管术", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [10],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜创伤急救实战演练", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [12],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜心电图判读知识竞赛", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          }
        ]
      },
      {
        period: 7,
        courses: [
          {
            name: "形势与政策",
            weeks: [4],
            group: null,
            note: { default: "陈超怡", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [5],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜临床研究设计方法 / 文章撰写", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [7],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜蛋白定量检测 / 免疫组化", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [9],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论+实操｜蛋白表达案例 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [11, 13],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "实操｜RNA抽提 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [6],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜腹穿与骨穿实训", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [8],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜导尿术、气管插管术", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [10],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜创伤急救实战演练", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [12],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜心电图判读知识竞赛", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          }
        ]
      },
      {
        period: 8,
        courses: [
          {
            name: "科创营",
            weeks: [5],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜临床研究设计方法 / 文章撰写", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [7],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜蛋白定量检测 / 免疫组化", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [9],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论+实操｜蛋白表达案例 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [11, 13],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "实操｜RNA抽提 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [6],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜腹穿与骨穿实训", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [8],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜导尿术、气管插管术", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [10],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜创伤急救实战演练", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [12],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜心电图判读知识竞赛", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          }
        ]
      },
      {
        period: 9,
        courses: [
          {
            name: "科创营",
            weeks: [5],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜临床研究设计方法 / 文章撰写", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [7],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论｜蛋白定量检测 / 免疫组化", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [9],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "理论+实操｜蛋白表达案例 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "科创营",
            weeks: [11, 13],
            group: null,
            electives: ["innovationCamp"],
            note: { default: "实操｜RNA抽提 / PCR实验", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [6],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜腹穿与骨穿实训", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [8],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜导尿术、气管插管术", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [10],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜创伤急救实战演练", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          },
          {
            name: "临床技能班",
            weeks: [12],
            group: null,
            electives: ["clinicalSkills"],
            note: { default: "实践｜心电图判读知识竞赛", weeks: {} },
            location: { default: "AHA技能培训中心", weeks: {} }
          }
        ]
      },
      {
        period: 10,
        courses: []
      },
      {
        period: 11,
        courses: []
      },
      {
        period: 12,
        courses: []
      },
      {
        period: 13,
        courses: []
      }
    ]
  },
  {
    day: "Thursday",
    periods: [
      {
        period: 1,
        courses: [
          {
            name: "眼科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [14],
            group: "6班A组",
            note: { default: "张燕｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [12],
            group: "6班A组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [9],
            group: "6班A组",
            note: { default: "柳依莹｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "6班A组",
            note: { default: "柳依莲｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [4],
            group: "6班A组",
            note: { default: "何卫美｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "6班B组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [15],
            group: "6班B组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [13],
            group: "6班B组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [8],
            group: "6班B组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [6],
            group: "6班B组",
            note: { default: "何卫美｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [5],
            group: null,
            note: { default: "那万秋｜分离性障碍、精神分裂症及其他原发性精神病性障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 2,
        courses: [
          {
            name: "眼科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [14],
            group: "6班A组",
            note: { default: "张燕｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [12],
            group: "6班A组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [9],
            group: "6班A组",
            note: { default: "柳依莹｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "6班A组",
            note: { default: "柳依莲｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [4],
            group: "6班A组",
            note: { default: "何卫美｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "6班B组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [15],
            group: "6班B组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [13],
            group: "6班B组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [8],
            group: "6班B组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [6],
            group: "6班B组",
            note: { default: "何卫美｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [5],
            group: null,
            note: { default: "那万秋｜分离性障碍、精神分裂症及其他原发性精神病性障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 3,
        courses: [
          {
            name: "眼科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [14],
            group: "6班A组",
            note: { default: "张燕｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [12],
            group: "6班A组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [10],
            group: "6班A组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [9],
            group: "6班A组",
            note: { default: "柳依莹｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "6班A组",
            note: { default: "柳依莲｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [4],
            group: "6班A组",
            note: { default: "何卫美｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [16],
            group: "6班B组",
            note: { default: "费菊萍｜血液科见习2", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [15],
            group: "6班B组",
            note: { default: "张燕｜血液科见习1", weeks: {} },
            location: { default: "8号楼17楼817病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [13],
            group: "6班B组",
            note: { default: "应霁远｜内分泌科见习3", weeks: {} },
            location: { default: "6号楼7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [11],
            group: "6班B组",
            note: { default: "柳依滢｜内分泌科见习2", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [8],
            group: "6班B组",
            note: { default: "柳依滢｜内分泌科见习1", weeks: {} },
            location: { default: "1期6号楼的7楼607病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [6],
            group: "6班B组",
            note: { default: "何卫美｜消化科见习3", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [5],
            group: null,
            note: { default: "那万秋｜分离性障碍、精神分裂症及其他原发性精神病性障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 4,
        courses: [
          {
            name: "眼科学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "何峰英｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "何峰英｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 5,
        courses: [
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 6,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [4],
            group: null,
            note: { default: "刘春燕｜肠结核和结核性腹膜炎", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [8],
            group: null,
            note: { default: "孙杝昊｜躯体痛苦及躯体体验障碍、进食与排泄障碍、睡眠-觉醒障碍、精神科急诊及危机干预", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [7],
            group: "6班B组",
            note: { default: "潘治平｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "6班B组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [6],
            group: "7班C组",
            note: { default: "何卫美｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [5],
            group: "7班C组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 7,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [4],
            group: null,
            note: { default: "刘春燕｜肠结核和结核性腹膜炎", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [8],
            group: null,
            note: { default: "孙杝昊｜躯体痛苦及躯体体验障碍、进食与排泄障碍、睡眠-觉醒障碍、精神科急诊及危机干预", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [7],
            group: "6班B组",
            note: { default: "潘治平｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "6班B组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [6],
            group: "7班C组",
            note: { default: "何卫美｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [5],
            group: "7班C组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 8,
        courses: [
          {
            name: "精神病学",
            weeks: [2],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [8],
            group: null,
            note: { default: "孙杝昊｜躯体痛苦及躯体体验障碍、进食与排泄障碍、睡眠-觉醒障碍、精神科急诊及危机干预", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [7],
            group: "6班B组",
            note: { default: "潘治平｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "6班B组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [6],
            group: "7班C组",
            note: { default: "何卫美｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [5],
            group: "7班C组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 9,
        courses: [
          {
            name: "外科学见习",
            weeks: [16],
            group: "7班D组",
            note: { default: "朱根锐｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [13],
            group: "7班C组",
            note: { default: "孙枞昊、那万秋｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月9日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病区", weeks: {} }
          }
        ]
      },
      {
        period: 10,
        courses: []
      },
      {
        period: 11,
        courses: [
          {
            name: "大学生就业指导A",
            weeks: [6, 9, 12],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "大学生就业指导A",
            weeks: [7, 8, 10, 11, 13],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          }
        ]
      },
      {
        period: 12,
        courses: [
          {
            name: "大学生就业指导A",
            weeks: [6, 9, 12],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "大学生就业指导A",
            weeks: [7, 8, 10, 11, 13],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          }
        ]
      },
      {
        period: 13,
        courses: [
          {
            name: "大学生就业指导A",
            weeks: [6, 9, 12],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          }
        ]
      }
    ]
  },
  {
    day: "Friday",
    periods: [
      {
        period: 1,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [15],
            group: null,
            note: { default: "董晓辉｜出血性疾病概述、紫癜性疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [13],
            group: null,
            note: { default: "钟晓敬｜原发性醛固酮增多症、库欣综合征", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "钟晓敬｜甲状腺功能亢进症", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [11],
            group: null,
            note: { default: "王钱荣｜日间手术麻醉与手术室外麻醉，加速术后康复，麻醉后监护治疗病房", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [9],
            group: null,
            note: { default: "刘洋｜椎管内麻醉", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [6],
            group: null,
            note: { default: "刘洋｜镇静的临床应用，体外循环和体外膜肺氧合，超声技术在临床麻醉中的应用", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [5],
            group: null,
            note: { default: "刘洋｜围手术期患者血液管理，围手术期体温监测与管理", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [4],
            group: null,
            note: { default: "刘鹤｜围手术期意识状态监测与评估，血流动力学调控", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [10],
            group: null,
            note: { default: "苏伟｜会诊-联络精神病学、治疗学", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [7],
            group: null,
            note: { default: "苏伟｜强迫症及相关障碍、双相及相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          }
        ]
      },
      {
        period: 2,
        courses: [
          {
            name: "内科学A(Ⅱ)",
            weeks: [15],
            group: null,
            note: { default: "董晓辉｜出血性疾病概述、紫癜性疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [13],
            group: null,
            note: { default: "钟晓敬｜原发性醛固酮增多症、库欣综合征", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "内科学A(Ⅱ)",
            weeks: [12],
            group: null,
            note: { default: "钟晓敬｜甲状腺功能亢进症", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [11],
            group: null,
            note: { default: "王钱荣｜日间手术麻醉与手术室外麻醉，加速术后康复，麻醉后监护治疗病房", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [9],
            group: null,
            note: { default: "刘洋｜椎管内麻醉", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [6],
            group: null,
            note: { default: "刘洋｜镇静的临床应用，体外循环和体外膜肺氧合，超声技术在临床麻醉中的应用", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [5],
            group: null,
            note: { default: "刘洋｜围手术期患者血液管理，围手术期体温监测与管理", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [4],
            group: null,
            note: { default: "刘鹤｜围手术期意识状态监测与评估，血流动力学调控", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [10],
            group: null,
            note: { default: "苏伟｜会诊-联络精神病学、治疗学", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [7],
            group: null,
            note: { default: "苏伟｜强迫症及相关障碍、双相及相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 3,
        courses: [
          {
            name: "大学生就业指导A",
            weeks: [5],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [10],
            group: null,
            note: { default: "苏伟｜会诊-联络精神病学、治疗学", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学",
            weeks: [7],
            group: null,
            note: { default: "苏伟｜强迫症及相关障碍、双相及相关障碍", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [8],
            group: null,
            note: { default: "李雄峰｜骨折概述", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [6],
            group: null,
            note: { default: "黄小惠｜泌尿、男生殖系统损伤，泌尿、男生殖系统先天性畸形", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [4],
            group: null,
            note: { default: "张健｜胰腺疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [13],
            group: null,
            note: { default: "王钱荣｜急性呼吸衰竭和急性呼吸窘迫综合征，多器官功能障碍综合征", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 4,
        courses: [
          {
            name: "大学生就业指导A",
            weeks: [5],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [1],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "未排地点", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [8],
            group: null,
            note: { default: "李雄峰｜骨折概述", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [6],
            group: null,
            note: { default: "黄小惠｜泌尿、男生殖系统损伤，泌尿、男生殖系统先天性畸形", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "外科学A(Ⅱ)",
            weeks: [4],
            group: null,
            note: { default: "张健｜胰腺疾病", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "麻醉学",
            weeks: [13],
            group: null,
            note: { default: "王钱荣｜急性呼吸衰竭和急性呼吸窘迫综合征，多器官功能障碍综合征", weeks: {} },
            location: { default: "1楼教室", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 5,
        courses: [
          {
            name: "大学生就业指导A",
            weeks: [5],
            group: null,
            note: { default: "", weeks: {} },
            location: { default: "网课", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜在11号楼北门的停车场8:20集体乘中巴车去第三人民医院，上下午均见习，中午不回，请带好充电宝、学习用品、水、纸巾等物品", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 6,
        courses: [
          {
            name: "外科学见习",
            weeks: [8],
            group: "7班D组",
            note: { default: "张健｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "7班D组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "7班D组",
            note: { default: "吴国栋｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [4],
            group: "7班D组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "王雍立｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "6班B组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼的512医患沟通室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "童飞（电话：18257286396）｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "6号楼4楼手术室示教室（后门进）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "童飞｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 7,
        courses: [
          {
            name: "外科学见习",
            weeks: [8],
            group: "7班D组",
            note: { default: "张健｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "7班D组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "7班D组",
            note: { default: "吴国栋｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [4],
            group: "7班D组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "王雍立｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "6班B组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼的512医患沟通室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "童飞（电话：18257286396）｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "6号楼4楼手术室示教室（后门进）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "童飞｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 8,
        courses: [
          {
            name: "外科学见习",
            weeks: [8],
            group: "7班D组",
            note: { default: "张健｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [5],
            group: "7班D组",
            note: { default: "孙旭｜肝胆疾病、胰腺疾病见习", weeks: {} },
            location: { default: "1期6号楼的8楼608病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [7],
            group: "7班D组",
            note: { default: "吴国栋｜消化科见习2", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "内科学见习",
            weeks: [4],
            group: "7班D组",
            note: { default: "彭礼清｜消化科见习1", weeks: {} },
            location: { default: "1期7号楼的9楼709病区示教室", weeks: {} }
          },
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "王雍立｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "6班B组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼的512医患沟通室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "童飞（电话：18257286396）｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "6号楼4楼手术室示教室（后门进）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "童飞｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 9,
        courses: [
          {
            name: "外科学见习",
            weeks: [15],
            group: "7班C组",
            note: { default: "王雍立｜骨科疾病见习", weeks: {} },
            location: { default: "6号楼10楼610B病区示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [13],
            group: "6班A组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼512示教室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [11],
            group: "6班A组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼的512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [12],
            group: "6班B组",
            note: { default: "马俊杰｜眼科检查", weeks: {} },
            location: { default: "5号楼12楼512病区医患沟通室", weeks: {} }
          },
          {
            name: "眼科学见习",
            weeks: [10],
            group: "6班B组",
            note: { default: "马俊杰｜视光学", weeks: {} },
            location: { default: "5号楼12楼的512医患沟通室", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [13],
            group: "7班D组",
            note: { default: "童飞（电话：18257286396）｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "6号楼4楼手术室示教室（后门进）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [11],
            group: "7班D组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [12],
            group: "7班C组",
            note: { default: "童飞｜中心静脉穿刺置管，局部麻醉与神经阻滞见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心试室3", weeks: {} }
          },
          {
            name: "麻醉学见习",
            weeks: [10],
            group: "7班C组",
            note: { default: "高斌｜气管插管喉罩，椎管内麻醉见习课", weeks: {} },
            location: { default: "11号楼2楼医学模拟中心的AHA培训室（西侧）", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "6班B组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          },
          {
            name: "精神病学见习",
            weeks: [14],
            group: "7班D组",
            note: { default: "孙枞昊（18705722592）、那万秋（13355725341）｜抑郁障碍、焦虑障碍、强迫障碍、痴呆、精神分裂症、双相障碍等相关疾病的症状学、精神检查等｜中午不回来，下午回来上车地点问驾驶员，驾驶员电话和中巴车车牌号码于12月17日会在群里告知", weeks: {} },
            location: { default: "湖州市第三人民医院精神科病房", weeks: {} }
          }
        ]
      },
      {
        period: 10,
        courses: []
      },
      {
        period: 11,
        courses: []
      },
      {
        period: 12,
        courses: []
      },
      {
        period: 13,
        courses: []
      }
    ]
  }
];

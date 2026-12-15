window.DATA_INTUITION = {
 "motto": "让数学能够被看见，给直觉以理性，给符号以灵魂。",
 "cards": [
  {
   "id": "int-01",
   "kicker": "积分 01 · 直角三角形模型",
   "title": "直角三角形模型：把根式变成边",
   "blocks": {
    "orig": {
     "tex": "\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx",
     "note": "看到 $\\sqrt{1+x^2}$，先别背三角换元，把它放进一个直角三角形。",
     "label": "原题 · 先看结构"
    },
    "eye": {
     "shape": "高 1，底 x，斜边 $u=\\sqrt{1+x^2}$。由勾股关系 $u^2-x^2=1$ 两边微分：",
     "tex": "u\\,du=x\\,dx",
     "says": "于是原式里的 $x$、$\\dfrac{1}{u}$、$dx$ 恰好聚成一个完整的微分 $du$。"
    },
    "essence": {
     "p": "不定积分的第一步不是套公式，而是找关键表达式的微分关系。把 $\\sqrt{1+x^2}$ 记成斜边 $u$，$u\\,du=x\\,dx$ 一生出来，积分就变成 $\\int du$。",
     "cmp": [
      {
       "tex": "\\int \\frac{x^2}{\\sqrt{1+x^2}}\\,dx",
       "txt": "可分部积分 + 方程求解"
      },
      {
       "tex": "\\int \\frac{x^3}{\\sqrt{1+x^2}}\\,dx",
       "txt": "拆成 $x^2\\cdot\\frac{x}{u}dx=(u^2-1)du$，反而一步化成多项式"
      }
     ]
    },
    "solve": {
     "tex": "\\begin{aligned}\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx&=\\int \\frac{x}{u}\\,dx\\\\[2pt]&=\\int du=u+C=\\sqrt{1+x^2}+C\\end{aligned}",
     "ext": [
      {
       "tex": "\\int \\frac{1}{\\sqrt{1+x^2}}\\,dx=\\ln\\left(x+\\sqrt{1+x^2}\\right)+C",
       "txt": "用 $\\dfrac{d(u+x)}{u+x}$ 构造，不靠死背同乘"
      },
      {
       "tex": "\\int \\frac{x^2}{\\sqrt{1+x^2}}\\,dx=\\frac12\\left[x\\sqrt{1+x^2}-\\ln\\left(x+\\sqrt{1+x^2}\\right)\\right]+C",
       "txt": "偶次幂走分部 + 方程"
      },
      {
       "tex": "\\int \\frac{x^3}{\\sqrt{1+x^2}}\\,dx=\\frac{(x^2-2)\\sqrt{1+x^2}}{3}+C",
       "txt": "奇数幂留一个 $x$ 配 $du$，一步到底"
      }
     ]
    },
    "edge": {
     "items": [
      "几何示意取 $x>0$，代数结论对 $x\\in\\mathbb{R}$ 成立。",
      "$u=\\sqrt{1+x^2}>|x|$，所以 $u+x>0$，对数里不需要绝对值。",
      "别见根式就机械三角换元：先看根号外有没有现成的微分因子。"
     ]
    },
    "trans": {
     "items": [
      "同结构：$\\int \\dfrac{x}{\\sqrt{a^2+x^2}}\\,dx=\\sqrt{a^2+x^2}+C$。",
      "奇次幂留一个 $x$ 配 $du$；偶次幂用 $u^2-1$ 替换或分部降阶。",
      "遇到 $\\sqrt{1-x^2}$，先想单位圆，而不是同一条勾股模型。"
     ]
    }
   },
   "fig": "<svg class=\"src-fig\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"直角三角形：高 1，底 x，斜边 u\"><polygon points=\"40,150 268,150 40,52\" fill=\"#EDF1E6\" stroke=\"none\"/><line x1=\"40\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#2E6B4F\" stroke-width=\"2\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"52\" stroke=\"#33453B\" stroke-width=\"2\"/><line x1=\"40\" y1=\"52\" x2=\"268\" y2=\"150\" stroke=\"#2F6B8F\" stroke-width=\"2\"/><rect x=\"41\" y=\"141\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#9AA48E\" stroke-width=\"1\"/><circle cx=\"40\" cy=\"52\" r=\"3\" fill=\"#2F6B8F\"/><circle cx=\"268\" cy=\"150\" r=\"3\" fill=\"#2E6B4F\"/><text x=\"26\" y=\"108\" font-size=\"12\" fill=\"#33453B\">1</text><text x=\"150\" y=\"168\" font-size=\"12\" fill=\"#2E6B4F\">x</text><text x=\"146\" y=\"82\" font-size=\"12\" fill=\"#2F6B8F\">u = √(1+x²)</text><text x=\"40\" y=\"190\" font-size=\"10.5\" fill=\"#7C8571\">u² − x² = 1　→　u du = x dx</text></svg>",
   "meta": "ISSUE 10 · 积分专题阶段特刊",
   "sub": "不止学会解题，更要学会看题。",
   "no": "01 / 12",
   "foot": "几何示意取 x > 0 · 代数结论适用全体实数",
   "mid": "h09m1"
  },
  {
   "id": "int-05",
   "kicker": "积分 05 · 识别",
   "meta": "ISSUE 10 · 积分专题阶段特刊",
   "title": "分母藏在哪条边上？",
   "sub": "同分母根式四部曲 · 1/4 · 识别",
   "no": "02 / 12",
   "foot": "几何示意取 x > 0（一般边长 |x|）· 这条公共关系统贯穿 05–08",
   "fig": "<svg class=\"src-fig\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"直角三角形：高 1，底 x，斜边 u\"><polygon points=\"40,150 268,150 40,52\" fill=\"#EDF1E6\" stroke=\"none\"/><line x1=\"40\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#2E6B4F\" stroke-width=\"2\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"52\" stroke=\"#33453B\" stroke-width=\"2\"/><line x1=\"40\" y1=\"52\" x2=\"268\" y2=\"150\" stroke=\"#2F6B8F\" stroke-width=\"2\"/><rect x=\"41\" y=\"141\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#9AA48E\" stroke-width=\"1\"/><circle cx=\"40\" cy=\"52\" r=\"3\" fill=\"#2F6B8F\"/><circle cx=\"268\" cy=\"150\" r=\"3\" fill=\"#2E6B4F\"/><text x=\"26\" y=\"108\" font-size=\"12\" fill=\"#33453B\">1</text><text x=\"150\" y=\"168\" font-size=\"12\" fill=\"#2E6B4F\">x</text><text x=\"146\" y=\"82\" font-size=\"12\" fill=\"#2F6B8F\">u = √(1+x²)</text><text x=\"40\" y=\"190\" font-size=\"10.5\" fill=\"#7C8571\">u² − x² = 1　→　u du = x dx</text></svg>",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx",
     "note": "看到根式 $\\sqrt{1+x^2}$，先别急着背三角换元——把它放进直角三角形里，主动求一次微分看看会发生什么。"
    },
    "eye": {
     "shape": "设斜边 $u=\\sqrt{1+x^2}$，由勾股关系 $u^2-x^2=1$ 两边求微分并约去 2 得 $u\\,du=x\\,dx$；再因 $u\\ge 1>0$ 两边除以 $u$，得 $du=\\dfrac{x}{u}\\,dx$。",
     "tex": "u\\,du=x\\,dx \\;\\Longrightarrow\\; du=\\frac{x}{u}\\,dx",
     "says": "于是原式中的 $x$、$\\dfrac{1}{u}$、$dx$ 聚拢成完整微分 $du$——三个部件合而为一。"
    },
    "essence": {
     "p": "识别靠的是「分母与分子对看」：根号在分母，就等于斜边在分母，而斜边的微分恰好把分子那个 $x$ 与 $dx$ 收走。",
     "cmp": [
      {
       "tex": "u^2-x^2=1 \\;\\Rightarrow\\; u\\,du=x\\,dx",
       "txt": "几何建模 · 勾股关系推微分（x > 0）"
      },
      {
       "tex": "\\frac{x}{u}\\,dx=du",
       "txt": "微分聚拢 · 三个部件合为一个 d□"
      }
     ]
    },
    "solve": {
     "tex": "\\begin{aligned}\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx&=\\int \\frac{x}{u}\\,dx=\\int du\\\\[2pt]&=u+C=\\sqrt{1+x^2}+C\\quad(x\\in\\mathbb{R})\\end{aligned}",
     "ext": [
      {
       "tex": "\\int d\\Box=\\Box+C",
       "txt": "骨架：认出整体微分，原函数立刻可见"
      },
      {
       "tex": "u\\,du=x\\,dx",
       "txt": "四部曲的公共钥匙：后面 06 构造、07 联系、08 转化都用它"
      }
     ]
    },
    "edge": {
     "items": [
      "几何示意取 $x>0$，一般边长取 $|x|$；代数结论对全体实数成立。",
      "$u=\\sqrt{1+x^2}\\ge 1>0$，除以 $u$ 不会改变符号，这一步才敢直接除。",
      "别见根式就机械三角换元：先看根号外有没有现成的微分因子。"
     ]
    },
    "trans": {
     "items": [
      "同一道题换个视角就是下一页：少了 $x$（分子没 $x$）时，$dx/u$ 配不上 $du$，需要构造 $u+x$。",
      "同结构：$\\int \\dfrac{x}{\\sqrt{a^2+x^2}}\\,dx=\\sqrt{a^2+x^2}+C$。",
      "看到 $\\sqrt{1-x^2}$ 换单位圆模型，不要硬套这条勾股链。"
     ]
    }
   },
   "mid": "h09m1"
  },
  {
   "mid": "h09m1",
   "kicker": "积分 06 · 构造",
   "meta": "ISSUE 10 · 积分专题阶段特刊",
   "id": "int-06",
   "title": "少了 x，为什么想到相加？",
   "sub": "同分母根式四部曲 · 2/4 · 构造",
   "no": "03 / 12",
   "foot": "整条链只用 d(u+x) = (u+x)·dx/u 与 ∫d□/□ = ln|□| · x∈ℝ",
   "fig": "<svg class=\"src-fig\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"直角三角形：高 1，底 x，斜边 u\"><polygon points=\"40,150 268,150 40,52\" fill=\"#EDF1E6\" stroke=\"none\"/><line x1=\"40\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#2E6B4F\" stroke-width=\"2\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"52\" stroke=\"#33453B\" stroke-width=\"2\"/><line x1=\"40\" y1=\"52\" x2=\"268\" y2=\"150\" stroke=\"#2F6B8F\" stroke-width=\"2\"/><rect x=\"41\" y=\"141\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#9AA48E\" stroke-width=\"1\"/><circle cx=\"40\" cy=\"52\" r=\"3\" fill=\"#2F6B8F\"/><circle cx=\"268\" cy=\"150\" r=\"3\" fill=\"#2E6B4F\"/><text x=\"26\" y=\"108\" font-size=\"12\" fill=\"#33453B\">1</text><text x=\"150\" y=\"168\" font-size=\"12\" fill=\"#2E6B4F\">x</text><text x=\"146\" y=\"82\" font-size=\"12\" fill=\"#2F6B8F\">u = √(1+x²)</text><text x=\"40\" y=\"190\" font-size=\"10.5\" fill=\"#7C8571\">u² − x² = 1　→　u du = x dx</text></svg>",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\int \\frac{dx}{\\sqrt{1+x^{2}}}",
     "note": "分子里没有 $x$，凑不出 $du$——这一页补的就是缺的那一块。"
    },
    "eye": {
     "shape": "单独看 $u=\\sqrt{1+x^{2}}$ 凑不出完整微分：$du=\\frac{x}{u}dx$ 还缺分子 $x$。但 $(u+x)'=\\frac{x}{u}+1=\\frac{u+x}{u}$，于是 $\\frac{dx}{u}=\\frac{d(u+x)}{u+x}$——缺的那项 $x$，被补成 $u+x$。",
     "tex": "\\frac{dx}{u}=\\frac{d(u+x)}{u+x}",
     "says": "构造不是凭空造，是给分子补上它缺的那一项。"
    },
    "essence": {
     "p": "当被积式只剩 $\\frac{dx}{u}$，说明缺的是分子那一项；把 $u$ 与 $x$ 相加，导数恰好凑成一个整体 $\\frac{u+x}{u}$，再除以它自己就得到 $d\\ln$。",
     "cmp": [
      {
       "tex": "(u+x)'=1+\\frac{x}{u}=\\frac{u+x}{u}",
       "txt": "相加 · 导数里出现整体"
      },
      {
       "tex": "\\int\\frac{d\\Box}{\\Box}=\\ln|\\Box|+C",
       "txt": "对数函数 · 出现即可积"
      }
     ]
    },
    "solve": {
     "tex": "\\begin{aligned}\\int\\frac{dx}{\\sqrt{1+x^{2}}}&=\\int\\frac{dx}{u}=\\int\\frac{d(u+x)}{u+x}\\\\[2pt]&=\\ln(u+x)+C=\\ln\\left(x+\\sqrt{1+x^{2}}\\right)+C\\end{aligned}",
     "ext": [
      {
       "tex": "\\frac{d(u+x)}{u+x}=d\\ln(u+x)",
       "txt": "这一步是构造的成品：被积式成了 $d\\ln$"
      },
      {
       "tex": "u+x>0",
       "txt": "恒成立，因为 $u>|x|$，所以对数号内不必加绝对值"
      }
     ]
    },
    "edge": {
     "items": [
      "用 $u+x$ 时 $u+x>0$ 恒正，不必加绝对值；换成 $u-x$ 就必须写成 $|u-x|$。",
      "别把 $(u+x)'$ 算成 $1+\\frac1{x}$——$u$ 的导数是 $\\frac{x}{u}$，不是 $1$。",
      "$x$ 为任意实数都成立，不只 $x>0$。"
     ]
    },
    "trans": {
     "items": [
      "同结构：$\\int\\frac{dx}{\\sqrt{x^{2}+a^{2}}}=\\ln\\left(x+\\sqrt{x^{2}+a^{2}}\\right)+C$。",
      "$\\int\\frac{dx}{\\sqrt{x^{2}-a^{2}}}=\\ln\\left|x+\\sqrt{x^{2}-a^{2}}\\right|+C$，这里必须带绝对值。",
      "下一页 07：次数升高，反而让原积分再次出现。"
     ]
    }
   }
  },
  {
   "mid": "h09m1",
   "kicker": "积分 07 · 联系",
   "meta": "ISSUE 10 · 积分专题阶段特刊",
   "id": "int-07",
   "title": "原积分再次出现",
   "sub": "同分母根式四部曲 · 3/4 · 联系",
   "no": "04 / 12",
   "foot": "全程只用 x² = u² − 1 与一次分部 · 常数 C 合并成一个",
   "fig": "<svg class=\"src-fig\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"直角三角形：高 1，底 x，斜边 u\"><polygon points=\"40,150 268,150 40,52\" fill=\"#EDF1E6\" stroke=\"none\"/><line x1=\"40\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#2E6B4F\" stroke-width=\"2\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"52\" stroke=\"#33453B\" stroke-width=\"2\"/><line x1=\"40\" y1=\"52\" x2=\"268\" y2=\"150\" stroke=\"#2F6B8F\" stroke-width=\"2\"/><rect x=\"41\" y=\"141\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#9AA48E\" stroke-width=\"1\"/><circle cx=\"40\" cy=\"52\" r=\"3\" fill=\"#2F6B8F\"/><circle cx=\"268\" cy=\"150\" r=\"3\" fill=\"#2E6B4F\"/><text x=\"26\" y=\"108\" font-size=\"12\" fill=\"#33453B\">1</text><text x=\"150\" y=\"168\" font-size=\"12\" fill=\"#2E6B4F\">x</text><text x=\"146\" y=\"82\" font-size=\"12\" fill=\"#2F6B8F\">u = √(1+x²)</text><text x=\"40\" y=\"190\" font-size=\"10.5\" fill=\"#7C8571\">u² − x² = 1　→　u du = x dx</text></svg>",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "I=\\int \\frac{x^{2}}{\\sqrt{1+x^{2}}}\\,dx",
     "note": "分子是二次，凑 $du$ 也凑不齐。先想一件事：$x^{2}$ 能不能用 $u^{2}-1$ 换掉？"
    },
    "eye": {
     "shape": "$x^{2}=u^{2}-1$ 把 $I$ 拆成 $J-I_{0}$，其中 $J=\\int\\sqrt{1+x^{2}}dx$、$I_{0}=\\int\\frac{dx}{\\sqrt{1+x^{2}}}$。对 $J$ 做一次分部：$J=xu-I$——原积分回来了。",
     "tex": "I=J-I_{0},\\quad J=xu-I\\ \\Longrightarrow\\ 2I=xu-I_{0}",
     "says": "分部积分的价值不在一次算完，而在把算不出的积分换成自己的熟人。"
    },
    "essence": {
     "p": "分部之后原积分再次出现，就把它移到等号左边——这是二次根式类积分的通用出口；移项之后右边剩下的 $I_0$ 正是 06 页刚算过的对数。",
     "cmp": [
      {
       "tex": "I=\\int\\frac{x^{2}}{u}dx=J-I_{0}",
       "txt": "拆 · $x^{2}=u^{2}-1$，根式变多项式"
      },
      {
       "tex": "J=\\int u\\,dx=xu-I",
       "txt": "分部 · 熟人回来，移项即解"
      }
     ]
    },
    "solve": {
     "tex": "\\begin{aligned}2I&=xu-I_{0}=x\\sqrt{1+x^{2}}-\\ln\\left(x+\\sqrt{1+x^{2}}\\right)\\\\[2pt]I&=\\frac12\\left[x\\sqrt{1+x^{2}}-\\ln\\left(x+\\sqrt{1+x^{2}}\\right)\\right]+C\\end{aligned}",
     "ext": [
      {
       "tex": "2I=xu-I_{0}",
       "txt": "「自己再次出现」型：出现 $I$ 就移项，系数 2 是移项后自然出现的"
      },
      {
       "tex": "\\int\\ln x\\,dx=x\\ln x-x+C",
       "txt": "同类技巧：把 $1$ 当 $dv$ 分部，也是把陌生变成熟悉"
      }
     ]
    },
    "edge": {
     "items": [
      "分部的 $dv$ 要选能降幂的那一个（这里 $dv=\\frac{x\\,dx}{u}=du$），选错会越算越复杂。",
      "移项后别把 $2I$ 直接当成 $I$；常数 $C$ 只需写一次。",
      "$J=\\int\\sqrt{1+x^{2}}dx$ 是另一个积分，不要和 $I$ 混成同一个。"
     ]
    },
    "trans": {
     "items": [
      "$\\int\\sec^{3}x\\,dx=\\frac12(\\sec x\\tan x+\\ln|\\sec x+\\tan x|)+C$，同样是移项型。",
      "下一页 08：次数升到三次，反而没有根式了。",
      "递推公式 $I_{n}=\\int x^{n}/u\\,dx$ 的 $nI_{n}$ 结构，就是这个移项思想的批量版。"
     ]
    }
   }
  },
  {
   "mid": "h09m1",
   "kicker": "积分 08 · 转化",
   "meta": "ISSUE 10 · 积分专题阶段特刊",
   "id": "int-08",
   "title": "次数更高，反而更简单",
   "sub": "同分母根式四部曲 · 4/4 · 转化",
   "no": "05 / 12",
   "foot": "奇次幂才拆得动 · 回代后记得把 u 换回 √(1+x²)",
   "fig": "<svg class=\"src-fig\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"直角三角形：高 1，底 x，斜边 u\"><polygon points=\"40,150 268,150 40,52\" fill=\"#EDF1E6\" stroke=\"none\"/><line x1=\"40\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#2E6B4F\" stroke-width=\"2\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"52\" stroke=\"#33453B\" stroke-width=\"2\"/><line x1=\"40\" y1=\"52\" x2=\"268\" y2=\"150\" stroke=\"#2F6B8F\" stroke-width=\"2\"/><rect x=\"41\" y=\"141\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#9AA48E\" stroke-width=\"1\"/><circle cx=\"40\" cy=\"52\" r=\"3\" fill=\"#2F6B8F\"/><circle cx=\"268\" cy=\"150\" r=\"3\" fill=\"#2E6B4F\"/><text x=\"26\" y=\"108\" font-size=\"12\" fill=\"#33453B\">1</text><text x=\"150\" y=\"168\" font-size=\"12\" fill=\"#2E6B4F\">x</text><text x=\"146\" y=\"82\" font-size=\"12\" fill=\"#2F6B8F\">u = √(1+x²)</text><text x=\"40\" y=\"190\" font-size=\"10.5\" fill=\"#7C8571\">u² − x² = 1　→　u du = x dx</text></svg>",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\int \\frac{x^{3}}{\\sqrt{1+x^{2}}}\\,dx",
     "note": "三次比二次更高，看起来更难——但多出来的那个 $x$ 正好能和 $dx$ 配成 $u\\,du$。"
    },
    "eye": {
     "shape": "$x^{3}dx=x^{2}\\cdot(x\\,dx)=(u^{2}-1)u\\,du$，再除以分母的 $u$，根式整体退场，只剩 $\\int(u^{2}-1)du$。",
     "tex": "\\frac{x^{3}dx}{u}=(u^{2}-1)\\,du",
     "says": "次数一高，反而凑得上 $du$——四部曲的收尾：能凑就一路凑到底。"
    },
    "essence": {
     "p": "高次的关键是拆出一个 $x$ 与 $dx$ 组成 $u\\,du$，剩下的 $x^{2}$ 用 $u^{2}-1$ 翻译成 $u$ 的多项式，根式随之消失。",
     "cmp": [
      {
       "tex": "x^{2}=u^{2}-1",
       "txt": "换元 · 二次项由勾股关系翻译"
      },
      {
       "tex": "\\int(u^{2}-1)du=\\frac{u^{3}}{3}-u",
       "txt": "多项式积分 · 根式退场"
      }
     ]
    },
    "solve": {
     "tex": "\\begin{aligned}\\int\\frac{x^{3}}{u}dx&=\\int(u^{2}-1)du=\\frac{u^{3}}{3}-u+C\\\\[2pt]&=\\frac{(x^{2}-2)\\sqrt{1+x^{2}}}{3}+C\\end{aligned}",
     "ext": [
      {
       "tex": "\\int\\frac{x^{5}}{u}dx=\\frac{u^{5}}{5}-\\frac{2u^{3}}{3}+u+C",
       "txt": "同一手法升一次幂：拆出 $x$，其余换成 $(u^{2}-1)^{2}$"
      },
      {
       "tex": "nI_{n}=x^{n-1}u-(n-1)I_{n-2}",
       "txt": "规律归纳页的递推式，$n=3$ 时正好落在本题"
      }
     ]
    },
    "edge": {
     "items": [
      "只有奇次幂能这样拆：偶数次没有多余的 $x$ 去配 $x\\,dx$。",
      "回代时 $\\frac{u^{3}}{3}-u$ 里的 $u$ 是 $\\sqrt{1+x^{2}}$，化简得 $(x^{2}-2)\\sqrt{1+x^{2}}/3$，别写成 $x^{2}-1$。",
      "常数 $C$ 在回代后仍只写一个。"
     ]
    },
    "trans": {
     "items": [
      "$\\int\\frac{x^{3}}{\\sqrt{a^{2}+x^{2}}}dx$ 完全同构，只换 $a$。",
      "$\\int x^{3}\\sqrt{1+x^{2}}dx$ 反过来乘根式，思路仍是 $x\\,dx=u\\,du$。",
      "四部曲到此闭环：识别 → 构造 → 联系 → 转化。"
     ]
    }
   }
  },
  {
   "id": "h01m1-card",
   "mid": "h01m1",
   "kicker": "高数 01 · 函数极限",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "未定式极限：先判阶，再选工具",
   "sub": "第 1 讲 · 母题 1 · 识别与统一",
   "no": "01 / 36",
   "foot": "等价替换的合法性只取决于「整体乘除」 · 分母阶数决定展开阶数",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\lim_{x\\to 0}\\frac{e^{x}-1-x}{x^{2}}",
     "note": "一眼看是 $\\frac{0}{0}$，但分子是两项之差——等价替换只在乘除里安全，加减要不要上泰勒？"
    },
    "eye": {
     "shape": "先判型：$\\frac00$。再看结构：$e^{x}-1$ 与 $-x$ 是加减关系，一阶项互相抵消，只剩二阶。分母是 $x^{2}$，正好对齐：$e^{x}-1-x=\\frac{x^{2}}{2}+o(x^{2})$。",
     "tex": "e^{x}-1-x\\sim\\frac{x^{2}}{2}",
     "says": "答案 $\\frac12$ 不是约出来的，是展开对阶对出来的。"
    },
    "essence": {
     "p": "等价无穷小只是一阶情报，泰勒才是任意阶情报。分母几阶，分子就展到几阶——这是所有未定式的第一步。",
     "cmp": [
      {
       "tex": "\\sin x\\sim x,\\ e^{x}-1\\sim x",
       "txt": "乘除场景 · 一阶替换就够"
      },
      {
       "tex": "e^{x}=1+x+\\frac{x^{2}}{2}+o(x^{2})",
       "txt": "加减场景 · 必须展到与分母同阶"
      }
     ]
    },
    "solve": {
     "tex": "\\lim_{x\\to0}\\frac{e^{x}-1-x}{x^{2}}=\\lim_{x\\to0}\\frac{\\frac{x^{2}}{2}+o(x^{2})}{x^{2}}=\\frac12",
     "ext": [
      {
       "tex": "\\frac{1-\\cos x}{x^{2}}\\to\\frac12",
       "txt": "同类：二阶项才是主角"
      },
      {
       "tex": "\\frac{x-\\sin x}{x^{3}}\\to\\frac16",
       "txt": "同类：一阶项相减消失，必须上三阶"
      }
     ]
    },
    "edge": {
     "items": [
      "加减中替换会丢阶：$\\sin x-x$ 不能换成 $0$。",
      "洛必达能救急，但连用三次以上通常说明该换泰勒。",
      "$1^{\\infty}$ 型先取对数再判阶。"
     ]
    },
    "trans": {
     "items": [
      "$\\lim_{n\\to\\infty}n\\sin\\frac1n$ 是同一套判阶。",
      "多元极限 $\\frac{\\sin(xy)}{xy}$ 同理。",
      "第 6 讲用泰勒证不等式，也是「展到够用的阶」。"
     ]
    }
   }
  },
  {
   "id": "h01m2-card",
   "mid": "h01m2",
   "kicker": "高数 01 · 函数极限",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "已知极限，反求参数",
   "sub": "第 1 讲 · 母题 2 · 定阶比系数",
   "no": "02 / 36",
   "foot": "有限非零极限 ⇔ 分子分母同阶 · 这是比系数的前提",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\lim_{x\\to0}\\frac{\\sqrt{1+ax^{2}}-1}{x^{2}}=1,\\ \\text{求}\\ a",
     "note": "极限给了具体值，说明分子分母阶数必须一样——否则相除会得 0 或 ∞。"
    },
    "eye": {
     "shape": "分母二阶，分子必须取到二阶：$\\sqrt{1+t}-1\\sim\\frac t2$，令 $t=ax^{2}$ 得 $\\frac{a x^{2}}{2x^{2}}=\\frac a2$，于是 $\\frac a2=1$。",
     "tex": "\\sqrt{1+t}-1\\sim\\frac{t}{2}",
     "says": "反求参数就是「把两边阶数对齐，再比系数」。"
    },
    "essence": {
     "p": "参数题的通用手法：先验证是 $\\frac00$ 型（否则参数被逼到唯一值），再把分子展到与分母同阶，比较首项系数。形式上是定阶，本质上是「同阶才除得动」。",
     "cmp": [
      {
       "tex": "\\sqrt{1+t}-1\\sim\\frac{t}{2}",
       "txt": "同阶 · 分母 $x^{2}$ 就取二阶项"
      },
      {
       "tex": "\\lim\\frac{\\sqrt{1+ax^{2}}-1}{x^{2}}=\\frac a2",
       "txt": "比系数 · 令其等于给定值"
      }
     ]
    },
    "solve": {
     "tex": "\\frac a2=1\\ \\Longrightarrow\\ a=2",
     "ext": [
      {
       "tex": "\\lim=0",
       "txt": "若极限为 0，说明分子阶数偏高，参数受另一侧约束"
      },
      {
       "tex": "\\lim=\\infty",
       "txt": "若极限为 ∞，说明阶数不够，还得往上展"
      }
     ]
    },
    "edge": {
     "items": [
      "极限非零有限才可这样比系数。",
      "$a$ 出现在指数上（如 $e^{ax}$）要先展到一阶，再看分母阶数。",
      "分子有两项时，需整体展到同阶再比。"
     ]
    },
    "trans": {
     "items": [
      "无穷小阶的比较题，同一套动作。",
      "渐近线 $y=ax+b$ 求 $a,b$ 也是比系数。",
      "第 3 讲「已知 $f'(x_0)$ 求参数」同理。"
     ]
    }
   }
  },
  {
   "id": "h01m3-card",
   "mid": "h01m3",
   "kicker": "高数 01 · 函数极限",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "分段点：值、极限、差商",
   "sub": "第 1 讲 · 母题 3 · 连续与可导",
   "no": "03 / 36",
   "foot": "分界点上，公式失效，定义是唯一出口",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f(x)=\\begin{cases}\\dfrac{\\sin x}{x},&x\\ne0\\\\ a,&x=0\\end{cases}",
     "note": "求 $a$ 使 $f$ 连续，再问 $f'(0)$ 是否存在。"
    },
    "eye": {
     "shape": "连续只需 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$，故 $a=1$。可导必须回定义：$f'(0)=\\lim_{x\\to0}\\frac{f(x)-f(0)}{x}$，即 $\\frac{\\sin x-x}{x^{2}}\\to0$。",
     "tex": "f'(0)=\\lim_{x\\to0}\\frac{\\frac{\\sin x}{x}-1}{x}=\\lim_{x\\to0}\\frac{\\sin x-x}{x^{2}}=0",
     "says": "连续是「值对得上」，可导是「差商有极限」，两件事分别验。"
    },
    "essence": {
     "p": "分段点三问：值、极限、差商。前两个用极限公式，第三个必须回到定义——因为那里没有求导公式可用。",
     "cmp": [
      {
       "tex": "\\lim_{x\\to0^-}=\\lim_{x\\to0^+}=f(x_0)",
       "txt": "连续 · 左右极限相等且等于函数值"
      },
      {
       "tex": "f'(x_0)=\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}{h}",
       "txt": "可导 · 定义法，$h$ 取双侧"
      }
     ]
    },
    "solve": {
     "tex": "a=1,\\qquad f'(0)=0",
     "ext": [
      {
       "tex": "|x|:\\ \\text{差商}\\to\\pm1",
       "txt": "反例：连续但不可导"
      },
      {
       "tex": "\\frac{\\sin x}{x}\\ \\text{在}\\ 0\\ \\text{可导，}f'(0)=0",
       "txt": "可导，但导数不等于函数极限 $1$"
      }
     ]
    },
    "edge": {
     "items": [
      "两侧表达式不同必须先算左右极限，不能只算一侧。",
      "可导必连续，连续不必可导。",
      "含绝对值的点先找尖点。"
     ]
    },
    "trans": {
     "items": [
      "变限积分在分界点的可导性。",
      "多元函数在分界线上的偏导。",
      "第 3 讲母题 2 的反例库。"
     ]
    }
   }
  },
  {
   "id": "h02m1-card",
   "mid": "h02m1",
   "kicker": "高数 02 · 数列极限",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "递推数列：先猜，再证",
   "sub": "第 2 讲 · 母题 1 · 单调有界与夹逼",
   "no": "04 / 36",
   "foot": "有界 + 单调 → 收敛；收敛之后再代方程",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "a_1=\\sqrt2,\\quad a_{n+1}=\\sqrt{2+a_n}",
     "note": "证 $\\{a_n\\}$ 收敛，并求极限。"
    },
    "eye": {
     "shape": "先猜：极限若存在必满足 $A=\\sqrt{2+A}$，解得 $A=2$。再证：归纳得 $a_n<2$（有界），且 $a_{n+1}>a_n$（单调），由单调有界定理得收敛，最后把极限代回递推式。",
     "tex": "A=\\sqrt{2+A}\\ \\Longrightarrow\\ A=2",
     "says": "递推数列的极限不是算出来的，是猜+证出来的。"
    },
    "essence": {
     "p": "递推题的两把钥匙：先求不动点当猜测，再用归纳证「有界且单调」。有界+单调才保证极限存在；存在之后才能把 $n\\to\\infty$ 代进去。",
     "cmp": [
      {
       "tex": "a_n<2,\\ a_{n+1}>a_n",
       "txt": "归纳 · 有界 + 单调，缺一不可"
      },
      {
       "tex": "A=f(A)",
       "txt": "不动点 · 极限代回递推式"
      }
     ]
    },
    "solve": {
     "tex": "\\lim_{n\\to\\infty}a_n=2",
     "ext": [
      {
       "tex": "0<a_n<\\frac1n\\to0",
       "txt": "夹逼场景 · 两侧都易算时才用"
      },
      {
       "tex": "a_{n+1}-a_n\\ \\text{定号}",
       "txt": "单调性也可由差式直接判，不必求导"
      }
     ]
    },
    "edge": {
     "items": [
      "只证有界不证单调，得不出收敛（如 $(-1)^n$）。",
      "单调有界只保证存在，不保证好算，极限仍要代回方程。",
      "递推式含 $n$ 时不能直接取不动点。"
     ]
    },
    "trans": {
     "items": [
      "级数部分和单调有界即收敛。",
      "$x_{n+1}=f(x_n)$ 迭代法的收敛性。",
      "夹逼用于 $n$ 项和的整体估计。"
     ]
    }
   }
  },
  {
   "id": "h02m2-card",
   "mid": "h02m2",
   "kicker": "高数 02 · 数列极限",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "1/n 与 k/n：翻译成积分",
   "sub": "第 2 讲 · 母题 2 · 数列与函数极限桥接",
   "no": "05 / 36",
   "foot": "离散和 → 积分，靠的是「步长 = 1/n，取点 = k/n」",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^{n}\\sin\\frac{k\\pi}{n}",
     "note": "求和没有闭式，但每项都是「$\\frac kn$ 的函数 × $\\frac1n$」。"
    },
    "eye": {
     "shape": "把 $\\frac kn$ 看成 $x$，步长 $\\frac1n$ 看成 $dx$，这就是区间 $[0,1]$ 上的积分和，被积函数 $f(x)=\\sin\\pi x$。",
     "tex": "\\lim_{n}\\frac1n\\sum_{k=1}^{n}f\\!\\left(\\frac kn\\right)=\\int_0^1 f(x)\\,dx",
     "says": "见到「$1/n$ + $k/n$」就翻译成定积分，别再找求和公式。"
    },
    "essence": {
     "p": "桥接的本质是「离散求和 → 连续积分」，准入条件是每项都能写成 $f(\\frac kn)\\cdot\\frac1n$。写不成这个形状，就不是积分和。",
     "cmp": [
      {
       "tex": "\\frac1n\\sum\\sin\\frac{k\\pi}{n}",
       "txt": "离散 · $n$ 项和，没有闭式"
      },
      {
       "tex": "\\int_0^1\\sin\\pi x\\,dx=\\frac2\\pi",
       "txt": "连续 · 化积分立刻可算"
      }
     ]
    },
    "solve": {
     "tex": "\\int_0^1\\sin\\pi x\\,dx=\\frac{2}{\\pi}",
     "ext": [
      {
       "tex": "\\sum\\frac{1}{n+k}=\\sum\\frac{1}{1+\\frac kn}\\cdot\\frac1n\\to\\ln2",
       "txt": "同类：先提出 $\\frac1n$ 再配对"
      },
      {
       "tex": "x=\\frac kn\\Rightarrow dx=\\frac1n",
       "txt": "换元视角：把步长当微分"
      }
     ]
    },
    "edge": {
     "items": [
      "只有当每项都是 $f(\\frac kn)\\cdot\\frac1n$ 时才能这样换。",
      "含 $n$ 在指数或阶乘里的项不适用。",
      "Stolz 处理 $\\frac00$ 型数列，不要和积分和混用。"
     ]
    },
    "trans": {
     "items": [
      "期望的积分表示。",
      "级数部分和的积分估计。",
      "第 8 讲母题 2 定积分定义求极限。"
     ]
    }
   }
  },
  {
   "id": "h03m1-card",
   "mid": "h03m1",
   "kicker": "高数 03 · 微分概念",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "尖点不一定不可导",
   "sub": "第 3 讲 · 母题 1 · 导数定义",
   "no": "06 / 36",
   "foot": "可导性只看差商 · 绝对值被几次方包裹决定结论",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f(x)=(x-1)|x-1|\\ \\text{在}\\ x=1\\ \\text{处}",
     "note": "外表是绝对值，但被一次方裹着——先算差商，别凭直觉下结论。"
    },
    "eye": {
     "shape": "$f(1+h)=h|h|$，差商 $=\\frac{h|h|}{h}=|h|\\to0$，左右同极限，故可导且 $f'(1)=0$。",
     "tex": "f'(1)=\\lim_{h\\to0}\\frac{h|h|}{h}=\\lim_{h\\to0}|h|=0",
     "says": "有尖点不等于不可导，看差商极限是否存在。"
    },
    "essence": {
     "p": "定义法的唯一入口是差商 $\\frac{f(x_0+h)-f(x_0)}{h}$；绝对值是否致命，取决于它被几次方包裹。",
     "cmp": [
      {
       "tex": "|x|:\\ \\frac{h}{h}\\to\\pm1",
       "txt": "一次绝对值 · 左右极限不等 → 不可导"
      },
      {
       "tex": "h|h|/h=|h|\\to0",
       "txt": "被平方包裹 · 左右同极限 → 可导"
      }
     ]
    },
    "solve": {
     "tex": "f'(1)=0",
     "ext": [
      {
       "tex": "|x|^{3}:\\ f''(0)=0",
       "txt": "更高次包裹：可导性继续升级"
      },
      {
       "tex": "x|x|:\\ f'(0)=0,\\ f''(0)\\ \\text{不存在}",
       "txt": "一阶可导、二阶不可导的典型"
      }
     ]
    },
    "edge": {
     "items": [
      "分段点不能直接用求导公式代。",
      "只算右差商，会漏掉左极限。",
      "「可导」要求 $h\\to0$ 双侧同一极限。"
     ]
    },
    "trans": {
     "items": [
      "多元 $|xy|$ 在原点同样看差商。",
      "变限积分在零点的可导性。",
      "第 7 讲用导数定号数根。"
     ]
    }
   }
  },
  {
   "id": "h03m2-card",
   "mid": "h03m2",
   "kicker": "高数 03 · 微分概念",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "可导、可微、连续：单向箭头",
   "sub": "第 3 讲 · 母题 2 · 关系与反例",
   "no": "07 / 36",
   "foot": "可导 ⇒ 连续，反向靠反例否证",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f\\ \\text{在}\\ x_0\\ \\text{连续且}\\ \\lim\\frac{f(x)-f(x_0)}{x-x_0}\\ \\text{存在}\\ \\Longleftrightarrow\\ f\\ \\text{可导}?",
     "note": "判断题：先列关系链，再去想反例。"
    },
    "eye": {
     "shape": "一元里可微 ⇔ 可导 ⇒ 连续；反向不成立。连续只要求增量趋零，不要求「线性主部」。反例：$|x|$ 在 0 点。",
     "tex": "\\text{可微}\\Leftrightarrow\\text{可导}\\Rightarrow\\text{连续}\\not\\Rightarrow\\text{可导}",
     "says": "判断题的答案往往落在「能不能举出反例」上。"
    },
    "essence": {
     "p": "三角关系的方向是单向的：可微意味着增量有线性主部 $A\\Delta x$，可导就是这个 $A$ 存在；连续只要求增量 $\to0$，弱得多。",
     "cmp": [
      {
       "tex": "f(x_0+\\Delta x)-f(x_0)=A\\Delta x+o(\\Delta x)",
       "txt": "可微 · 有线性主部 $A$"
      },
      {
       "tex": "|x|:\\ \\text{连续，差商}\\to\\pm1",
       "txt": "反例库 · 连续但不可导"
      }
     ]
    },
    "solve": {
     "tex": "\\text{命题成立（一元）；反向命题不成立}",
     "ext": [
      {
       "tex": "f\\ \\text{可导}\\Rightarrow f\\ \\text{连续}",
       "txt": "这个方向永远成立"
      },
      {
       "tex": "f_x,f_y\\ \\text{存在}\\not\\Rightarrow f\\ \\text{可微}",
       "txt": "多元的箭头更短，别照搬一元"
      }
     ]
    },
    "edge": {
     "items": [
      "多元里偏导存在推不出可微，这是数一高频陷阱。",
      "连续 + 偏导存在 ≠ 可微。",
      "「导函数连续」不是可导的前提条件。"
     ]
    },
    "trans": {
     "items": [
      "第 14 讲二元关系的完整版。",
      "第 3 讲母题 1 的定义法。",
      "第 7 讲罗尔定理要求闭连续、开可导。"
     ]
    }
   }
  },
  {
   "id": "h04m1-card",
   "mid": "h04m1",
   "kicker": "高数 04 · 微分计算",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "隐函数：先把点解出来",
   "sub": "第 4 讲 · 母题 1 · 结构链",
   "no": "08 / 36",
   "foot": "解点 → 求导 → 代值，缺一步必错",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "e^{y}+xy=e\\ \\text{在}\\ x=0\\ \\text{附近确定}\\ y=y(x),\\ \\text{求}\\ y'(0)",
     "note": "隐函数求导三步走：解点、求导、代值。"
    },
    "eye": {
     "shape": "$x=0$ 时 $e^{y}=e$ 得 $y(0)=1$。两边对 $x$ 求导（$y$ 是 $x$ 的函数）：$e^{y}y'+y+xy'=0$。代 $(0,1)$：$e\\,y'(0)+1=0$。",
     "tex": "e^{y}y'+y+xy'=0",
     "says": "隐函数求导的本质是把 $y$ 当 $x$ 的函数，链式不能漏。"
    },
    "essence": {
     "p": "顺序不能跳：先解点（求 $y(x_0)$）→ 再求导 → 最后代值。最常见的错是忘了 $y=y(x)$，把 $y'$ 漏掉。",
     "cmp": [
      {
       "tex": "\\frac{d}{dx}e^{y}=e^{y}y'",
       "txt": "链式 · $y$ 是 $x$ 的函数"
      },
      {
       "tex": "e^{y}y'+y+xy'=0",
       "txt": "隐式方程 · 求导一次即得关系"
      }
     ]
    },
    "solve": {
     "tex": "y'(0)=-\\frac{1}{e}",
     "ext": [
      {
       "tex": "\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}",
       "txt": "参数方程 · 上下同除 $dt$"
      },
      {
       "tex": "\\frac{dx}{dy}=\\frac{1}{dy/dx}",
       "txt": "反函数 · 导数取倒数"
      }
     ]
    },
    "edge": {
     "items": [
      "求 $y''$ 时把 $y'$ 的表达式再对 $x$ 求一次，含 $y'$ 项不能当常数。",
      "隐函数存在定理要求 $F_y\\ne0$，这是前提。",
      "参数方程的二阶导是 $\\frac{d}{dt}\\left(\\frac{dy/dx}{x'(t)}\\right)$，不是再除一次。"
     ]
    },
    "trans": {
     "items": [
      "第 14 讲 $\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}$。",
      "第 4 讲母题 2 高阶导。",
      "第 15 讲切平面法向量。"
     ]
    }
   }
  },
  {
   "id": "h04m2-card",
   "mid": "h04m2",
   "kicker": "高数 04 · 微分计算",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "上限是 x²：链式别漏",
   "sub": "第 4 讲 · 母题 2 · 高阶导与变限",
   "no": "09 / 36",
   "foot": "上限代入 + 乘 φ′ · 这是变限求导的全部",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f(x)=\\int_0^{x^{2}}e^{-t^{2}}\\,dt",
     "note": "上限不是 $x$ 而是 $x^{2}$——这就是全部的坑。"
    },
    "eye": {
     "shape": "把上限 $x^{2}$ 整体代进被积函数，再乘上限的导数 $2x$：$f'(x)=2x\\,e^{-x^{4}}$。再求一次导得 $f''$。",
     "tex": "f'(x)=2x\\,e^{-x^{4}}",
     "says": "上限复合，链式因子 $\\varphi'(x)$ 必须出现。"
    },
    "essence": {
     "p": "变限积分求导公式是「上限代入被积函数 × 上限的导数」；下限含 $x$ 时带负号；两端都含 $x$ 时拆成两段。",
     "cmp": [
      {
       "tex": "\\frac{d}{dx}\\int_a^{\\varphi(x)}f=\\varphi'(x)f(\\varphi(x))",
       "txt": "上限复合 · 别漏 $\\varphi'$"
      },
      {
       "tex": "(uv)^{(n)}=\\sum_{k=0}^{n}C_n^{k}u^{(k)}v^{(n-k)}",
       "txt": "莱布尼茨 · $n$ 阶导靠它"
      }
     ]
    },
    "solve": {
     "tex": "f''(x)=e^{-x^{4}}\\left(2-8x^{4}\\right)",
     "ext": [
      {
       "tex": "\\int_x^{x^{2}}\\Rightarrow \\varphi_2'f(\\varphi_2)-\\varphi_1'f(\\varphi_1)",
       "txt": "两端都含 $x$：拆两段带符号"
      },
      {
       "tex": "\\frac{1}{x^{2}-1}=\\frac{1}{2}\\left(\\frac{1}{x-1}-\\frac{1}{x+1}\\right)",
       "txt": "有理式 $n$ 阶导：部分分式比莱布尼茨快"
      }
     ]
    },
    "edge": {
     "items": [
      "上限下限都含 $x$ 必须拆开。",
      "被积函数里含 $x$（如 $\\int_0^x f(x-t)dt$）要先换元把 $x$ 移出被积函数。",
      "别把 $e^{-x^{4}}$ 写成 $e^{-x^{2}}$——上限代入的是 $t=x^{2}$。"
     ]
    },
    "trans": {
     "items": [
      "泰勒系数 $a_n=\\frac{f^{(n)}(0)}{n!}$ 靠高阶导。",
      "分布函数求导得密度函数。",
      "第 8 讲母题 1 变限积分的奇偶。"
     ]
    }
   }
  },
  {
   "id": "h05m1-card",
   "mid": "h05m1",
   "kicker": "高数 05 · 几何应用",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "作图：一条五步链读完全部性态",
   "sub": "第 5 讲 · 母题 1 · 单调极值凹凸渐近线",
   "no": "10 / 36",
   "foot": "先定义域、再一阶、再二阶、最后极限",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "y=xe^{-x}",
     "note": "要求单调区间、极值、凹凸拐点与渐近线，再作图。"
    },
    "eye": {
     "shape": "五步链：定义域 → $y'$ 定号（单调与极值）→ $y''$ 定号（凹凸与拐点）→ 端点与无穷行为（渐近线）→ 描点。",
     "tex": "y'=(1-x)e^{-x},\\quad y''=(x-2)e^{-x}",
     "says": "作图不是随手描线，是按固定顺序读完四种性态。"
    },
    "essence": {
     "p": "顺序不能乱：先一阶再二阶，最后才看渐近线——因为渐近线由极限决定，和导数无关。",
     "cmp": [
      {
       "tex": "y'>0\\Rightarrow\\ \\text{单调增}",
       "txt": "一阶 · 单调与极值点"
      },
      {
       "tex": "y''>0\\Rightarrow\\ \\text{凹（下凸）}",
       "txt": "二阶 · 凹凸与拐点"
      }
     ]
    },
    "solve": {
     "tex": "\\text{极大}\\ y(1)=\\frac1e,\\quad \\text{拐点}\\left(2,\\frac{2}{e^{2}}\\right),\\quad y=0\\ (x\\to+\\infty)",
     "ext": [
      {
       "tex": "\\lim_{x\\to a}\\frac{f(x)}{x}=a,\\ \\lim(f-ax)=b",
       "txt": "斜渐近线 · 两个极限各管一段"
      },
      {
       "tex": "\\text{分母零点}\\Rightarrow\\ \\text{垂直渐近线}",
       "txt": "垂直 · 看定义域断点"
      }
     ]
    },
    "edge": {
     "items": [
      "拐点要求 $y''$ 变号，$y''=0$ 只是候选点。",
      "单调区间写开区间，端点的归属单独说明。",
      "定义域断点是必查项，别漏 $x=0$ 这类点。"
     ]
    },
    "trans": {
     "items": [
      "第 15 讲多元极值，判别式换成 $AC-B^{2}$。",
      "参数方程曲线的凹凸要用 $\\frac{d^{2}y}{dx^{2}}$。",
      "曲率与凹凸是两个不同的量，别混。"
     ]
    }
   }
  },
  {
   "id": "h05m2-card",
   "mid": "h05m2",
   "kicker": "高数 05 · 几何应用",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "曲率：弯得有多急",
   "sub": "第 5 讲 · 母题 2 · 曲率与曲率圆",
   "no": "11 / 36",
   "foot": "曲率 = 二阶弯度，除数含 (1+y′²)^{3/2}",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "y=\\ln x\\ \\text{在}\\ x=1\\ \\text{处的曲率与曲率半径}",
     "note": "把 $y'$ 与 $y''$ 代进去即可。"
    },
    "eye": {
     "shape": "$y'=\\frac1x$、$y''=-\\frac{1}{x^{2}}$，在 $x=1$ 处 $K=\\frac{1}{(1+1)^{3/2}}=\\frac{\\sqrt2}{4}$，曲率半径 $R=\\frac1K=2\\sqrt2$。",
     "tex": "K=\\frac{|y''|}{\\left(1+y'^{2}\\right)^{3/2}}",
     "says": "曲率衡量「弯得多急」，和斜率大小不是一回事。"
    },
    "essence": {
     "p": "分母是 $(1+y'^2)^{3/2}$：斜率越大，同样的 $y''$ 弯得越缓。这就是曲率公式里那个 $3/2$ 次方的作用。",
     "cmp": [
      {
       "tex": "K=\\frac{|y''|}{(1+y'^2)^{3/2}}",
       "txt": "直角坐标式"
      },
      {
       "tex": "K=\\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}",
       "txt": "参数方程式"
      }
     ]
    },
    "solve": {
     "tex": "K\\big|_{x=1}=\\frac{\\sqrt2}{4},\\qquad R=2\\sqrt2",
     "ext": [
      {
       "tex": "K=0\\ \\Longleftrightarrow\\ \\text{直线}",
       "txt": "曲率为零 ⇔ 直线"
      },
      {
       "tex": "a_n=\\frac{v^{2}}{R}",
       "txt": "物理：法向加速度 = 速度² / 曲率半径"
      }
     ]
    },
    "edge": {
     "items": [
      "别漏绝对值，$y''<0$ 时曲率仍为正。",
      "参数方程不能直接套直角坐标公式。",
      "$K=0$ 时 $R$ 无意义。"
     ]
    },
    "trans": {
     "items": [
      "弧长 $s=\\int\\sqrt{1+y'^2}dx$ 与曲率同源。",
      "曲率圆圆心在法线上，距 $R$。",
      "第 11 讲旋转曲面侧面积。"
     ]
    }
   }
  },
  {
   "id": "h06m1-card",
   "mid": "h06m1",
   "kicker": "高数 06 · 中值定理",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "结论里同时有 f′ 和 f：乘积分因子",
   "sub": "第 6 讲 · 母题 1 · 构造辅助函数",
   "no": "12 / 36",
   "foot": "看到 f′ 与 f 同时出现 ⇒ 先乘积分因子 e^{∫g}",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f\\ \\text{在}[0,1]\\ \\text{连续},(0,1)\\ \\text{可导},f(0)=f(1)=0,\\ \\text{证}\\ \\exists\\xi:f'(\\xi)=f(\\xi)",
     "note": "结论里 $f'$ 与 $f$ 都出现，说明要造一个函数让它的导数为零。"
    },
    "eye": {
     "shape": "乘积分因子 $e^{-x}$：设 $F=e^{-x}f$，则 $F'=e^{-x}(f'-f)$。又 $F(0)=F(1)=0$，罗尔定理直接给出 $\\xi$。",
     "tex": "\\left(e^{-x}f\\right)'=e^{-x}\\left(f'-f\\right)",
     "says": "看到 $f'$ 与 $f$ 同框，先乘 $e^{\\int g}$ 把结论写成「某函数导数为零」。"
    },
    "essence": {
     "p": "构造的目标只有一个：把「含 $f$ 与 $f'$ 的等式」变成「$(\\ \\cdot\\ )'=0$」。变完形，罗尔才有用武之地。",
     "cmp": [
      {
       "tex": "F=e^{-x}f,\\ F(0)=F(1)=0",
       "txt": "造函数 · 先把端点同值凑出来"
      },
      {
       "tex": "F'(\\xi)=0\\Rightarrow f'(\\xi)=f(\\xi)",
       "txt": "罗尔 · 结论自动成立"
      }
     ]
    },
    "solve": {
     "tex": "\\text{取}\\ F=e^{-x}f,\\ \\text{由罗尔得}\\ \\xi",
     "ext": [
      {
       "tex": "f'+2xf=0\\Rightarrow F=e^{x^{2}}f",
       "txt": "配因子：$g=2x$ 时因子是 $e^{x^2}$"
      },
      {
       "tex": "f'=\\lambda f\\Rightarrow F=e^{-\\lambda x}f",
       "txt": "指数型结论：因子跟着系数走"
      }
     ]
    },
    "edge": {
     "items": [
      "积分因子是 $e^{\\int g(x)dx}$，符号别弄反。",
      "罗尔要求端点等值，先验 $F(a)=F(b)$。",
      "双中值题要换一次区间，不能两个结论用同一段。"
     ]
    },
    "trans": {
     "items": [
      "第 6 讲母题 2 的泰勒余项。",
      "第 7 讲零点存在性。",
      "积分中值定理也有自己的辅助函数。"
     ]
    }
   }
  },
  {
   "id": "h06m2-card",
   "mid": "h06m2",
   "kicker": "高数 06 · 中值定理",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "高阶不等式：求导到某一阶恒正",
   "sub": "第 6 讲 · 母题 2 · 泰勒与余项",
   "no": "13 / 36",
   "foot": "高阶不等式 = 逐层求导 + 最底层恒正",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\text{证}\\ e^{x}\\ge 1+x+\\frac{x^{2}}{2}\\quad(x\\ge0)",
     "note": "右边是 $e^{x}$ 的二阶泰勒截断，余项符号决定不等号方向。"
    },
    "eye": {
     "shape": "令 $g=e^{x}-\\left(1+x+\\frac{x^{2}}{2}\\right)$，则 $g'=e^{x}-1-x$、$g''=e^{x}-1\\ge0$。逐层回推：$g''\\ge0$ ⇒ $g'$ 增 ⇒ $g'\\ge g'(0)=0$ ⇒ $g$ 增 ⇒ $g\\ge g(0)=0$。",
     "tex": "g''=e^{x}-1\\ge0\\ \\Rightarrow\\ g'\\uparrow\\ \\Rightarrow\\ g\\uparrow",
     "says": "一路求导到「某一阶恒正」为止，再逐层回推。"
    },
    "essence": {
     "p": "泰勒余项法和「求导降阶」是同一种思路的两面：都是把不等式转成单调性，只是泰勒把展开点选在端点。",
     "cmp": [
      {
       "tex": "e^{x}=1+x+\\frac{x^{2}}{2}+\\frac{e^{\\theta x}}{6}x^{3}",
       "txt": "泰勒 · 余项符号定方向"
      },
      {
       "tex": "g^{(k)}\\ \\text{逐层回推}",
       "txt": "求导法 · 单调性一层层传递"
      }
     ]
    },
    "solve": {
     "tex": "x\\ge0\\ \\Longrightarrow\\ e^{x}\\ge1+x+\\frac{x^{2}}{2}",
     "ext": [
      {
       "tex": "R_n=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}x^{n+1}",
       "txt": "拉格朗日余项 · 符号靠 $\\xi$ 所在区间"
      },
      {
       "tex": "g\\ \\text{的最小值}\\ge0",
       "txt": "最值法 · 中值失效时的退路"
      }
     ]
    },
    "edge": {
     "items": [
      "余项符号依赖 $\\xi$ 的位置，先限定 $x$ 的范围。",
      "展开点选在区间外会失效。",
      "等号成立条件要单独说明（这里 $x=0$）。"
     ]
    },
    "trans": {
     "items": [
      "第 6 讲母题 1 的辅助函数。",
      "级数余项的估计。",
      "第 7 讲用单调性证不等式。"
     ]
    }
   }
  },
  {
   "id": "h07m1-card",
   "mid": "h07m1",
   "kicker": "高数 07 · 不等式与根",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "造差函数：最不需要技巧的路线",
   "sub": "第 7 讲 · 母题 1 · 单调性证不等式",
   "no": "14 / 36",
   "foot": "移项造 F → 验 F(a)=0 → 单调给符号",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\text{证}\\ \\ln(1+x)<x\\quad(x>0)",
     "note": "移项，让「差」变成一个函数。"
    },
    "eye": {
     "shape": "令 $F=x-\\ln(1+x)$，$F(0)=0$，$F'=1-\\frac{1}{1+x}=\\frac{x}{1+x}>0$（$x>0$）。故 $F$ 严格增，$F(x)>F(0)=0$。",
     "tex": "F'=\\frac{x}{1+x}>0",
     "says": "证不等式统一动作：移项造 $F$，验 $F$ 起点为零，再看单调。"
    },
    "essence": {
     "p": "不等式的实质是「差的符号」。把差变成函数，用导数判号——这是最不需要技巧的一条路，也最容易检查。",
     "cmp": [
      {
       "tex": "F=f-g,\\ F(a)=0",
       "txt": "造差函数 · 起点为零是关键"
      },
      {
       "tex": "F'>0\\Rightarrow F\\ \\text{增}",
       "txt": "单调性直接给符号"
      }
     ]
    },
    "solve": {
     "tex": "\\ln(1+x)<x\\quad(x>0)",
     "ext": [
      {
       "tex": "\\frac{x}{1+x}<\\ln(1+x)<x",
       "txt": "上下界夹逼 · 双向都可证"
      },
      {
       "tex": "F'\\ \\text{变号}\\Rightarrow \\text{改看最值}",
       "txt": "单调不给力时，用最小值"
      }
     ]
    },
    "edge": {
     "items": [
      "区间端点必须代进去验零，否则单调性给不出符号。",
      "判号前先定定义域。",
      "开闭区间会影响等号能否取到。"
     ]
    },
    "trans": {
     "items": [
      "级数比较判敛。",
      "积分不等式（配积分中值）。",
      "第 7 讲母题 2 用导数数根。"
     ]
    }
   }
  },
  {
   "id": "h07m2-card",
   "mid": "h07m2",
   "kicker": "高数 07 · 不等式与根",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "数根：每段单调区间最多一根",
   "sub": "第 7 讲 · 母题 2 · 零点个数",
   "no": "15 / 36",
   "foot": "根数 = 单调段数里异号端点的个数",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "x^{3}-3x+1=0\\ \\text{的实根个数}",
     "note": "三次方程没有求根公式好用，靠单调区间清点。"
    },
    "eye": {
     "shape": "$f'=3(x^{2}-1)$，极值点 $x=\\pm1$：$f(-1)=3>0$、$f(1)=-1<0$。三个单调区间端点值异号，故每段各有且仅有一根。",
     "tex": "f'=3(x^{2}-1),\\quad f(-1)=3,\\ f(1)=-1",
     "says": "根个数 = 每个单调区间里「端点是否异号」的一次清点。"
    },
    "essence": {
     "p": "单调区间把实数轴切成段，每段至多一根；端点符号决定该段有没有根。两根之间必有 $f'=0$，这是反向校验。",
     "cmp": [
      {
       "tex": "f(-1)>0>f(1)",
       "txt": "极值异号 · 三段各一根"
      },
      {
       "tex": "\\text{两根之间}\\Rightarrow f'=0",
       "txt": "罗尔反推 · 根数上限 = 极值点数 + 1"
      }
     ]
    },
    "solve": {
     "tex": "\\text{恰有 3 个实根}",
     "ext": [
      {
       "tex": "x^{3}-3x+a",
       "txt": "含参：极值随 $a$ 平移，根数分层讨论"
      },
      {
       "tex": "f'\\ \\text{无零点}\\Rightarrow\\ \\text{至多一根}",
       "txt": "罗尔反向用法"
      }
     ]
    },
    "edge": {
     "items": [
      "「$f'=0$ 的点」不是根，别把极值点当零点。",
      "端点值严格异号才算该段有根。",
      "多重根会让个数减少，如 $(x-1)^{2}(x+2)$。"
     ]
    },
    "trans": {
     "items": [
      "第 3 讲可导性与尖点。",
      "第 6 讲罗尔定理。",
      "特征方程根的个数讨论。"
     ]
    }
   }
  },
  {
   "id": "h08m1-card",
   "mid": "h08m1",
   "kicker": "高数 08 · 积分概念",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "变限积分的奇偶：靠换元不靠背",
   "sub": "第 8 讲 · 母题 1 · 变限求导与奇偶",
   "no": "16 / 36",
   "foot": "换元 t=−s，两次负号抵消 → 奇变偶",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f\\ \\text{连续奇函数},\\ F(x)=\\int_0^{x}f(t)\\,dt,\\ \\text{证}\\ F\\ \\text{为偶函数}",
     "note": "不要背结论，动手换元 $t=-s$。"
    },
    "eye": {
     "shape": "$F(-x)=\\int_0^{-x}f(t)dt$，令 $t=-s$ 得 $\\int_0^{x}f(-s)ds=-\\int_0^x f(s)ds$，而 $f$ 奇 ⇒ $f(-s)=-f(s)$，两次负号抵消，得 $F(-x)=F(x)$。",
     "tex": "F(-x)=\\int_0^{-x}f(t)dt=\\int_0^{x}f(s)ds=F(x)",
     "says": "奇偶性靠换元推，不靠记口诀。"
    },
    "essence": {
     "p": "变限积分把函数变成累积，奇偶性在累积时翻转一次：奇 → 偶，偶 → 奇（在对 $0$ 对称的区间上）。",
     "cmp": [
      {
       "tex": "f\\ \\text{奇}\\Rightarrow \\int_0^x f\\ \\text{偶}",
       "txt": "奇 → 偶"
      },
      {
       "tex": "\\int_{-a}^{a}f=0\\ (f\\ \\text{奇})",
       "txt": "对称区间 · 直接归零"
      }
     ]
    },
    "solve": {
     "tex": "F\\ \\text{为偶函数}",
     "ext": [
      {
       "tex": "\\frac{d}{dx}\\int_0^{x}f=f(x)",
       "txt": "最低配的变限求导，别忘这层"
      },
      {
       "tex": "\\frac{d}{dx}\\int_0^{x^{2}}f=2xf(x^{2})",
       "txt": "上限复合时乘 $2x$"
      }
     ]
    },
    "edge": {
     "items": [
      "上限是 $x^{2}$ 时要乘 $2x$。",
      "下限非零时不能直接说「是原函数」。",
      "奇偶结论只在对称区间成立。"
     ]
    },
    "trans": {
     "items": [
      "分布函数 $F(x)=\\int f$ 的单调性。",
      "第 9 讲对称区间与点火公式。",
      "第 4 讲母题 2 变限求导。"
     ]
    }
   }
  },
  {
   "id": "h08m2-card",
   "mid": "h08m2",
   "kicker": "高数 08 · 积分概念",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "尖峰积分：中值定理把极限锁定",
   "sub": "第 8 讲 · 母题 2 · 定积分定义与中值",
   "no": "17 / 36",
   "foot": "尖峰积分 = 端点值 × 峰值，中值定理负责落点",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f\\ \\text{在}[0,1]\\ \\text{连续},\\ \\text{求}\\ \\lim_{n\\to\\infty}n\\int_0^1 x^{n}f(x)\\,dx",
     "note": "$x^{n}$ 在 $[0,1]$ 上的「质量」全挤在 $1$ 附近。"
    },
    "eye": {
     "shape": "用积分第一中值：$\\int_0^1x^nf=f(\\xi_n)\\int_0^1x^n=\\frac{f(\\xi_n)}{n+1}$。又 $\\int_0^{1-\\delta}x^n\\to0$，故 $\\xi_n\\to1^-$，极限为 $f(1)$。",
     "tex": "\\int_0^{1}x^{n}f(x)dx=\\frac{f(\\xi_n)}{n+1},\\quad \\xi_n\\to1^{-}",
     "says": "中值定理在这里的作用是「把积分换成函数值」，让极限有落点。"
    },
    "essence": {
     "p": "积分中值定理是「积分版的平均值定理」：连续函数在区间上一定能取到平均值。尖峰型积分用它，就能把极限锁在尖峰处。",
     "cmp": [
      {
       "tex": "\\int_a^b f=(b-a)f(\\xi)",
       "txt": "积分第一中值 · 连续性即可"
      },
      {
       "tex": "\\lim n\\int_0^1x^{n}f=f(1)",
       "txt": "尖峰极限 · 质量集中到端点"
      }
     ]
    },
    "solve": {
     "tex": "\\lim_{n\\to\\infty}n\\int_0^1 x^{n}f(x)\\,dx=f(1)",
     "ext": [
      {
       "tex": "\\int_0^{\\pi/2}\\sin^{n}x\\,dx\\to0",
       "txt": "同类：尖峰被压平，极限为 0"
      },
      {
       "tex": "\\int_0^1\\frac{x^{n}}{1+x}dx\\sim\\frac{1}{2(n+1)}",
       "txt": "同类：等价阶由端点值决定"
      }
     ]
    },
    "edge": {
     "items": [
      "中值点 $\\xi_n$ 依赖 $n$，不能当作预先固定的常数。",
      "$f$ 必须在闭区间上连续。",
      "端点发散（如 $x^{-1/2}$）要先按反常积分处理。"
     ]
    },
    "trans": {
     "items": [
      "第 10 讲反常积分判敛。",
      "第 2 讲积分和（离散→连续）。",
      "概率期望的积分表示。"
     ]
    }
   }
  },
  {
   "id": "h09m2-card",
   "mid": "h09m2",
   "kicker": "高数 09 · 积分计算",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "对称区间 + 点火：白送一半",
   "sub": "第 9 讲 · 母题 2 · 对称性与点火公式",
   "no": "18 / 36",
   "foot": "配对 x↔−x，把不对称因子消成常数",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\int_{-\\pi/2}^{\\pi/2}\\frac{\\sin^{2}x}{1+e^{x}}\\,dx",
     "note": "分母那个 $e^{x}$ 完全不对称——正是它的不对称，才要用配对法。"
    },
    "eye": {
     "shape": "把区间拆成两半、第二个积分换元 $x\\to-x$：两个积分相加时 $\\frac{1}{1+e^{x}}+\\frac{1}{1+e^{-x}}=1$，非对称因子自动消失，只剩 $2\\int_0^{\\pi/2}\\sin^{2}x\\,dx$ 的一半。",
     "tex": "\\frac{1}{1+e^{x}}+\\frac{1}{1+e^{-x}}=1",
     "says": "对称区间的核心操作是配对 $x$ 与 $-x$，让不对称的部分抵消。"
    },
    "essence": {
     "p": "对称区间三件套：奇函数归零、偶函数折半、非对称因子用「$x\\leftrightarrow-x$」配对消掉。",
     "cmp": [
      {
       "tex": "\\int_{-a}^{a}f=2\\int_0^{a}f\\ (f\\ \\text{偶})",
       "txt": "偶函数 · 折半"
      },
      {
       "tex": "\\int_0^{\\pi/2}\\sin^{n}x=\\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots",
       "txt": "点火公式 · 递推降到 0 或 1"
      }
     ]
    },
    "solve": {
     "tex": "=\\frac{\\pi}{4}",
     "ext": [
      {
       "tex": "\\int_0^{\\pi/2}\\sin^{4}x\\,dx=\\frac{3\\pi}{16}",
       "txt": "点火：偶次收在 $\\frac{\\pi}{2}$"
      },
      {
       "tex": "\\int_0^{\\pi/2}\\sin^{3}x\\,dx=\\frac{2}{3}",
       "txt": "点火：奇次收在 $1$"
      }
     ]
    },
    "edge": {
     "items": [
      "奇函数在对称区间为 0，但含 $\\frac{1}{1+e^x}$ 时整体不是奇函数，不能直接归零。",
      "点火公式分奇偶两种收尾。",
      "$\\sin^{n}x$ 在 $[0,\\pi]$ 上是两倍关系，别重复折半。"
     ]
    },
    "trans": {
     "items": [
      "重积分的对称性（用区域对称 + 被积函数奇偶）。",
      "期望的奇偶简化。",
      "第 11 讲面积与体积。"
     ]
    }
   }
  },
  {
   "id": "h10m1-card",
   "mid": "h10m1",
   "kicker": "高数 10 · 反常积分",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "判敛只比一件事：趋近的速度",
   "sub": "第 10 讲 · 母题 1 · 无穷限与瑕积分",
   "no": "19 / 36",
   "foot": "无穷限要 p>1，瑕点要 p<1 · 方向相反",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\int_1^{\\infty}\\frac{dx}{x^{p}},\\qquad \\int_0^{1}\\frac{dx}{x^{p}}",
     "note": "同一族函数，两个区间，收敛条件恰好相反。"
    },
    "eye": {
     "shape": "无穷限：$\\int_1^{\\infty}\\frac{dx}{x^p}=\\frac{1}{p-1}$（$p>1$），$p\\le1$ 发散。瑕点 $x=0$：$\\int_0^1\\frac{dx}{x^p}$ 在 $p<1$ 收敛，$p\\ge1$ 发散。",
     "tex": "p>1\\ (\\infty\\ \\text{端}),\\qquad p<1\\ (0\\ \\text{端})",
     "says": "判敛的标准动作是与 $p$ 积分比阶，不是硬算。"
    },
    "essence": {
     "p": "反常积分只有两个来源：区间无穷、函数无界。判敛只看「趋于无穷或瑕点的速度」，够快就收敛——$p$ 积分就是那把标尺。",
     "cmp": [
      {
       "tex": "p>1",
       "txt": "无穷限 · 幂次必须大于 1"
      },
      {
       "tex": "p<1",
       "txt": "瑕积分 · 幂次必须小于 1"
      }
     ]
    },
    "solve": {
     "tex": "\\int_1^{\\infty}\\frac{dx}{x^{p}}=\\frac{1}{p-1}\\ (p>1);\\qquad \\int_0^{1}\\frac{dx}{x^{p}}=\\frac{1}{1-p}\\ (p<1)",
     "ext": [
      {
       "tex": "\\int_0^1\\ln x\\,dx=-1",
       "txt": "对数比任何幂次都慢，但仍可积"
      },
      {
       "tex": "\\frac{f}{g}\\to c\\ne0\\Rightarrow\\ \\text{同敛散}",
       "txt": "极限比较法 · 最常用的一招"
      }
     ]
    },
    "edge": {
     "items": [
      "两个瑕点要拆成两段分别判。",
      "下限为 $0$ 的 $\\frac{1}{x^{p}}$ 与上限为 $\\infty$ 的判据方向相反，别记反。",
      "$p=1$ 是分界线：两端都对数发散。"
     ]
    },
    "trans": {
     "items": [
      "第 18 讲级数判敛是同一把标尺。",
      "含参反常积分要先固定参数。",
      "$\\Gamma$ 函数的收敛域由这条判据给出。"
     ]
    }
   }
  },
  {
   "id": "h10m2-card",
   "mid": "h10m2",
   "kicker": "高数 10 · 反常积分",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "含参：答案自带一个条件",
   "sub": "第 10 讲 · 母题 2 · 含参处理",
   "no": "20 / 36",
   "foot": "含参 = 先算再划边界，边界单独讨论",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\int_0^{\\infty}e^{-ax}\\,dx",
     "note": "参数 $a$ 在指数上——它的符号决定这个积分存不存在。"
    },
    "eye": {
     "shape": "先固定 $a$：$a>0$ 时 $\\int_0^{R}e^{-ax}dx=\\frac{1-e^{-aR}}{a}\\to\\frac1a$；$a\\le0$ 时被积函数不衰减，积分发散。",
     "tex": "\\int_0^{\\infty}e^{-ax}dx=\\frac1a\\quad(a>0)",
     "says": "含参积分的答案通常带一个条件：参数的范围。"
    },
    "essence": {
     "p": "含参问题的标准结构是「先算（在参数允许时）→ 再讨论参数边界」。边界处往往由 $p$ 积分或极限比较决定存亡。",
     "cmp": [
      {
       "tex": "\\int_0^{\\infty}e^{-ax}=\\frac1a\\ (a>0)",
       "txt": "收敛域内 · 公式直接给值"
      },
      {
       "tex": "a\\le0\\Rightarrow\\ \\text{发散}",
       "txt": "参数边界 · 必须单独讨论"
      }
     ]
    },
    "solve": {
     "tex": "\\frac1a\\quad(a>0)",
     "ext": [
      {
       "tex": "\\int_0^{\\infty}x^{n}e^{-x}dx=n!",
       "txt": "换元 $x=at$ 后得到 $\\Gamma$ 函数"
      },
      {
       "tex": "\\frac{d}{da}\\int e^{-ax}f=-\\int x e^{-ax}f",
       "txt": "对参数求导 · 但要验一致收敛"
      }
     ]
    },
    "edge": {
     "items": [
      "收敛域外不能照公式算值。",
      "对参数求导前要验一致收敛。",
      "含参瑕积分要固定瑕点再讨论。"
     ]
    },
    "trans": {
     "items": [
      "拉普拉斯变换 $\\int_0^\\infty e^{-st}f$。",
      "第 10 讲母题 1 的判敛标尺。",
      "概率密度归一化 $\\int f=1$。"
     ]
    }
   }
  },
  {
   "id": "h11m1-card",
   "mid": "h11m1",
   "kicker": "高数 11 · 积分几何",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "旋转体体积：先定谁减谁",
   "sub": "第 11 讲 · 母题 1 · 面积体积弧长",
   "no": "21 / 36",
   "foot": "体积 = π∫(外半径² − 内半径²)，半径按轴量",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "y=x^{2}\\ \\text{与}\\ y=x\\ \\text{围成区域绕}\\ x\\ \\text{轴旋转}",
     "note": "先求交点 $x=0,1$，再判外半径与内半径。"
    },
    "eye": {
     "shape": "外半径是直线 $x$，内半径是抛物线 $x^{2}$：$V=\\pi\\int_0^1\\left(x^{2}-x^{4}\\right)dx=\\pi\\left(\\frac13-\\frac15\\right)$。",
     "tex": "V=\\pi\\int_0^1\\left(R^{2}-r^{2}\\right)dx",
     "says": "难点不在积分，在「半径是到轴的距离，不是曲线之差」。"
    },
    "essence": {
     "p": "几何应用统一用微元：面积 $dA=(上-下)dx$，体积 $dV=\\pi(R^{2}-r^{2})dx$，弧长 $ds=\\sqrt{1+y'^2}dx$。",
     "cmp": [
      {
       "tex": "dV=\\pi(R^{2}-r^{2})dx",
       "txt": "垫圈法 · 绕 $x$ 轴"
      },
      {
       "tex": "dV=2\\pi x\\,(上-下)dx",
       "txt": "柱壳法 · 绕 $y$ 轴"
      }
     ]
    },
    "solve": {
     "tex": "V=\\frac{2\\pi}{15}",
     "ext": [
      {
       "tex": "s=\\int\\sqrt{1+y'^{2}}dx",
       "txt": "弧长 · 一维微元"
      },
      {
       "tex": "s=\\int\\sqrt{x'^{2}+y'^{2}}dt",
       "txt": "参数曲线弧长"
      }
     ]
    },
    "edge": {
     "items": [
      "两曲线必须真围成闭合区域，交点先求。",
      "绕 $y$ 轴时半径是 $x$，不是 $y$。",
      "空心体别漏 $-r^{2}$。"
     ]
    },
    "trans": {
     "items": [
      "第 11 讲母题 2 侧面积。",
      "三重积分求体积。",
      "第 12 讲微元法的通用版。"
     ]
    }
   }
  },
  {
   "id": "h11m2-card",
   "mid": "h11m2",
   "kicker": "高数 11 · 积分几何",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "侧面积：必须用弧微分",
   "sub": "第 11 讲 · 母题 2 · 旋转曲面",
   "no": "22 / 36",
   "foot": "侧面积 = 2π∫y ds · ds 不可换 dx",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "y=x\\ (0\\le x\\le1)\\ \\text{绕}\\ x\\ \\text{轴旋转的侧面积}",
     "note": "直线旋转出圆锥面，答案可以和圆锥侧面积对照验证。"
    },
    "eye": {
     "shape": "表皮是斜的：$dS=2\\pi y\\,ds=2\\pi y\\sqrt{1+y'^{2}}dx$。这里 $y=x$、$y'=1$，故 $S=2\\pi\\int_0^1x\\sqrt2\\,dx=\\sqrt2\\,\\pi$。",
     "tex": "dS=2\\pi y\\,ds",
     "says": "侧面积与体积的分界线就是：面积用 $ds$，体积用 $dx$。"
    },
    "essence": {
     "p": "旋转面的「表皮」是斜的，斜长是 $ds$；把 $ds$ 换成 $dx$，等于把所有条纹拉平，面积会偏小。",
     "cmp": [
      {
       "tex": "2\\pi y\\,dx",
       "txt": "圆柱近似 · 错在把弧长拉平"
      },
      {
       "tex": "2\\pi y\\,ds",
       "txt": "侧面积 · 正确的斜长因子"
      }
     ]
    },
    "solve": {
     "tex": "S=2\\pi\\int_0^1 x\\sqrt2\\,dx=\\sqrt2\\,\\pi",
     "ext": [
      {
       "tex": "\\text{圆锥侧面积}=\\pi r l",
       "txt": "校验：$r=1,\\ l=\\sqrt2$，得 $\\sqrt2\\pi$，一致"
      },
      {
       "tex": "S=2\\pi\\int y\\sqrt{x'^{2}+y'^{2}}dt",
       "txt": "参数方程 · 弧微分换成 $dt$"
      }
     ]
    },
    "edge": {
     "items": [
      "别把 $dx$ 当 $ds$，这是本节最高频错误。",
      "绕 $y$ 轴时系数是 $2\\pi x$。",
      "$x$ 轴下方的部分取 $|y|$。"
     ]
    },
    "trans": {
     "items": [
      "第一类曲面积分 $\\iint\\sqrt{1+z_x^{2}+z_y^{2}}dxdy$ 同源。",
      "第 11 讲母题 1 的体积。",
      "第 12 讲物理量的「表面」问题。"
     ]
    }
   }
  },
  {
   "id": "h12m1-card",
   "mid": "h12m1",
   "kicker": "高数 12 · 积分物理",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "变力做功：力在变，只能累加",
   "sub": "第 12 讲 · 母题 1 · 做功与水压力",
   "no": "23 / 36",
   "foot": "变力 ⇒ 切微元 ⇒ 每段力恒定 ⇒ 积分",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\text{弹簧压缩}\\ a\\ \\text{米，}F=kx,\\ \\text{求做功}",
     "note": "压缩过程中力从 0 增到 $ka$，不能用末力乘位移。"
    },
    "eye": {
     "shape": "取位移微元 $[x,x+dx]$，该段力近似恒为 $F(x)$，故 $dW=F(x)dx$，$W=\\int_0^a kx\\,dx=\\frac{ka^{2}}{2}$。",
     "tex": "dW=F(x)\\,dx",
     "says": "变力做功的答案是积分，不是 $F\\cdot s$。"
    },
    "essence": {
     "p": "微元法的准入条件是「在极小一段上，变化的量可以视为常量」。这一步是所有物理应用的地基。",
     "cmp": [
      {
       "tex": "W=\\int F(x)\\,dx",
       "txt": "变力 · 逐段累加"
      },
      {
       "tex": "p=\\rho g h,\\ dF=p\\,w\\,dh",
       "txt": "水压力 · 压强随深度变"
      }
     ]
    },
    "solve": {
     "tex": "W=\\int_0^{a}kx\\,dx=\\frac{ka^{2}}{2}",
     "ext": [
      {
       "tex": "F_{\\text{水}}=\\int_0^{H}\\rho g(H-h)\\,w\\,dh",
       "txt": "闸门水压力 · 深度从液面量起"
      },
      {
       "tex": "W=\\rho g\\int h\\,dV",
       "txt": "抽水做功 · 按层累加"
      }
     ]
    },
    "edge": {
     "items": [
      "力与位移不同向时取分量（沿位移方向的分力）。",
      "水压力的深度从自由液面量起，不是从底。",
      "单位统一，$k$ 与 $a$ 的量纲要对上。"
     ]
    },
    "trans": {
     "items": [
      "第 12 讲母题 2 微元法总纲。",
      "重心与转动惯量。",
      "功与动能的能量法。"
     ]
    }
   }
  },
  {
   "id": "h12m2-card",
   "mid": "h12m2",
   "kicker": "高数 12 · 积分物理",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "微元法四字：取元、写式、定限、积分",
   "sub": "第 12 讲 · 母题 2 · 建模",
   "no": "24 / 36",
   "foot": "累积量＝∫dQ，dQ 由几何微元 × 物理量构成",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\text{半径}\\ R\\ \\text{的均匀半圆薄弧，求对直径的重心高度}",
     "note": "线状物体用弧长微元 $ds$，注意是弧不是面。"
    },
    "eye": {
     "shape": "$dm=\\rho\\,ds=\\rho R\\,d\\theta$，$y=R\\sin\\theta$，故 $\\bar y=\\frac{\\int_0^{\\pi}R\\sin\\theta\\cdot R\\,d\\theta}{\\pi R}=\\frac{2R}{\\pi}$。",
     "tex": "\\bar y=\\frac{\\int y\\,ds}{\\int ds}",
     "says": "微元法四字：取元、写式、定限、积分。"
    },
    "essence": {
     "p": "所有累积量都遵循同一模板：$Q=\\int dQ$，而 $dQ=$ 几何微元（$ds/dA/dV$）× 被积物理量。",
     "cmp": [
      {
       "tex": "dQ=q\\,ds",
       "txt": "线 · 弧长微元"
      },
      {
       "tex": "dQ=q\\,dV",
       "txt": "体 · 体积微元"
      }
     ]
    },
    "solve": {
     "tex": "\\bar y=\\frac{2R}{\\pi}",
     "ext": [
      {
       "tex": "I=\\int r^{2}\\,dm",
       "txt": "转动惯量 · 距离平方加权"
      },
      {
       "tex": "\\bar x=0",
       "txt": "对称性 · 一阶矩先判零"
      }
     ]
    },
    "edge": {
     "items": [
      "定限要跟着微元走（$\\theta$ 从 $0$ 到 $\\pi$，不是 $2\\pi$）。",
      "薄弧的 $dm$ 与薄板的 $dm$ 不同，别混用。",
      "对称性可先判定某个一阶矩为零。"
     ]
    },
    "trans": {
     "items": [
      "三重积分与质心。",
      "概率密度的期望 $\\int x f\\,dx$。",
      "第 16 讲重积分的对称性。"
     ]
    }
   }
  },
  {
   "id": "h13m1-card",
   "mid": "h13m1",
   "kicker": "高数 13 · 微分方程",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "一阶方程：先判型，再套钥匙",
   "sub": "第 13 讲 · 母题 1 · 一阶",
   "no": "25 / 36",
   "foot": "判型 → 化标准形 → 积分因子 → 定 C",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "y'+2xy=x",
     "note": "$y'$ 与 $y$ 都是一次 —— 这是一阶线性。"
    },
    "eye": {
     "shape": "标准形 $y'+P y=Q$，$P=2x$、$Q=x$。积分因子 $e^{\\int P}=e^{x^{2}}$，套公式得 $y=e^{-x^{2}}\\left(\\int xe^{x^{2}}dx+C\\right)=Ce^{-x^{2}}+\\frac12$。",
     "tex": "y=e^{-\\int P dx}\\left(\\int Q e^{\\int P dx}dx+C\\right)",
     "says": "先判型：是不是线性，再看能不能分离。"
    },
    "essence": {
     "p": "一阶方程四种型是四把钥匙，判型顺序决定效率。线性型的关键是积分因子 $e^{\\int P}$——它把左边凑成 $(e^{\\int P}y)'$。",
     "cmp": [
      {
       "tex": "y'+Py=Q",
       "txt": "一阶线性 · 公式解"
      },
      {
       "tex": "\\frac{dy}{g(y)}=f(x)dx",
       "txt": "可分离 · 两边各积"
      }
     ]
    },
    "solve": {
     "tex": "y=Ce^{-x^{2}}+\\frac12",
     "ext": [
      {
       "tex": "y'=f\\left(\\frac yx\\right)\\Rightarrow u=\\frac yx",
       "txt": "齐次型 · 换元降为可分离"
      },
      {
       "tex": "y'+Py=Qy^{n}\\Rightarrow z=y^{1-n}",
       "txt": "伯努利 · 换元成线性"
      }
     ]
    },
    "edge": {
     "items": [
      "先化标准形（$y'$ 系数归一）再套公式。",
      "积分因子别漏符号。",
      "初值问题要先用初值算 $C$，再写特解。"
     ]
    },
    "trans": {
     "items": [
      "第 13 讲母题 2 二阶常系数。",
      "一阶线性差分方程。",
      "增长模型 $\\frac{dN}{dt}=rN\\left(1-\\frac NK\\right)$。"
     ]
    }
   }
  },
  {
   "id": "h13m2-card",
   "mid": "h13m2",
   "kicker": "高数 13 · 微分方程",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "二阶常系数：只有三件事",
   "sub": "第 13 讲 · 母题 2 · 二阶与欧拉方程",
   "no": "26 / 36",
   "foot": "特征根 → 根型 → 通解 → 代初值",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "y''-3y'+2y=0,\\quad y(0)=0,\\ y'(0)=1",
     "note": "特征方程两根都是实根，试解就是两个指数。"
    },
    "eye": {
     "shape": "$r^{2}-3r+2=0\\Rightarrow r=1,2$，通解 $y=C_1e^{x}+C_2e^{2x}$。代初值：$C_1+C_2=0$、$C_1+2C_2=1$，得 $C_1=-1,C_2=1$。",
     "tex": "r^{2}-3r+2=0\\Rightarrow r=1,2",
     "says": "全部工作就是解特征方程、按根型写解、代初值。"
    },
    "essence": {
     "p": "根型三分：两不同实根给两条指数；重根要补 $xe^{rx}$；复根给 $e^{\\alpha x}\\cos\\beta x$ 与 $e^{\\alpha x}\\sin\\beta x$。",
     "cmp": [
      {
       "tex": "r_1\\ne r_2:\\ C_1e^{r_1x}+C_2e^{r_2x}",
       "txt": "实根 · 两条指数"
      },
      {
       "tex": "r=\\alpha\\pm\\beta i:\\ e^{\\alpha x}\\left(C_1\\cos\\beta x+C_2\\sin\\beta x\\right)",
       "txt": "复根 · 指数 × 三角"
      }
     ]
    },
    "solve": {
     "tex": "y=e^{2x}-e^{x}",
     "ext": [
      {
       "tex": "(C_1+C_2x)e^{rx}",
       "txt": "重根 · 必须乘 $x$"
      },
      {
       "tex": "x=e^{t},\\ \\frac{d}{dx}=\\frac1x\\frac{d}{dt}",
       "txt": "欧拉方程 · 换自变量化常系数"
      }
     ]
    },
    "edge": {
     "items": [
      "重根只写 $e^{rx}$ 会少一个解。",
      "非齐次先求齐次通解，再加特解。",
      "共振时特解要乘 $x$。"
     ]
    },
    "trans": {
     "items": [
      "振动方程与电路方程。",
      "第 13 讲母题 1 的一阶。",
      "矩阵特征值与特征向量同构。"
     ]
    }
   }
  },
  {
   "id": "h14m1-card",
   "mid": "h14m1",
   "kicker": "高数 14 · 多元概念",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "偏导存在，却不可微",
   "sub": "第 14 讲 · 母题 1 · 五个概念的关系",
   "no": "27 / 36",
   "foot": "可微 = 全方向同一线性主部 · 路径只能否证",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "f(x,y)=\\frac{xy}{\\sqrt{x^{2}+y^{2}}}\\ (\\ne0),\\quad f(0,0)=0",
     "note": "先算两条轴上的偏导，再验「全方向」的线性主部。"
    },
    "eye": {
     "shape": "$f_x(0,0)=\\lim_{h\\to0}\\frac{f(h,0)-0}{h}=0$，$f_y$ 同为 $0$。但增量减去线性主部 $\\Delta f-0-0=\\frac{\\Delta x\\Delta y}{\\sqrt{\\Delta x^{2}+\\Delta y^{2}}}$，沿 $y=x$ 等于 $\\frac{\\rho}{2}\\not\\to0$，故不可微。",
     "tex": "\\frac{\\Delta x\\,\\Delta y}{\\sqrt{\\Delta x^{2}+\\Delta y^{2}}}\\not\\to0",
     "says": "偏导只是两条路上的斜率，可微要求所有方向同一个线性主部。"
    },
    "essence": {
     "p": "二元可微的定义是 $\\Delta f=A\\Delta x+B\\Delta y+o(\\rho)$，检验时必须让 $\\rho$ 以任意方式趋于零；只看两条坐标轴永远不够。",
     "cmp": [
      {
       "tex": "f_x,f_y\\ \\text{存在}",
       "txt": "两条轴 · 必要但远不够"
      },
      {
       "tex": "\\Delta f=A\\Delta x+B\\Delta y+o(\\rho)",
       "txt": "全方向 · 这才是可微"
      }
     ]
    },
    "solve": {
     "tex": "\\text{偏导存在，但不可微}",
     "ext": [
      {
       "tex": "f_x,f_y\\ \\text{连续}\\Rightarrow f\\ \\text{可微}",
       "txt": "充分条件 · 最好用的判据"
      },
      {
       "tex": "\\text{沿路径取极限只否证，不证明}",
       "txt": "否证用路径，证明要用估计"
      }
     ]
    },
    "edge": {
     "items": [
      "一元「可导 ⇔ 可微」不能照搬。",
      "沿两条特殊路径检验会漏掉斜方向。",
      "连续 + 偏导存在，仍可能不可微。"
     ]
    },
    "trans": {
     "items": [
      "第 3 讲可导可微连续。",
      "第 15 讲极值的必要条件。",
      "第 14 讲母题 2 链式法则。"
     ]
    }
   }
  },
  {
   "id": "h14m2-card",
   "mid": "h14m2",
   "kicker": "高数 14 · 多元计算",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "隐函数与梯度：两个负号陷阱",
   "sub": "第 14 讲 · 母题 2 · 复合与隐函数",
   "no": "28 / 36",
   "foot": "隐函数 = −F_x/F_z · 复合 = 逐层链式",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "x^{2}+y^{2}+z^{2}=3\\ \\text{在}\\ (1,1,1)\\ \\text{附近确定}\\ z=z(x,y),\\ \\text{求}\\ \\frac{\\partial z}{\\partial x}",
     "note": "先验 $F_z\\ne0$，再用「两个偏导相除取负」。"
    },
    "eye": {
     "shape": "$F=x^{2}+y^{2}+z^{2}-3$，$F_x=2x$、$F_z=2z$。$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}=-\\frac{x}{z}$，在 $(1,1,1)$ 处为 $-1$。",
     "tex": "\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}",
     "says": "隐函数偏导只需两个偏导相除再取负，但 $F_z\\ne0$ 必须先验。"
    },
    "essence": {
     "p": "复合与隐函数的共同骨架是「链式法则 + 谁依赖谁」；隐函数不过把 $z$ 看成 $x,y$ 的隐式函数。",
     "cmp": [
      {
       "tex": "\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}",
       "txt": "隐函数 · 负号别丢"
      },
      {
       "tex": "z_x=f_u u_x+f_v v_x",
       "txt": "复合 · 有多少条路径就加多少项"
      }
     ]
    },
    "solve": {
     "tex": "\\left.\\frac{\\partial z}{\\partial x}\\right|_{(1,1,1)}=-1",
     "ext": [
      {
       "tex": "dz=z_x dx+z_y dy",
       "txt": "全微分 · 一阶信息打包"
      },
      {
       "tex": "\\frac{\\partial f}{\\partial l}=\\nabla f\\cdot \\mathbf e_l",
       "txt": "方向导数 · 方向须是单位向量"
      }
     ]
    },
    "edge": {
     "items": [
      "$F_z=0$ 时隐函数定理失效，要单独讨论。",
      "求二阶偏导要把 $z$ 仍视作 $x,y$ 的函数。",
      "方向导数用的方向向量必须归一。"
     ]
    },
    "trans": {
     "items": [
      "第 15 讲切平面与法向量。",
      "第 15 讲拉格朗日乘数（约束就是隐函数）。",
      "第 17 讲曲面定向。"
     ]
    }
   }
  },
  {
   "id": "h15m1-card",
   "mid": "h15m1",
   "kicker": "高数 15 · 几何与极值",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "切平面：法向量就是梯度",
   "sub": "第 15 讲 · 母题 1 · 切线与法平面",
   "no": "29 / 36",
   "foot": "曲面法向＝∇F，曲线切向＝参数导数",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "z=x^{2}+y^{2}\\ \\text{在}\\ (1,1,2)\\ \\text{的切平面}",
     "note": "化成 $F=0$ 的形式，梯度即法向量。"
    },
    "eye": {
     "shape": "$F=x^{2}+y^{2}-z$，$\\nabla F=(2x,2y,-1)$，在 $(1,1,2)$ 处为 $(2,2,-1)$。切平面：$2(x-1)+2(y-1)-(z-2)=0$。",
     "tex": "2(x-1)+2(y-1)-(z-2)=0",
     "says": "曲面用梯度给法向，曲线用导数给切向，方程只是「点 + 向量」。"
    },
    "essence": {
     "p": "几何应用的统一钥匙：梯度是法向量，参数导数是切向量。写出平面方程，只需一个点和一条法线。",
     "cmp": [
      {
       "tex": "\\mathbf n=\\nabla F",
       "txt": "曲面 · 梯度即法向"
      },
      {
       "tex": "\\mathbf T=(x'(t),y'(t),z'(t))",
       "txt": "曲线 · 导数即切向"
      }
     ]
    },
    "solve": {
     "tex": "2x+2y-z-2=0",
     "ext": [
      {
       "tex": "(x,y,z)=(1,1,2)+t(2,2,-1)",
       "txt": "法线 · 沿法向量出发"
      },
      {
       "tex": "\\mathbf n=\\mathbf T_1\\times\\mathbf T_2",
       "txt": "两曲面交线的切向 · 叉乘"
      }
     ]
    },
    "edge": {
     "items": [
      "曲面写成 $z=f$ 时法向量取 $(-f_x,-f_y,1)$，注意符号方向。",
      "切平面与法平面是不同对象。",
      "给的点必须在曲面上。"
     ]
    },
    "trans": {
     "items": [
      "第 14 讲梯度。",
      "第 17 讲高斯公式的补面。",
      "第 16 讲曲面投影。"
     ]
    }
   }
  },
  {
   "id": "h15m2-card",
   "mid": "h15m2",
   "kicker": "高数 15 · 几何与极值",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "有约束的极值：梯度必须平行",
   "sub": "第 15 讲 · 母题 2 · 拉格朗日乘数",
   "no": "30 / 36",
   "foot": "约束极值 = ∇f ∥ ∇g，边界单独算",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "z=x^{2}+y^{2}\\ \\text{在}\\ x+y=1\\ \\text{上的最小值}",
     "note": "约束是直线，可以直接消元，也可以上乘数法——先看哪种快。"
    },
    "eye": {
     "shape": "$\\nabla f=\\lambda\\nabla g$：$(2x,2y)=\\lambda(1,1)$ ⇒ $x=y$；代入 $x+y=1$ 得 $\\left(\\frac12,\\frac12\\right)$，$z=\\frac12$。",
     "tex": "\\nabla f=\\lambda\\nabla g",
     "says": "有约束别急着消元，先写「梯度平行」的方程组。"
    },
    "essence": {
     "p": "乘数法的实质：把约束的梯度当作「合法移动方向」，只有 $\\nabla f$ 与它平行时，沿约束面移动才不改变函数值。",
     "cmp": [
      {
       "tex": "\\nabla f=\\lambda\\nabla g",
       "txt": "内部极值 · 必要条件"
      },
      {
       "tex": "\\text{约束端点单独算}",
       "txt": "闭区域 · 边界还要再降一维"
      }
     ]
    },
    "solve": {
     "tex": "\\min z=\\frac12\\ \\text{于}\\ \\left(\\frac12,\\frac12\\right)",
     "ext": [
      {
       "tex": "AC-B^{2}>0\\Rightarrow\\ \\text{极值判别可用}",
       "txt": "无条件极值 · 二阶判别"
      },
      {
       "tex": "\\text{闭区域最值}=\\text{内部驻点}+\\text{边界}",
       "txt": "边界再降一维处理"
      }
     ]
    },
    "edge": {
     "items": [
      "要检查 $\\nabla g=0$ 的奇点，那里乘数法失效。",
      "闭区域不能只看内部。",
      "$AC-B^{2}=0$ 时判别失效，得另想办法。"
     ]
    },
    "trans": {
     "items": [
      "第 16 讲区域边界定限。",
      "第 15 讲母题 1 的切平面。",
      "最优化建模与最小二乘。"
     ]
    }
   }
  },
  {
   "id": "h16m1-card",
   "mid": "h16m1",
   "kicker": "高数 16 · 重积分",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "圆区域：极坐标加一个 r",
   "sub": "第 16 讲 · 母题 1 · 二重积分",
   "no": "31 / 36",
   "foot": "圆 + x²+y² ⇒ 极坐标，面元记得乘 r",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\iint_{x^{2}+y^{2}\\le1}\\left(x^{2}+y^{2}\\right)dxdy",
     "note": "区域是圆、被积函数含 $x^{2}+y^{2}$——两个信号都指向极坐标。"
    },
    "eye": {
     "shape": "$x^{2}+y^{2}=r^{2}$，面元 $dxdy=r\\,dr\\,d\\theta$：$\\int_0^{2\\pi}\\int_0^1 r^{2}\\cdot r\\,dr\\,d\\theta=2\\pi\\cdot\\frac14$。",
     "tex": "\\iint_D f\\,dxdy=\\int_0^{2\\pi}\\int_0^1 r^{2}\\cdot r\\,dr\\,d\\theta",
     "says": "极坐标要换两样东西：被积函数换 $r$，面元换 $r\\,dr\\,d\\theta$。"
    },
    "essence": {
     "p": "二重积分三个杠杆：换序、极坐标、对称性。选哪个，看区域形状与被积函数的「圆对称性」。",
     "cmp": [
      {
       "tex": "dxdy=r\\,dr\\,d\\theta",
       "txt": "面元 · 雅可比是 $r$"
      },
      {
       "tex": "D\\ \\text{关于}\\ y\\ \\text{轴对称},\\ f\\ \\text{关于}\\ x\\ \\text{为奇}\\Rightarrow0",
       "txt": "对称性 · 直接归零"
      }
     ]
    },
    "solve": {
     "tex": "=\\frac{\\pi}{2}",
     "ext": [
      {
       "tex": "\\int_0^{2\\pi}\\int_0^1 r\\,dr\\,d\\theta=\\pi",
       "txt": "面积 · 同一套算法"
      },
      {
       "tex": "x^{2}+y^{2}\\le 2y\\Rightarrow r\\le 2\\sin\\theta,\\ \\theta\\in[0,\\pi]",
       "txt": "圆心不在原点 · 极角范围要重新算"
      }
     ]
    },
    "edge": {
     "items": [
      "角度范围要按象限分段，别一律写 $0$ 到 $2\\pi$。",
      "换序必须保证还是同一块区域，先画图。",
      "漏 $r$ 是最常见的错误。"
     ]
    },
    "trans": {
     "items": [
      "第 16 讲母题 2 三重积分。",
      "第 11 讲旋转体体积。",
      "二维正态分布的密度积分。"
     ]
    }
   }
  },
  {
   "id": "h16m2-card",
   "mid": "h16m2",
   "kicker": "高数 16 · 重积分",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "三重：柱坐标还是球坐标",
   "sub": "第 16 讲 · 母题 2 · 三重积分",
   "no": "32 / 36",
   "foot": "旋转体 → 柱；球与锥 → 球，雅可比别漏",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\iiint_{x^{2}+y^{2}+z^{2}\\le1}z^{2}\\,dV",
     "note": "区域是球、被积函数含 $z^{2}$——球坐标最省。"
    },
    "eye": {
     "shape": "$z=r\\cos\\varphi$、$dV=r^{2}\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$。三段分离：$\\int_0^{2\\pi}d\\theta\\cdot\\int_0^{1}r^{4}dr\\cdot\\int_0^{\\pi}\\cos^{2}\\varphi\\sin\\varphi\\,d\\varphi=2\\pi\\cdot\\frac15\\cdot\\frac23$。",
     "tex": "dV=r^{2}\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta",
     "says": "先判断：区域用柱坐标还是球坐标描述更省。"
    },
    "essence": {
     "p": "柱坐标适合「绕 $z$ 轴的旋转体」，球坐标适合「球与锥」；雅可比分别是 $r$ 与 $r^{2}\\sin\\varphi$。",
     "cmp": [
      {
       "tex": "dV=r\\,dr\\,d\\theta\\,dz",
       "txt": "柱坐标 · 雅可比 $r$"
      },
      {
       "tex": "dV=r^{2}\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta",
       "txt": "球坐标 · 雅可比 $r^{2}\\sin\\varphi$"
      }
     ]
    },
    "solve": {
     "tex": "=\\frac{4\\pi}{15}",
     "ext": [
      {
       "tex": "\\int_0^{2\\pi}\\int_0^{\\pi}\\int_0^1 r^{2}\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta=\\frac{4\\pi}{3}",
       "txt": "球体积 · 同一公式验算"
      },
      {
       "tex": "\\iiint=\\int dz\\iint_{D_z}",
       "txt": "先二后一（截面法）· 常更快"
      }
     ]
    },
    "edge": {
     "items": [
      "球坐标的 $\\varphi$ 是极角（$0$ 到 $\\pi$），不是经度。",
      "柱坐标别漏 $r$。",
      "被积函数含 $z$ 时球坐标更划算。"
     ]
    },
    "trans": {
     "items": [
      "第 17 讲曲面积分的高斯公式。",
      "第 12 讲质心与转动惯量。",
      "三维分布的概率计算。"
     ]
    }
   }
  },
  {
   "id": "h17m1-card",
   "mid": "h17m1",
   "kicker": "高数 17 · 曲线曲面积分",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "闭曲线：先想格林",
   "sub": "第 17 讲 · 母题 1 · 格林公式",
   "no": "33 / 36",
   "foot": "闭曲线 + 正向 ⇒ ∮ = ∬(Q_x − P_y)",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\oint_L x\\,dy-y\\,dx,\\quad L:\\ x^{2}+y^{2}=1\\ \\text{正向}",
     "note": "闭曲线 + 两个分量只差一次 —— 格林公式的标准场合。"
    },
    "eye": {
     "shape": "$P=-y$、$Q=x$，$Q_x-P_y=1-(-1)=2$，故 $\\oint=\\iint_D2\\,dA=2\\pi$。",
     "tex": "\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(Q_x-P_y\\right)dxdy",
     "says": "闭曲线积分的第一反应是格林：把线积分换成面积分。"
    },
    "essence": {
     "p": "格林公式把「沿边界的环流」换成「区域内的旋度累积」，这也正是路径无关的判据来源。",
     "cmp": [
      {
       "tex": "Q_x-P_y=0",
       "txt": "路径无关 · 存在势函数"
      },
      {
       "tex": "\\oint=\\iint 2\\,dA",
       "txt": "正向闭曲线 · 面积型积分"
      }
     ]
    },
    "solve": {
     "tex": "2\\pi",
     "ext": [
      {
       "tex": "\\text{非闭}\\Rightarrow\\ \\text{补线成闭再减}",
       "txt": "补线的部分单独算，方向要接上"
      },
      {
       "tex": "\\text{奇点}\\Rightarrow\\ \\text{挖小圆}",
       "txt": "分母零点处 $P,Q$ 不连续"
      }
     ]
    },
    "edge": {
     "items": [
      "方向必须是正向（逆时针），反向要变号。",
      "$L$ 不闭不能直接用，需要补线。",
      "有奇点时必须挖洞，不能直接套公式。"
     ]
    },
    "trans": {
     "items": [
      "第 17 讲母题 2 高斯与斯托克斯。",
      "保守场与势函数。",
      "路径无关的三条等价条件。"
     ]
    }
   }
  },
  {
   "id": "h17m2-card",
   "mid": "h17m2",
   "kicker": "高数 17 · 曲线曲面积分",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "闭曲面：查方向，也查奇点",
   "sub": "第 17 讲 · 母题 2 · 高斯与斯托克斯",
   "no": "34 / 36",
   "foot": "闭曲面 → 高斯；先验方向与奇点",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\oiint_{\\Sigma}x\\,dydz+y\\,dzdx+z\\,dxdy,\\quad \\Sigma:\\ x^{2}+y^{2}+z^{2}=1\\ \\text{外侧}",
     "note": "闭曲面 + 外侧，散度是常数——直接高斯。"
    },
    "eye": {
     "shape": "$P=x,Q=y,R=z$，散度 $=3$，故通量 $=3\\iiint_V dV=3\\cdot\\frac{4\\pi}{3}=4\\pi$。",
     "tex": "\\oiint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iiint_V\\left(P_x+Q_y+R_z\\right)dV",
     "says": "闭曲面前查两件事：方向是否为外法向，散度是否处处有限。"
    },
    "essence": {
     "p": "高斯把穿过闭曲面的通量变成体内散度的累积；斯托克斯则把沿闭曲线的环流变成曲面上的旋度。方向约定反了，答案整体变号。",
     "cmp": [
      {
       "tex": "\\nabla\\cdot\\mathbf F=P_x+Q_y+R_z",
       "txt": "高斯 · 散度型"
      },
      {
       "tex": "\\nabla\\times\\mathbf F",
       "txt": "斯托克斯 · 旋度型"
      }
     ]
    },
    "solve": {
     "tex": "4\\pi",
     "ext": [
      {
       "tex": "\\text{非闭}\\Rightarrow\\ \\text{补面，补的部分减掉}",
       "txt": "补面后方向要一致"
      },
      {
       "tex": "\\oiint\\frac{\\mathbf r}{r^{3}}\\cdot d\\mathbf S=4\\pi",
       "txt": "奇点在内部 · 通量只由奇点决定"
      }
     ]
    },
    "edge": {
     "items": [
      "曲面必须闭合，且取外侧。",
      "补面时方向要与原曲面同向。",
      "奇点在内部时不能直接套公式。"
     ]
    },
    "trans": {
     "items": [
      "第 17 讲母题 1 格林（二维版）。",
      "散度与旋度的物理意义。",
      "电磁场的高斯定理。"
     ]
    }
   }
  },
  {
   "id": "h18m1-card",
   "mid": "h18m1",
   "kicker": "高数 18 · 级数",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "判敛：先看速度，再选标尺",
   "sub": "第 18 讲 · 母题 1 · 数项级数",
   "no": "35 / 36",
   "foot": "判敛先定阶，再与 p 级数/几何级数比较",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\sum_{n=1}^{\\infty}\\frac{1}{n^{p}},\\qquad \\sum_{n=2}^{\\infty}\\frac{1}{n\\ln^{q}n}",
     "note": "两把标尺：$p$ 级数与「$p$ 级数加对数」。"
    },
    "eye": {
     "shape": "$p$ 级数 $p>1$ 收敛、$p\\le1$ 发散（$p=1$ 是调和级数）。带对数的版本只在 $q>1$ 时收敛——对数太慢，救不回 $p=1$。",
     "tex": "\\sum\\frac{1}{n^{p}}\\ \\text{收敛}\\iff p>1",
     "says": "判敛的顺序：先看通项趋零的速度，再选比值、根值或比较法。"
    },
    "essence": {
     "p": "判敛法不是并列的清单，而是「标尺 + 比较」：$p$ 级数与几何级数是最常用的两把尺。",
     "cmp": [
      {
       "tex": "\\lim\\frac{a_{n+1}}{a_n}=\\rho<1",
       "txt": "比值法 · 对阶乘与指数友好"
      },
      {
       "tex": "a_n\\downarrow0",
       "txt": "交错级数 · 莱布尼茨两条件"
      }
     ]
    },
    "solve": {
     "tex": "\\sum\\frac{1}{n^{p}}\\ \\text{收敛}\\iff p>1;\\qquad \\sum\\frac{1}{n\\ln^{q}n}\\ \\text{收敛}\\iff q>1",
     "ext": [
      {
       "tex": "\\sum(-1)^{n}\\frac1n\\ \\text{收敛}",
       "txt": "条件收敛 · 莱布尼茨，但绝对值发散"
      },
      {
       "tex": "\\lim\\sqrt[n]{a_n}=\\rho<1",
       "txt": "根值法 · 适合 $n$ 次幂"
      }
     ]
    },
    "edge": {
     "items": [
      "比值法对幂次型失效（极限恒为 1）。",
      "交错级数必须验证单调递减，只验通项趋零不够。",
      "通项趋零只是必要条件。"
     ]
    },
    "trans": {
     "items": [
      "第 10 讲反常积分判敛。",
      "第 18 讲母题 2 幂级数的收敛域。",
      "泰勒展开的收敛半径。"
     ]
    }
   }
  },
  {
   "id": "h18m2-card",
   "mid": "h18m2",
   "kicker": "高数 18 · 级数",
   "meta": "ISSUE 11 · 数学一母题特刊",
   "title": "幂级数三件事：半径、端点、求和",
   "sub": "第 18 讲 · 母题 2 · 幂级数与傅里叶",
   "no": "36 / 36",
   "foot": "半径 → 端点 → 和函数，三步分开做",
   "fig": "",
   "blocks": {
    "orig": {
     "label": "原题 · 先看结构",
     "tex": "\\sum_{n=1}^{\\infty}\\frac{x^{n}}{n}",
     "note": "系数带 $1/n$，半径容易，端点是陷阱，和函数靠逐项求导。"
    },
    "eye": {
     "shape": "$R=\\lim\\left|\\frac{a_n}{a_{n+1}}\\right|=1$。端点代入：$x=1$ 是调和级数发散，$x=-1$ 是交错调和收敛，故收敛域 $[-1,1)$。求和：$S'=\\frac{1}{1-x}$，积分回去得 $S=-\\ln(1-x)$。",
     "tex": "S'(x)=\\sum_{n\\ge1}x^{n-1}=\\frac{1}{1-x}\\Rightarrow S=-\\ln(1-x)",
     "says": "半径、端点、和函数，三步各自独立，端点必须代值。"
    },
    "essence": {
     "p": "求和的通用套路：先凑成几何级数，再逐项求导或积分回来；端点收敛性必须单独判断，不能由半径推出。",
     "cmp": [
      {
       "tex": "R=\\lim\\left|\\frac{a_n}{a_{n+1}}\\right|",
       "txt": "半径 · 阿贝尔定理"
      },
      {
       "tex": "S'=\\frac{1}{1-x}\\Rightarrow S=-\\ln(1-x)",
       "txt": "求和 · 求导后积分回来"
      }
     ]
    },
    "solve": {
     "tex": "\\text{收敛域}\\ [-1,1),\\qquad S(x)=-\\ln(1-x)",
     "ext": [
      {
       "tex": "\\sum\\frac{x^{n}}{n!}=e^{x},\\ R=\\infty",
       "txt": "指数级数 · 半径无穷"
      },
      {
       "tex": "\\frac{a_0}{2}+\\sum\\left(a_n\\cos nx+b_n\\sin nx\\right)",
       "txt": "傅里叶 · 周期展开"
      }
     ]
    },
    "edge": {
     "items": [
      "端点必须代值，半径不管端点。",
      "逐项求导会缩小收敛域，逐项积分会扩大。",
      "和函数在端点处要单独取极限。"
     ]
    },
    "trans": {
     "items": [
      "第 6 讲泰勒展开。",
      "概率母函数与矩。",
      "微分方程的幂级数解。"
     ]
    }
   }
  }
 ]
};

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
   "foot": "几何示意取 x > 0 · 代数结论适用全体实数"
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
   }
  }
 ]
};

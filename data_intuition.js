window.DATA_INTUITION = {
 "motto": "让数学能够被看见，给直觉以理性，给符号以灵魂。",
 "cards": [
  {
   "id": "int-01",
   "kicker": "积分 01",
   "title": "直角三角形模型：把根式变成边",
   "blocks": {
    "orig": {
     "tex": "\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx",
     "note": "看到 $\\sqrt{1+x^2}$，先别背三角换元，把它放进一个直角三角形。"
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
   "fig": "<svg class=\"src-fig\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"直角三角形：高 1，底 x，斜边 u\"><line x1=\"40\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#3C4A41\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"52\" stroke=\"#3C4A41\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"52\" x2=\"268\" y2=\"150\" stroke=\"#6E7F5E\" stroke-width=\"2\"/><rect x=\"40\" y=\"150\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#B9B2A3\" stroke-width=\"1\"/><rect x=\"40\" y=\"141\" width=\"9\" height=\"9\" fill=\"none\" stroke=\"#B9B2A3\" stroke-width=\"1\" opacity=\".55\"/><text x=\"27\" y=\"108\" font-size=\"12\" fill=\"#6B6A63\">1</text><text x=\"150\" y=\"168\" font-size=\"12\" fill=\"#6B6A63\">x</text><text x=\"150\" y=\"80\" font-size=\"12\" fill=\"#6E7F5E\">u = √(1+x²)</text><text x=\"40\" y=\"188\" font-size=\"10.5\" fill=\"#A9A395\">u² − x² = 1　→　u du = x dx</text></svg>"
  }
 ]
};

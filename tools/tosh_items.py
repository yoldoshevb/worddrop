# Arsen rastasidagi buyumlar: qo'lda chizilgan SVG (240×240, pol y=216) → tosh1/it.v1.webp (atlas, tartibi ORD; tosh.v11.js dagi ITM bilan bir xil). Nur chap-yuqoridan, soya o'ng-pastda, kontur INK.
import math, re
I = "#2A1230"; n = [0]
def H(c): return [int(c[i:i+2], 16) for i in (1, 3, 5)]
def mx(a, b, t): return "#%02X%02X%02X" % tuple(round(x + (y - x) * t) for x, y in zip(H(a), H(b)))
def lt(c, t=.3): return mx(c, "#FFF6DC", t)
def dk(c, t=.3): return mx(c, "#3A1746", t)
def p(d, f="none", s=None, w=0, x=""): return f'<path d="{d}" fill="{f}"' + (f' stroke="{s}" stroke-width="{w}"' if s else "") + f' {x}/>'
def ln(d, w=3, c=I, x=""): return p(d, "none", c, w, x)
def el(a, b, rx, ry, f="none", s=None, w=0, x=""): return f'<ellipse cx="{a}" cy="{b}" rx="{rx}" ry="{ry}" fill="{f}"' + (f' stroke="{s}" stroke-width="{w}"' if s else "") + f' {x}/>'
def sh(d, f, inner="", w=5.5):
    "shakl: rang, ichidagi soya va naqsh (qirqilgan), ustidan kontur"
    n[0] += 1; k = f"c{n[0]}"
    return f'<clipPath id="{k}"><path d="{d}"/></clipPath>{p(d, f)}<g clip-path="url(#{k})">{inner}</g>{ln(d, w)}'
def fl(a=120, b=214, rx=78, ry=9): return el(a, b, rx, ry, I, x='opacity=".28"')
def g(s, t): return f'<g transform="{t}">{s}</g>'
def elp(a, b, rx, ry): return f"M{a-rx} {b}A{rx} {ry} 0 1 1 {a+rx} {b}A{rx} {ry} 0 1 1 {a-rx} {b}Z"
IT = {}
def item(f): IT[f.__name__.strip("_")] = f; return f

@item
def san():
    br, cr = "#F6DDA6", "#B9713A"; o = fl(122, 208, 92, 10)
    bot = "M24 176C60 186 170 184 216 160L216 184C172 206 62 208 26 198Q22 188 24 176Z"
    o += sh(bot, br, p("M20 190C70 202 170 200 220 176V210H20Z", dk(br, .2)) + "".join(el(a, b, 3, 2, dk(br, .22)) for a, b in [(52, 187), (84, 190), (118, 187), (150, 186), (182, 176), (66, 194)]))
    ham = "M22 166Q34 184 50 172Q62 188 80 174Q94 190 112 174Q128 188 146 170Q162 182 176 164Q194 172 218 150L216 138L24 154Z"
    o += sh(ham, "#EF8E86", p("M20 172Q34 178 50 168Q64 182 80 168Q96 184 112 168Q128 180 146 164Q162 176 176 158Q194 166 222 144V190H20Z", "#C65A62") + ln("M40 160Q70 168 100 162", 3, "#FFC4B8"), 5)
    o += sh("M26 150L214 132L210 146L176 152L160 172L140 156L78 160L58 178L44 162L24 164Z", "#FFC93B", p("M140 156L160 172L176 152L168 150L158 160Z", "#E39A1C") + p("M44 162L58 178L78 160L68 160L57 168Z", "#E39A1C") + ln("M34 153L200 137", 3, "#FFE89A"), 5)
    for a, b in [(62, 146), (112, 143), (164, 137)]:
        o += sh(f"M{a-28} {b+2}C{a-28} {b-9} {a+28} {b-13} {a+28} {b-3}C{a+28} {b+9} {a-28} {b+13} {a-28} {b+2}Z", "#E5402F", p(f"M{a-30} {b+5}Q{a} {b+9} {a+30} {b-1}V{b+16}H{a-30}Z", "#A92438") + ln(f"M{a-19} {b-2}Q{a-4} {b-6} {a+8} {b-7}", 3, "#FF9A7E"), 4.5)
    let = "M16 134Q22 150 36 142Q46 156 60 143Q74 158 88 142Q104 156 118 140Q134 152 146 136Q160 148 174 131Q190 142 200 126Q214 130 224 112L214 104L26 122Z"
    o += sh(let, "#6DBB45", p("M14 140Q28 144 36 135Q48 149 60 136Q74 150 88 135Q104 149 118 133Q134 145 146 129Q160 141 174 124Q190 135 200 119Q214 123 228 104V170H14Z", "#35803C") + "".join(ln(f"M{a} {b}q2 7 -1 12", 2.6, "#B8E27A") for a, b in [(48, 126), (76, 125), (104, 123), (132, 120), (160, 116), (187, 111)]), 5)
    o += sh("M24 104C64 118 172 114 216 92L216 114C172 134 62 136 26 128Q20 116 24 104Z", br, p("M18 122C70 132 170 128 222 104V140H18Z", dk(br, .2)) + "".join(el(a, b, 3, 2, dk(br, .22)) for a, b in [(48, 116), (76, 119), (104, 117), (136, 116), (166, 111), (192, 105)]))
    o += sh("M24 104Q18 98 26 92L110 40Q126 30 142 40L212 82Q222 90 214 94C172 114 64 118 24 104Z", lt(br, .35), p("M24 92L110 38Q126 28 142 38L214 82L206 92L138 51Q126 44 114 52L36 102Z", cr) + p("M112 38Q126 30 142 40L214 82L210 88L140 45Q126 37 114 44Z", lt(cr, .3)) + p("M70 104C120 108 170 102 206 90L216 92V110H60Z", dk(br, .1)) + "".join(el(a, b, 4, 2, mx(br, cr, .35)) for a, b in [(96, 82), (128, 70), (150, 88), (112, 97), (76, 96), (170, 80)]))
    o += ln("M126 76L132 18", 8) + ln("M126 76L132 18", 3.4, "#F1D29A") + sh(elp(130, 40, 16, 13), "#8DAA3A", el(136, 46, 15, 11, "#5C7A2B") + el(124, 35, 4, 3, "#E4F0A0"), 4.5) + el(131, 28, 5, 3, "#D8432F")
    return o

@item
def bor():
    o = fl(122, 210, 84, 10)
    def st(a, top, c, w=15, tilt=0, worn=0):
        s = sh(f"M{a-w} {top}L{a-w} 170H{a+w}L{a+w} {top+(8 if worn else 0)}A{w} 6 0 0 0 {a-w} {top}Z", c, p(f"M{a+w*.25} {top-10}H{a+w+4}V180H{a+w*.25}Z", dk(c, .26)) + p(f"M{a-w*.72} {top+8}H{a-w*.38}V180H{a-w*.72}Z", lt(c, .7)), 5)
        return g(s + (el(a, top + (3 if worn else 0), w, 6.5, lt(c, .55), I, 4.6, f'transform="rotate({12 if worn else 0} {a} {top})"')), f"rotate({tilt} {a} 170)")
    o += st(80, 62, "#F59AB4", tilt=-7) + st(160, 54, "#7CC8E8", tilt=8, worn=1) + st(108, 40, "#FFFBEF", tilt=-2, worn=1) + st(136, 74, "#FFD45C", tilt=3)
    o += p("M56 122L184 122L176 110L64 110Z", dk("#C98F4E", .45), I, 4.5)
    o += st(96, 84, "#A8D66B", tilt=-4) + st(146, 96, "#FFFBEF", tilt=5)
    c = "#E8A94F"
    o += sh("M50 122H190L183 206Q182 211 177 211H63Q58 211 57 206Z", c, p("M150 118H196V216H142Z", dk(c, .24)) + p("M54 128H64L70 206H60Z", lt(c, .5)) + p("M50 122H190V131H50Z", dk(c, .16)))
    o += sh("M66 146H174L170 192H70Z", "#FFF6E0", p("M150 140H180V200H146Z", "#E6D2B4") + ln("M84 172Q94 152 104 166T122 164T140 162T156 166", 6, "#3F86C6"), 4.4)
    lie = sh("M-34 -11H30Q38 -11 38 0T30 11H-34Z", "#FFFBEF", p("M-40 2H40V14H-40Z", "#C9BFD0") + p("M-30 -7H28V-4H-30Z", "#FFFFFF"), 5) + el(-34, 0, 5.5, 11, "#FFFFFF", I, 4.4)
    return o + g(lie, "translate(182 200) rotate(-10)") + "".join(el(a, b, r, r * .7, "#FFFBEF") for a, b, r in [(136, 214, 3), (144, 218, 2), (128, 219, 1.8)])

@item
def shm():
    c = "#C98B4E"; o = fl(120, 212, 82, 11)
    o += "".join(ln(d, w + 7) + ln(d, w, "#DDF3F5") for d, w in [("M112 52C96 34 112 14 138 20C160 25 156 46 142 44C133 42 135 32 143 33", 7), ("M128 54C150 48 172 58 196 46C214 36 206 18 194 22C186 25 189 34 196 33", 6), ("M104 54C82 52 64 58 48 46C38 38 44 28 52 32", 5)])
    o += g(sh("M-13 0Q0 -13 15 -2Q2 12 -13 0Z", "#7DB648", p("M-14 0Q2 -1 16 -2Q2 14 -13 0Z", "#4A8A3A"), 4) + ln("M-13 0L8 -1", 2.4), "translate(214 74) rotate(28)")
    o += sh("M88 74C78 62 84 46 96 54C102 44 114 46 120 54C128 44 140 46 144 55C158 48 164 62 152 74Z", c, p("M126 44H170V80H132Z", dk(c, .3)) + ln("M104 58L108 74M124 58L122 74M142 60L136 74", 3, dk(c, .55)))
    body = "M90 84C54 96 28 134 34 172C38 202 62 212 120 212C178 212 204 202 207 172C210 132 186 96 150 84Z"
    o += sh(body, c, p("M150 80C178 116 176 176 118 216H220V80Z", dk(c, .27)) + p("M84 92C60 108 42 136 46 166C50 144 66 116 96 94Z", lt(c, .45)) + ln("M104 88Q96 108 82 122M122 88Q122 112 116 128M140 88Q150 106 160 116", 3.6, dk(c, .5)) + ln("M52 190Q84 204 120 203", 3.4, dk(c, .4)))
    o += g(sh("M-25 -20L23 -23L26 20L-22 24Z", "#5E8F9A", p("M4 -30H34V34H-4Z", dk("#5E8F9A", .22)), 4.4) + "".join(ln(d, 3, "#FFF1CE") for d in ["M-32 -11L-20 -13", "M-31 9L-19 8", "M30 -12L18 -11", "M32 9L20 8", "M-8 -29L-8 -17", "M10 -30L10 -18", "M-9 30L-9 18", "M11 28L11 16"]), "translate(106 160) rotate(-6)")
    r = "#F2D79C"
    o += ln("M84 80Q120 92 156 79", 17) + ln("M84 80Q120 92 156 79", 10, r) + "".join(ln(f"M{a} {b}l6 -8", 2.4, dk(r, .45)) for a, b in [(90, 87), (102, 90), (114, 91), (126, 91), (138, 89), (149, 86)])
    o += ln("M146 84C168 92 166 112 156 126M150 82C176 84 186 98 182 114", 12) + ln("M146 84C168 92 166 112 156 126M150 82C176 84 186 98 182 114", 6, r) + el(148, 83, 9, 8, r, I, 4.5)
    return o

@item
def wedge():
    c = "#D79A55"; o = fl(126, 206, 96, 11)
    o += sh("M24 188L180 76L214 92L62 200Z", lt(c, .28), p("M120 118L180 76L214 92L150 138Z", lt(c, .5)) + "".join(ln(d, 2.8, dk(c, .25)) for d in ["M46 184L188 84", "M56 192L202 90", "M70 172Q104 142 130 130"]))
    o += sh("M180 76L214 92L216 190L184 204Z", dk(c, .34), "".join(ln(f"M{190} {b}Q200 {b+6} 212 {b+2}", 2.4, dk(c, .55)) for b in (104, 122, 140, 158, 176)))
    o += sh("M24 188Q20 200 34 203L184 204L180 76Z", c, p("M20 196L190 186V210H20Z", dk(c, .18)) + "".join(ln(d, 2.8, dk(c, .34)) for d in ["M58 192Q110 176 180 170", "M92 164Q128 150 180 146", "M128 132Q152 118 180 114", "M60 199Q120 190 182 191"]) + ln("M142 150a13 8 -10 1 0 1 0M142 156a5 3 0 1 0 1 0", 2.8, dk(c, .4)))
    return o + ln("M36 180L58 164", 5, "#FFF0CC")

@item
def freeze():
    a, b, c = "#D9F4FB", "#93D3EC", "#5AA4D4"; o = fl(122, 212, 86, 11)
    o += p("M30 206Q24 196 44 196H196Q222 198 212 208Q190 218 120 217T30 206Z", "#C5ECF7", I, 4.6)
    o += sh("M38 78L122 100V206L46 188Q40 186 40 180Z", b, p("M38 78L122 100V122L38 98Z", "#B9E6F4") + p("M52 104L66 108V176L52 172Z", a))
    o += sh("M122 100L204 76L202 178Q202 184 196 186L122 206Z", c, p("M178 80L206 72V190L178 196Z", "#4186BC"))
    o += sh("M38 78Q38 74 44 72L116 48Q122 46 128 48L198 70Q204 73 204 76L122 100Z", a, p("M60 76L118 56L146 64L84 84Z", "#FFFFFF"))
    f = "M120 192C88 190 74 168 84 144C90 130 100 126 100 106C116 112 120 126 119 136C126 126 126 108 120 90C150 104 168 138 160 164C155 182 140 192 120 192Z"
    o += g(sh(f, "#F4702E", p("M150 100C168 140 160 184 118 194H180V90Z", "#D0432C") + p("M120 188C100 187 92 172 100 158C105 150 112 148 114 138C124 146 128 154 127 162C132 158 134 152 133 146C146 160 146 186 120 188Z", "#FFC93B") + p("M120 186C110 185 108 176 114 168C124 172 130 180 120 186Z", "#FFF3B8"), 5), "translate(6 4) scale(.94)")
    o += p("M46 100L70 107L58 186L46 183Z", "#FFFFFF", x='opacity=".55"') + p("M80 110L88 112L78 190L70 188Z", "#FFFFFF", x='opacity=".5"') + p("M180 92L192 88L186 176L176 179Z", "#FFFFFF", x='opacity=".35"')
    o += p("M38 78L122 100L204 76", "none", "#FFFFFF", 3, 'transform="translate(0 5)" opacity=".9"')
    for q, r, s in [(60, 40, 1), (196, 42, .8), (222, 122, .7)]:
        o += g("".join(ln(f"M0 0L{12*math.cos(i*math.pi/3):.1f} {12*math.sin(i*math.pi/3):.1f}", 7) for i in range(6)) + "".join(ln(f"M0 0L{12*math.cos(i*math.pi/3):.1f} {12*math.sin(i*math.pi/3):.1f}", 3, "#EAFBFF") for i in range(6)), f"translate({q} {r}) scale({s})")
    return o

@item
def boost():
    c = "#FFF4DE"; bl = "#2F6FB0"; o = fl(116, 212, 78, 11)
    hd = "M166 98C214 84 228 112 216 144C206 172 180 180 158 176"
    o += ln(hd, 28) + ln(hd, 17, c) + ln("M174 102C202 96 214 112 208 136", 5, "#FFFFFF") + ln("M214 146C204 170 182 176 162 172", 6, dk(c, .22))
    o += sh("M40 78C42 130 46 172 58 198Q62 211 78 211H142Q158 211 162 198C174 172 178 130 180 78Z", c, p("M140 70C146 130 136 180 112 216H190V70Z", dk(c, .2)) + p("M50 92C52 134 58 172 66 194L76 194C68 164 64 124 63 94Z", "#FFFFFF") + p("M36 190Q110 210 184 190V220H36Z", bl) + p("M130 200Q160 198 184 190V220H124Z", dk(bl, .3)))
    o += f'<text x="108" y="166" font-family="Grandstander" font-weight="900" font-size="60" text-anchor="middle" fill="#D8432F" stroke="{I}" stroke-width="9" paint-order="stroke" stroke-linejoin="round" transform="rotate(-5 108 150)">2×</text>'
    o += el(110, 78, 70, 20, bl, I, 5.5) + el(110, 79, 58, 14, "#5A2E1E", I, 4) + p("M54 82A58 14 0 0 0 166 82A60 11 0 0 1 54 82Z", "#8A4A2A") + el(94, 76, 18, 4, "#C98652") + ln("M46 72Q60 62 92 60", 4, "#8CC0EC")
    for d in ["M84 56C70 42 92 34 82 14", "M114 54C100 38 124 30 112 8", "M142 57C130 44 150 36 142 20"]: o += ln(d, 13) + ln(d, 6.5, "#FFFDF4")
    return o

@item
def boots():
    c = "#A65A32"; o = fl(124, 212, 98, 11)
    def bt(s=0):
        k = dk(c, s); q = p("M20 196H34V210H20Z", I)
        q += sh("M22 184L148 186Q160 188 158 200Q157 210 148 210H70L64 202H52L48 210H26Q18 210 19 200Z", "#5B3A34", p("M10 200H170V216H10Z", "#38202E") + "".join(ln(f"M{a} 202V212", 3.4) for a in range(80, 154, 13)))
        q += sh("M30 40C28 84 36 116 26 152Q18 176 24 187H146Q158 184 154 168C148 148 116 142 100 128C92 110 94 72 96 38Z", k, p("M22 150Q46 176 156 172V192H14Z", dk(k, .24)) + p("M80 30H112V120L132 150H104C82 128 78 80 80 30Z", dk(k, .24)) + p("M40 52C38 90 46 118 38 152L46 154C54 120 50 90 52 52Z", lt(k, .4)) + p("M112 150Q132 154 144 168Q124 164 108 160Z", lt(k, .4)) + ln("M26 150Q44 146 58 156Q66 172 62 188M104 188Q96 168 110 148", 3.2) + ln("M30 156Q44 152 53 160Q60 172 57 184", 1.8, lt(k, .5), 'stroke-dasharray="4 4"'))
        q += sh("M26 32Q62 44 100 30Q106 44 100 54Q62 66 28 56Q22 44 26 32Z", "#F0DDB8", p("M66 26H112V66H70Z", "#CDB28A") + "".join(ln(f"M{a} {b}l3 8", 2.6, "#B8976A") for a, b in [(36, 42), (50, 46), (64, 46), (78, 44), (90, 42)]), 5)
        for i in range(4):
            y = 74 + i * 17; e = i * 3.5; q += ln(f"M{66+e} {y}L{98+e*1.6} {y+9}M{98+e*1.6} {y-3}L{66+e} {y+13}", 8) + ln(f"M{66+e} {y}L{98+e*1.6} {y+9}M{98+e*1.6} {y-3}L{66+e} {y+13}", 3.6, "#FFE9B0")
        return q + ln("M86 72C108 58 122 74 100 78M88 74C70 60 62 78 82 80", 7.5) + ln("M86 72C108 58 122 74 100 78M88 74C70 60 62 78 82 80", 3.4, "#FFE9B0")
    return o + g(bt(.2), "translate(74 -14) scale(.96)") + g(bt(), "translate(6 4)")

@item
def kettle():
    c = "#2E8C94"; o = fl(116, 212, 88, 11)
    o += ln("M58 96C40 26 186 22 170 96", 15) + ln("M58 96C40 26 186 22 170 96", 7, "#6C7286") + ln("M78 47Q114 26 150 46", 25) + ln("M78 47Q114 26 150 46", 16, "#A8633A") + ln("M84 42Q114 26 142 39", 4, "#E0A06A")
    o += sh("M170 158C196 154 192 116 210 98L200 88Q196 80 206 76L230 84Q236 90 230 96C218 116 226 184 168 186Z", dk(c, .12), p("M176 186C222 180 214 122 232 96L240 100V196H176Z", dk(c, .4)) + ln("M184 160C202 150 200 122 212 104", 5, lt(c, .45))) + g(el(0, 0, 14, 6, "#16343F", I, 4.5), "translate(216 85) rotate(14)")
    o += sh("M114 74C52 74 22 122 26 162C28 192 44 208 64 211H164C184 208 200 192 202 162C206 122 176 74 114 74Z", c, p("M150 70C182 120 176 180 110 216H220V70Z", dk(c, .27)) + p("M66 98C44 116 36 142 40 166L54 164C52 138 62 116 84 100Z", lt(c, .62)) + p("M50 176Q52 184 58 190L66 184Q60 180 58 172Z", lt(c, .62)) + p("M24 194Q114 216 206 190V220H24Z", "#33233F", x='opacity=".55"') + ln("M190 128Q196 158 184 178", 4, lt(c, .25)))
    o += sh("M66 88Q114 62 162 88Q160 100 114 101T66 88Z", lt(c, .12), p("M120 70H170V104H128Z", dk(c, .2)) + ln("M78 86Q98 76 116 76", 4, lt(c, .7)), 5) + sh(elp(114, 66, 13, 11), "#F6B93B", p("M114 52H132V80H118Z", "#D0801E") + el(109, 62, 4, 3, "#FFF0B0"), 4.8)
    return o + "".join(sh(elp(a, 96, 8, 9), "#6C7286", el(a - 2, 93, 3, 3, "#C6CBD8"), 4) for a in (56, 172))

@item
def rope():
    c = "#E0B36C"; o = fl(116, 208, 98, 13)
    def loop(a, b, rx, ry):
        q = el(a, b, rx, ry, "none", I, 25) + el(a, b, rx, ry, "none", c, 15) + p(f"M{a-rx} {b}A{rx} {ry} 0 0 0 {a+rx} {b}", "none", dk(c, .2), 6, 'transform="translate(0 4)"')
        for i in range(int(rx * .62)):
            t = i / int(rx * .62) * 2 * math.pi; q += ln(f"M{a+(rx-7)*math.cos(t):.1f} {b+(ry-7)*math.sin(t):.1f}L{a+(rx+7)*math.cos(t+.12):.1f} {b+(ry+7)*math.sin(t+.12):.1f}", 2.8, dk(c, .52))
        return q
    o += loop(114, 178, 88, 24) + loop(116, 158, 82, 22) + loop(112, 138, 78, 21) + loop(116, 118, 72, 19) + el(116, 113, 58, 11, "#3A1E3C", I, 4)
    e = "M178 116C214 106 226 138 212 172C206 188 212 200 226 207"
    o += ln(e, 25) + ln(e, 15, c) + "".join(ln(f"M{a} {b}{d}", 2.8, dk(c, .5)) for a, b, d in [(188, 110, "l4 12"), (204, 116, "l-5 11"), (214, 132, "l-12 5"), (216, 152, "l-14 0"), (212, 170, "l-13 -4"), (207, 188, "l12 -3")])
    kn = ln("M40 120C28 140 30 170 38 198", 26) + ln("M40 120C28 140 30 170 38 198", 16, lt(c, .1)) + "".join(ln(f"M{a} {b}l13 6", 2.8, dk(c, .5)) for a, b in [(28, 132), (25, 148), (25, 164), (27, 180)])
    return o + kn + sh("M22 134Q36 128 50 136L48 154Q36 148 22 152Z", "#D8432F", p("M36 126H56V160H38Z", "#A92438"), 4.6) + "".join(ln(d, 7) + ln(d, 3, c) for d in ["M32 200L26 216", "M39 202V218", "M46 200L52 215"])

@item
def lamp():
    r = "#D8432F"; m = "#8D94A8"; o = fl(120, 212, 66, 10)
    o += el(120, 128, 104, 92, "#FFD668", x='opacity=".28"') + el(120, 128, 76, 68, "#FFE79A", x='opacity=".34"')
    o += ln("M68 86C48 10 192 10 172 86", 10) + ln("M68 86C48 10 192 10 172 86", 4, "#C6CBD8") + ln("M102 32Q120 26 138 32", 14) + ln("M102 32Q120 26 138 32", 7, "#A8633A")
    for x in (64, 176): o += ln(f"M{x} 84V178", 15) + ln(f"M{x} 84V178", 7, m) + ln(f"M{x-2} 88V174", 2.4, "#E3E7F0")
    o += sh("M92 92C68 118 72 154 90 172H150C168 154 172 118 148 92Z", "#FFE9A0", p("M146 88C162 120 156 160 132 176H176V88Z", "#F4BE52") + p("M120 168C98 166 96 148 106 134C113 124 116 118 116 106C134 118 146 138 141 153C138 163 130 168 120 168Z", "#F4702E") + p("M120 168C106 166 106 154 113 146C118 140 120 136 120 130C132 142 136 164 120 168Z", "#FFFBE0") + p("M90 104C78 124 80 146 92 162L100 160C90 144 90 124 100 104Z", "#FFFFFF"))
    o += "".join(ln(d, 3.6) for d in ["M82 118Q120 128 158 118", "M80 146Q120 157 160 146"])
    o += sh("M88 94L98 70H142L152 94Q120 104 88 94Z", r, p("M124 66H160V104H130Z", "#A92438") + ln("M100 90L106 76", 4, "#FF9A7E")) + sh("M104 70L108 54H132L136 70Z", m, p("M122 50H140V74H124Z", dk(m, .35))) + el(120, 54, 17, 5.5, lt(m, .4), I, 4.6)
    o += sh("M80 172Q120 184 160 172L172 194Q176 208 164 211H76Q64 208 68 194Z", r, p("M130 168H184V216H126Q140 196 130 168Z", "#A92438") + ln("M84 184Q78 194 80 202", 5, "#FF9A7E")) + ln("M70 196Q120 208 170 196", 3.2)
    return o + sh(elp(178, 190, 11, 11), "#F6B93B", p("M178 176H194V204H180Z", "#D0801E"), 4.6)

@item
def note():
    c = "#8C3B4A"; pg = "#FFF3D6"; o = fl(124, 210, 92, 11)
    o += sh("M62 206L200 186L212 172L206 160L56 186Z", pg, "".join(ln(f"M60 {202-i*5}L208 {182-i*5}", 2, "#B79C7E") for i in range(5))) + sh("M40 60L56 188Q56 208 66 209L202 188L200 180L68 200Q60 198 60 186Z", dk(c, .35))
    o += sh("M40 62Q38 52 48 50L170 28Q180 26 182 36L206 160Q208 170 198 172L68 194Q58 194 56 186Z", c, p("M150 20C176 90 170 150 60 200H220V20Z", dk(c, .25)) + p("M40 60L62 56L84 190L58 196Z", dk(c, .42)) + ln("M66 58L87 186", 2.6, lt(c, .4), 'stroke-dasharray="7 6"') + ln("M90 56L164 43", 5, lt(c, .5)))
    o += g(sh("M-38 -25H38V25H-38Z", pg, p("M10 -30H44V30H4Z", "#E6D0A8") + ln("M-25 -8H22M-25 7H8", 5, "#4A5B8C"), 4.4), "translate(136 98) rotate(-10)")
    b = "M176 28L200 166"; o += ln("M168 30L192 168", 17) + ln("M168 30L192 168", 9, "#2E3A62") + sh("M172 92L196 88L200 110L176 114Z", "#F6B93B", p("M188 84H204V116H190Z", "#D0801E"), 4.4)
    o += sh("M106 192L122 189L126 214L118 208L110 216Z", "#D8432F", "", 4)
    pen = sh("M-70 -9H52L78 0L52 9H-70Z", "#F6B93B", p("M-74 1H52V12H-74Z", "#D0801E") + p("M52 -12L80 0L52 12Z", "#F3DDB4") + p("M66 -6L82 0L66 6Z", I), 4.8) + sh("M-84 -9H-68V9H-84Q-92 0 -84 -9Z", "#F08A92", "", 4.6) + ln("M-68 -9V9M-60 -9V9", 3)
    return o + g(pen, "translate(148 150) rotate(-38)")

# --- bosh kiyimlar: tagidagi yog'och bosh qolipida turadi ---
def pole(y=150, w=46):
    c = "#C98B4E"; return fl(120, 212, 52, 8) + sh("M76 212Q78 200 104 198H136Q162 200 164 212Z", c, p("M124 194H170V216H130Z", dk(c, .28))) + sh(f"M109 {y}H131V200H109Z", c, p(f"M121 {y}H136V204H121Z", dk(c, .3))) + sh(f"M{120-w} {y-14}C{120-w} {y+20} {120+w} {y+20} {120+w} {y-14}Z", c, p(f"M124 {y-20}H{124+w}V{y+20}H112Q136 {y+4} 124 {y-20}Z", dk(c, .28)))

@item
def doppi():
    c = "#231B3D"; w = "#FFFDF4"; o = pole(152, 62)
    def pep(t, s): return g(p("M-3 27C-22 27 -28 8 -18 -8C-10 -21 6 -30 24 -26C16 -21 12 -14 14 -4C17 10 15 27 -3 27Z", w) + p("M-4 19C-16 19 -19 7 -12 -4C-6 -13 2 -18 10 -19C5 -13 5 -6 6 2C8 12 5 19 -4 19Z", c) + p("M-4 13C-10 13 -11 6 -7 0C-4 -5 -1 -7 1 -8C0 -3 0 1 1 5C1 10 0 13 -4 13Z", w) + "".join(el(a, b, 2.4, 2.4, w) for a, b in [(-31, 12), (-29, -4), (-20, -19), (-5, -30), (24, 6), (22, 20)]), t)
    d = "M38 150C34 116 40 78 60 62C80 48 104 44 118 38C138 44 166 48 184 62C202 78 206 116 202 150C170 172 72 172 38 150Z"
    o += sh(d, c, p("M118 38C132 74 138 112 136 170H214V30Z", "#15102A") + p("M118 38C94 46 74 54 62 66C50 80 46 100 46 122C54 92 74 66 118 38Z", "#5A4E8C") + pep("translate(88 100) scale(1.12) rotate(-6)", 1) + pep("translate(170 100) scale(.86 1.08) rotate(6)", 1) + ln("M118 38C132 74 138 112 136 166", 5, "#6A5E9C") + p("M34 128C74 150 168 150 206 128V180H34Z", "#1B1433") + ln("M36 129Q120 154 204 129", 3.4, w) + "".join(ln(f"M{46+i*18.4} {b}q9.2 -15 18.4 {e}", 3.8, w) + el(55 + i * 18.4, b + 2, 2.7, 2.7, w) for i, b, e in [(0, 153, 4), (1, 157, 2), (2, 159, 1), (3, 160, 0), (4, 160, -1), (5, 159, -2), (6, 157, -4), (7, 153, -5)]))
    return o

@item
def kepka():
    c = "#8C7258"; o = pole(150, 58)
    o += sh("M36 142C22 112 38 74 84 58C136 42 190 58 206 98C214 122 204 142 192 150C146 164 78 164 36 142Z", c, "".join(ln(f"M{a} 30L{a+60} 170", 5, dk(c, .16)) for a in range(-20, 230, 22)) + "".join(ln(f"M{a} 30L{a-60} 170", 3, lt(c, .24)) for a in range(20, 290, 22)) + p("M160 50C196 90 190 130 120 166H220V50Z", dk(c, .3), x='opacity=".55"') + p("M48 104C52 82 72 70 98 64C74 78 62 92 58 114Z", lt(c, .5)) + ln("M118 52C100 80 96 120 104 158M118 52C160 72 178 110 176 156M118 52C76 62 48 92 40 128", 3.4))
    o += sh("M94 146C130 134 176 134 200 144C226 154 238 168 230 176C200 170 150 172 112 182C96 176 86 158 94 146Z", dk(c, .16), p("M90 166C130 158 200 156 240 174V190H90Z", dk(c, .42)) + ln("M112 152Q152 142 190 150", 4, lt(c, .35)) + ln("M108 170Q160 156 222 168", 2.4, lt(c, .3), 'stroke-dasharray="6 5"'))
    return o + sh(elp(118, 52, 11, 7), c, el(115, 50, 4, 2.4, lt(c, .5)), 4.6)

@item
def straw():
    c = "#F2C75E"; d = "#B9782E"; o = pole(146, 40)
    br = "M8 146C2 128 60 112 120 112S238 128 232 146C226 162 186 172 120 172S14 164 8 146Z"
    o += sh(br, c, p("M4 152C60 178 180 178 236 152V180H4Z", d) + p("M120 104H240V150C200 164 160 160 120 160Z", dk(c, .12)) + "".join(el(120, 142, 62 + i * 12, 14 + i * 4.4, "none", dk(c, .28), 2) for i in range(5)) + "".join(ln(f"M{120+58*math.cos(t):.0f} {142+12*math.sin(t):.0f}L{120+118*math.cos(t+.07):.0f} {142+34*math.sin(t+.07):.0f}", 2, dk(c, .26)) for t in [i * math.pi / 15 for i in range(30)]) + p("M20 140C40 124 70 118 92 116L74 126Q44 132 26 146Z", lt(c, .6)))
    cr = "M62 140C58 98 66 60 96 52Q120 46 146 52C176 60 182 98 178 140C160 154 80 154 62 140Z"
    o += sh(cr, c, "".join(ln(f"M50 {b}Q120 {b+16} 190 {b}", 2.2, dk(c, .28)) for b in range(56, 124, 9)) + "".join(ln(f"M{a} 40Q{a+(a-120)*.18:.0f} 90 {a+(a-120)*.12:.0f} 150", 1.8, dk(c, .22)) for a in range(66, 180, 10)) + p("M140 44C168 80 160 130 130 160H196V44Z", d, x='opacity=".42"') + p("M78 74C70 88 70 104 71 112L82 114C81 98 84 82 94 68Z", lt(c, .7)) + p("M50 116Q120 138 190 116V146Q120 168 50 146Z", "#D8432F") + p("M138 128Q170 126 190 116V146Q160 158 130 158Z", "#A92438") + ln("M50 116Q120 138 190 116", 3.4) + ln("M66 128Q84 134 104 136", 3.4, "#FF9A7E"))
    return o + p("M100 54Q120 66 144 54", "none", I, 4)

@item
def wrap():
    c = "#FFF0D0"; a = "#D9573B"; o = pole(150, 56)
    o += sh("M58 120C40 130 34 156 38 184C40 204 34 212 30 216Q50 222 70 214C74 190 72 160 84 146Z", c, p("M58 120C58 160 60 190 56 222H90V120Z", dk(c, .2)) + p("M28 186H84V194H28Z", a) + p("M28 200H84V205H28Z", a) + ln("M52 140Q48 166 50 180", 3, dk(c, .4)))
    o += sh("M34 138C22 96 52 46 116 40C182 36 218 84 206 138C180 164 66 166 34 138Z", c, p("M160 40C196 90 180 140 120 168H222V40Z", dk(c, .16)))
    for q, f in [("M34 138C40 96 100 62 200 84C214 98 212 114 208 126C130 92 74 112 50 150Z", c), ("M46 146C80 108 140 96 208 120L204 142C150 122 100 130 74 156Z", c), ("M44 92C70 58 130 40 178 58L196 78C130 62 74 80 38 116Z", c), ("M66 62C100 40 146 40 168 52C130 46 90 56 58 78Z", c)]:
        o += sh(q, f, p(q, dk(c, .2), x='transform="translate(8 13)"') + ln(q.split("L")[0], 9, a, 'transform="translate(2 11)" opacity=".95"') + ln(q.split("L")[0], 3, "#FFFFFF", 'transform="translate(2 4)"'), 4.6)
    return o + sh("M128 66L146 78L144 98L126 108L110 96L110 76Z", "#F6B93B", p("M128 60H150V112H130Z", "#D0801E"), 4.8) + sh(elp(127, 87, 11, 13), "#2C9FB0", p("M128 70H142V104H130Z", "#17657C") + el(123, 82, 3.6, 4.4, "#E2FBFF"), 4)

def fluff(q, f, sz=11, lean=.75, inner=()):
    "mo'yna: yopiq chiziq bo'ylab bir tomonga yotgan tutamlar; inner — ichidagi qisqa tolalar"
    N = len(q); cx = sum(a for a, b in q) / N; cy = sum(b for a, b in q) / N; d = f"M{q[0][0]:.1f} {q[0][1]:.1f}"
    for i in range(N):
        (a, b), (c, e) = q[i], q[(i + 1) % N]; L = math.hypot(c - a, e - b) or 1; nx, ny = (e - b) / L, -(c - a) / L
        if nx * ((a + c) / 2 - cx) + ny * ((b + e) / 2 - cy) < 0: nx, ny = -nx, -ny
        z = sz * (1 + (.35 if i % 3 == 1 else -.15 if i % 3 == 2 else 0)); tx, ty = a + (c - a) * lean + nx * z, b + (e - b) * lean + ny * z
        d += f"Q{a + nx*z*.75:.1f} {b + ny*z*.75:.1f} {tx:.1f} {ty:.1f}Q{c + nx*z*.12:.1f} {e + ny*z*.12:.1f} {c:.1f} {e:.1f}"
    return sh(d + "Z", f, p(d + "Z", dk(f, .2), x='transform="translate(4 21)"') + "".join(ln(z, 3, k) for z, k in inner), 5)
def ring(a, b, rx, ry, k, rot=0): return [(a + rx * math.cos(i / k * 2 * math.pi) * math.cos(rot) - ry * math.sin(i / k * 2 * math.pi) * math.sin(rot), b + rx * math.cos(i / k * 2 * math.pi) * math.sin(rot) + ry * math.sin(i / k * 2 * math.pi) * math.cos(rot)) for i in range(k)]
@item
def fur():
    c = "#9A5F3A"; f = "#F5E6CB"; o = pole(152, 54)
    w, k = "#FFFFFF", dk(f, .34); flap = [("M-6 -26q8 8 6 18", k), ("M6 -10q4 10 -2 18", w), ("M-10 0q8 8 4 18", w), ("M4 14q2 8 -4 14", k)]
    for a, m in ((44, 1), (196, -1)): o += g(fluff(ring(0, 0, 17, 34, 15), f, 10, .75, flap), f"translate({a} 162) scale({m} 1) rotate(8)")
    o += "".join(ln(d, 8) + ln(d, 3.6, c) for d in ["M44 198Q40 210 48 220", "M196 198Q202 208 194 220"])
    o += sh("M52 122C44 74 74 42 120 40C168 42 196 74 188 122Z", c, p("M146 40C176 74 170 110 140 130H200V40Z", dk(c, .28)) + p("M70 92C74 68 92 54 112 50C96 64 86 78 82 100Z", lt(c, .45)) + ln("M120 40Q112 82 116 128M120 40C152 60 164 96 160 126M120 40C88 60 76 94 78 126", 3.4) + ln("M124 46Q117 84 121 126", 1.9, lt(c, .55), 'stroke-dasharray="6 5"'))
    top = [(38 + i * 16.4, 112 + 9 * math.sin(i / 10 * math.pi)) for i in range(11)]; low = [(206 - i * 15.4, 148 + 9 * math.sin(i / 11 * math.pi)) for i in range(12)]
    o += fluff(top + low, f, 12, .8, [(f"M{x} {y}q{e} 9 {e*.6:.0f} 19", c1) for x, y, e, c1 in [(52, 122, -6, w), (70, 132, 6, k), (88, 124, -5, w), (106, 136, 6, k), (122, 126, 5, w), (140, 136, 7, k), (158, 124, 6, w), (176, 132, 7, k), (190, 122, 6, w)]])
    return o + sh(elp(120, 40, 10, 7), dk(c, .1), "", 4.4)

@item
def gogl():
    s = "#7A4630"; m = "#D8A83E"; o = pole(168, 40)
    o += ln("M34 118C36 60 204 60 206 118", 34) + ln("M34 118C36 60 204 60 206 118", 23, dk(s, .3)) + ln("M44 100C62 66 178 66 196 100", 3, lt(s, .4), 'stroke-dasharray="8 7"')
    o += sh("M20 120C18 92 40 80 70 82C96 82 106 96 120 98C134 96 144 82 170 82C200 80 222 92 220 120C222 154 196 168 168 166C146 164 134 150 120 148C106 150 94 164 72 166C44 168 18 154 20 120Z", s, p("M14 136Q120 176 226 130V176H14Z", dk(s, .34)) + ln("M34 100Q50 88 72 90", 4, lt(s, .5)))
    for a in (71, 169):
        o += el(a, 123, 42, 38, m, I, 5.4) + p(f"M{a-39} 128A40 36 0 0 0 {a+39} 128A40 42 0 0 1 {a-39} 128Z", "#A8671E") + ln(f"M{a-32} 106Q{a-20} 91 {a} 89", 4, "#FFEBA0")
        o += sh(elp(a, 123, 30, 27), "#5CC6D2", p(f"M{a-30} 134Q{a} 118 {a+34} 130V160H{a-30}Z", "#2B7F9C") + p(f"M{a-20} 142L{a+4} 92H{a+16}L{a-6} 148Z", "#E9FCFF") + p(f"M{a+4} 150L{a+26} 104L{a+32} 110L{a+12} 152Z", "#E9FCFF", x='opacity=".7"'), 4.8)
        o += "".join(el(a + 36 * math.cos(t), 123 + 32.5 * math.sin(t), 2.4, 2.4, I) for t in (.5, 2.6, 3.8, 5.6))
    return o + sh("M108 112H132V130H108Z", m, p("M108 122H132V134H108Z", "#A8671E") + ln("M113 117H124", 3, "#FFEBA0"), 4.6)

@item
def paper():
    c = "#FFFBEC"; o = pole(156, 54)
    o += sh("M46 140L120 34L196 140Z", c, p("M120 34L196 140H138Z", "#D2C7D8") + "".join(ln(f"M{72+i*3} {118-i*13}L{112} {118-i*13}", 3, "#A9A0B8") for i in range(5)) + ln("M120 34L138 140", 3.4))
    o += sh("M22 132C60 116 180 116 218 132L200 172C160 160 80 160 40 172Z", c, p("M150 110H226V180H140Z", "#DDD2DE") + p("M22 164Q120 146 220 164V180H22Z", "#C5B8CC") + ln("M34 134Q74 124 104 122", 3, "#FFFFFF"))
    o += g(f'<text x="0" y="0" font-family="Grandstander" font-weight="900" font-size="36" text-anchor="middle" fill="#D8432F">4812</text>', "translate(120 152) rotate(-2)")
    return o + g(el(0, 0, 14, 14, "none", "#2F6FB0", 3.4) + ln("M-6 0L-1 6L8 -6", 3.4, "#2F6FB0"), "translate(100 102) rotate(-14)")

@item
def crown():
    c = "#F8BC34"; v = "#A92A4C"; o = fl(120, 212, 80, 10)
    cu = "#6A3F86"; o += sh("M26 196Q18 178 44 176H196Q222 178 214 196Q222 212 196 212H44Q18 212 26 196Z", cu, p("M120 170H226V216H60Q160 210 120 170Z", dk(cu, .3)) + ln("M44 186H110", 4.4, lt(cu, .4))) + "".join(el(a, 196, 8, 9, c, I, 4.4) for a in (24, 216))
    o += sh("M54 108L60 62L88 92L120 50L152 92L180 62L186 108Z", dk(c, .34), "", 5) + p("M44 112C60 92 180 92 196 112L188 140H52Z", v, I, 4.6)
    o += sh("M44 176L28 74L74 126L94 58L120 122L146 58L166 126L212 74L196 176C160 192 80 192 44 176Z", c, p("M146 58L166 126L212 74L196 190H128C150 160 152 110 146 58Z", "#D98A1E") + p("M34 88L52 172L62 174L48 106Z", "#FFF0AE") + p("M92 76L82 128L92 130Z", "#FFF0AE") + p("M30 148Q120 172 210 148V200H30Z", "#E79A22") + ln("M36 148Q120 172 204 148", 4) + ln("M50 160Q76 168 96 170", 3.6, "#FFF0AE"))
    for a, b, f in [(28, 72, "#E2453A"), (94, 56, "#2F9FD0"), (146, 56, "#3FAE6B"), (212, 72, "#E2453A")]: o += sh(elp(a, b, 11, 11), f, p(f"M{a} {b-14}H{a+14}V{b+14}H{a+3}Z", dk(f, .32)) + el(a - 4, b - 4, 3.4, 3.4, "#FFFFFF"), 4.6)
    for a, b, f in [(120, 172, "#E2453A"), (76, 167, "#2F9FD0"), (164, 167, "#3FAE6B")]: o += sh(f"M{a} {b-12}L{a+12} {b}L{a} {b+12}L{a-12} {b}Z", f, p(f"M{a} {b-14}H{a+14}V{b+14}H{a}Z", dk(f, .32)) + p(f"M{a-7} {b-1}L{a} {b-8}L{a} {b-1}Z", "#FFFFFF"), 4.2)
    return o

def shirt(c, st):
    o = ln("M120 44C120 32 136 32 136 20C136 6 110 4 108 20", 10) + ln("M120 44C120 32 136 32 136 20C136 6 110 4 108 20", 4.4, "#C6CBD8")
    o += sh("M120 40L186 70Q196 78 184 82H56Q44 78 54 70Z", "#C98B4E", p("M124 36H200V90H130Z", dk("#C98B4E", .28)), 5)
    q = "M88 56C62 62 44 72 34 88L14 132Q34 150 56 150L66 124C70 150 68 176 62 204Q120 220 178 204C172 176 170 150 174 124L184 150Q206 150 226 132L206 88C196 72 178 62 152 56Q120 86 88 56Z"
    o += sh(q, c, p("M150 50C160 110 152 170 128 220H240V50Z", dk(c, .2)) + p("M14 132L20 120Q40 138 62 136L56 156H10Z", dk(c, .3)) + p("M226 132L220 120Q200 138 178 136L184 156H232Z", dk(c, .42)) + p("M44 90Q56 76 78 70L58 96L46 118L34 114Z", lt(c, .45)) + ln("M66 124Q70 104 62 92M174 124Q170 104 178 92", 3.6) + ln("M74 196Q84 180 82 160M160 198Q154 184 158 168", 3.2, dk(c, .42)) + ln("M62 194Q120 210 178 194", 2.6, lt(c, .4), 'stroke-dasharray="7 6"') + ln("M120 78V212", 3.6))
    for d in ["M92 66C88 110 88 160 92 224", "M148 66C152 110 152 160 148 224"]: o += ln(d, 17) + ln(d, 9.5, st) + ln(d, 2.4, dk(st, .3), 'transform="translate(3 0)"')
    for a in (92, 148): o += sh(f"M{a-9} 206H{a+9}V224L{a+5} 232H{a-5}L{a-9} 224Z", "#E3E7F0", p(f"M{a} 200H{a+12}V236H{a}Z", "#8D94A8"), 4)
    o += "".join(sh(elp(120, y, 5, 5), "#FFF6E0", "", 3.2) for y in (104, 130, 156, 182))
    for s in (1, -1): o += g(sh("M88 50Q76 58 78 70L100 98L120 78Q98 70 88 50Z", lt(c, .22), p("M78 72L100 98L120 78L112 76L100 86Z", dk(c, .16)), 5), "" if s == 1 else "translate(240 0) scale(-1 1)")
    return el(122, 15, 7, 7, "#A8633A", I, 4.4) + o
for k, a, b in [("denim", "#6FA6DE", "#F2C24B"), ("olive", "#9DB84E", "#8A3B2A"), ("brick", "#E2573C", "#FFF1D8"), ("tun", "#4C4378", "#F0B63C")]: IT[k] = (lambda a=a, b=b: shirt(a, b))

def scarf(c):
    o = sh(elp(120, 30, 20, 20), "#C98B4E", p("M122 8H146V54H128Z", dk("#C98B4E", .3)) + el(113, 23, 5, 5, "#F6D8A8"), 5)
    def tail(d, x, y, sk):
        r = "".join(ln(f"M0 {b}Q120 {b+sk} 240 {b}", 3, dk(c, .3)) for b in range(40, 230, 9)); s = "".join(ln(z, 8) + ln(z, 3.8, c) for z in [f"M{x+i*10} {y}l{(i-2)*1.4:.0f} 17" for i in range(5)])
        return s + sh(d, c, p(d, dk(c, .22), x='transform="translate(22 4)"') + r + "".join(p(f"M0 {b}H240V{b+11}H0Z", "#FFF4DC") for b in (y - 34, y - 14)) + ln(d.split("L")[0], 7, lt(c, .4), 'transform="translate(9 6)" opacity=".8"'))
    o += tail("M122 40C142 66 150 116 146 168L198 162C204 110 190 62 150 34Z", 152, 164, 8)
    o += tail("M118 38C94 60 82 120 84 198L138 200C140 140 144 86 152 52Z", 91, 198, 10)
    o += sh("M92 54C84 32 104 20 122 22C146 20 164 34 156 56C146 70 104 72 92 54Z", c, p("M130 16H170V76H116Q140 50 130 16Z", dk(c, .24)) + "".join(ln(f"M{a} 16Q{a+8} 44 {a-2} 74", 3, dk(c, .3)) for a in range(92, 164, 10)) + ln("M100 42Q104 32 116 29", 4.6, lt(c, .55)))
    return o
for k, a in [("red", "#DE3A32"), ("yel", "#F6B52E"), ("blu", "#2F72C9")]: IT[k] = (lambda a=a: scarf(a))

@item
def frames():
    c = "#F8BC34"; o = fl(120, 212, 70, 9); o += "".join(sh(f"M{a-15} 214L{b} 150L{b+14} 150L{a+3} 214Z", "#A8633A", "", 4.8) for a, b in [(70, 92), (178, 134)])
    pts = [(120 + 79 * math.cos(i / 16 * 2 * math.pi), 110 + 79 * math.sin(i / 16 * 2 * math.pi)) for i in range(16)]
    o += "".join(el(a, b, 17, 17, c, I, 5.4) for a, b in pts) + "".join(el(a - 3, b - 4, 4.6, 4, "#FFF0AE") for a, b in pts)
    o += el(120, 110, 80, 80, c) + p("M178 58A79 79 0 0 1 62 164A92 92 0 0 0 178 58Z", "#D98A1E") + el(120, 110, 73, 73, "none", "#D98A1E", 3) + ln("M58 92Q68 58 104 48", 6, "#FFF0AE") + sh("M120 6L129 24L149 26L134 39L139 58L120 48L101 58L106 39L91 26L111 24Z", "#2F72C9", p("M120 4H154V60H126Q134 30 120 4Z", "#214E94") + ln("M104 30L114 28", 3.4, "#A6CDF4"), 5)
    return o + sh(elp(120, 110, 57, 57), "#7CC8E8", p("M60 150L150 50H190V170H60Z", "#A6DDF2") + p("M66 172C68 142 92 134 120 134S172 142 174 172Z", "#D8432F") + p("M126 134C158 134 172 144 174 172H120Z", "#A92438") + sh("M96 96C94 122 108 136 121 136S148 122 146 96Z", "#EFAF7C", p("M130 90H150V140H122Q138 122 130 90Z", "#CE7F56"), 4) + p("M90 104C82 72 100 60 122 62C148 58 160 78 151 104C146 98 146 92 140 86C124 94 106 92 100 88C96 92 94 98 90 104Z", "#2C2145", I, 4) + "".join(el(a, 107, 3.4, 4.4, I) for a in (110, 134)) + ln("M112 122Q122 129 132 121", 3.6), 5.4)

@item
def namecolor():
    m = "#C6CBD8"; o = fl(112, 212, 84, 10)
    o += ln("M50 98C44 30 164 30 158 98", 8) + ln("M50 98C44 30 164 30 158 98", 3.4, "#8D94A8")
    o += sh("M42 92V196Q44 211 104 212T166 196V92Z", m, p("M118 86H172V216H96Q130 160 118 86Z", "#8D94A8") + p("M52 100H64V200H54Z", "#FFFFFF") + p("M42 124H166V176H42Z", "#FFF6E0") + p("M124 124H166V176H122Z", "#DECDB0"))
    o += f'<text x="104" y="166" font-family="Grandstander" font-weight="900" font-size="42" text-anchor="middle"><tspan fill="#E2453A">A</tspan><tspan fill="#2F72C9">b</tspan><tspan fill="#2F9A5A">c</tspan></text>' + ln("M42 124Q104 136 166 124M42 176Q104 190 166 176", 3.4)
    o += el(104, 92, 62, 19, m, I, 5.2) + el(104, 93, 52, 14, "#F4702E", I, 4) + p("M60 96A52 14 0 0 0 148 96A60 10 0 0 1 60 96Z", "#FFB03A") + el(88, 89, 14, 3.4, "#FFD9A0")
    o += sh("M128 100C142 102 150 98 156 96C158 116 158 128 152 140C146 146 142 136 143 126C142 116 134 122 134 132C132 140 126 134 127 124Z", "#F4702E", p("M146 90H164V150H146Z", "#D0432C") + ln("M134 106Q132 114 132 122", 3, "#FFC79A"), 4.6)
    b = sh("M-11 -70Q0 -92 11 -70L8 6H-8Z", "#A8633A", p("M1 -90H16V10H1Z", "#73402F") + ln("M-5 -64L-4 -6", 3, "#E0A06A"), 5) + sh("M-15 4H15V34H-15Z", "#F6B93B", p("M2 0H20V40H2Z", "#D0801E"), 4.8) + sh("M-17 34H17C22 58 12 78 0 88C-12 78 -22 58 -17 34Z", "#F5E6CB", p("M4 30H26V92H-4Z", "#D8BE96") + p("M-24 58Q0 50 24 58V94H-24Z", "#2F72C9") + p("M4 56Q14 54 24 58V94H-2Z", "#214E94"), 5)
    return o + g(b, "translate(190 126) rotate(16)") + sh("M172 208Q186 196 206 202Q222 198 220 208Q206 220 180 214Z", "#2F72C9", ln("M186 206Q196 202 204 206", 3, "#A6CDF4"), 4.6)

@item
def fx():
    r = "#E2453A"; o = fl(96, 212, 58, 8); q = ln("M10 60V166", 11) + ln("M10 60V166", 5, "#C98B4E")
    for d, f in [("M-14 70L-34 118", "#FFC93B"), ("M-6 74L-16 134", "#F4702E"), ("M24 72L34 126", "#FFC93B"), ("M34 68L58 108", "#F4702E")]: q += ln(d, 12) + ln(d, 6, f)
    q += sh("M-20 62C-30 80 -18 100 -10 112C-4 100 0 104 2 118C10 104 14 104 18 114C28 98 34 80 22 62Z", "#FFC93B", p("M-8 60C-14 80 -4 90 0 100C8 90 16 80 12 60Z", "#FFFBE0") + p("M10 60C22 80 14 100 8 116H40V60Z", "#F4702E"))
    q += sh("M-28 -30H28V54Q0 66 -28 54Z", r, p("M6 -40H36V66H-4Q14 10 6 -40Z", "#A92438") + "".join(p(f"M-40 {b}L40 {b-26}V{b-11}L-40 {b+15}Z", "#FFF4DC") for b in (2, 34, 66)) + p("M10 -40H36V66H2Q18 10 10 -40Z", "#5A1746", x='opacity=".22"') + ln("M-19 -20V44", 4.4, "#FF9A7E"))
    q += sh("M-40 -28L0 -88L40 -28Q0 -14 -40 -28Z", "#2F72C9", p("M0 -88L40 -28V-14H2Q18 -48 0 -88Z", "#214E94") + ln("M-23 -37L-6 -62", 5, "#A6CDF4"))
    for a, b, z, f in [(46, 54, 1, "#FFC93B"), (212, 132, .7, "#5CC6D2"), (30, 130, .55, "#F59AB4")]: o += g(sh("M0 -26L7 -8L26 -7L11 5L16 24L0 13L-16 24L-11 5L-26 -7L-7 -8Z", f, p("M0 -28H30V28H4Q12 0 0 -28Z", dk(f, .24)), 5 / z ** .5), f"translate({a} {b}) scale({z})")
    return o + g(q, "translate(136 100) rotate(24) scale(.9)")

def svg(k): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" stroke-linecap="round" stroke-linejoin="round">{IT[k]()}</svg>'

ORD = "san bor shm wedge freeze boost boots kettle rope dog lamp note frames namecolor fx doppi kepka straw wrap fur gogl paper crown denim olive brick tun red yel blu ban bow dstraw shades moss marble tulip night gold".split(); Z = 288; COL = 8
def build(ver="v1"):
    "atlas: SVG buyumlar + o'yin chizmasidan olingan it va toshlar → fronted/tosh1/it.<ver>.webp"
    import base64, os; from playwright.sync_api import sync_playwright
    F = os.path.dirname(os.path.abspath(__file__)) + "/../fronted/"; f64 = base64.b64encode(open(F + "tosh1/f.woff2", "rb").read()).decode()
    A = sorted(x for x in os.listdir(F) if x.startswith("tosh.art.v")); P = sorted(x for x in os.listdir(F) if x.startswith("tosh.panels.v")); top = lambda L: max(L, key=lambda x: int(re.sub(r"\D", "", x)))
    css = f'<style>@font-face{{font-family:Grandstander;font-weight:100 900;src:url(data:font/woff2;base64,{f64})}}body{{margin:0;font-family:Grandstander}}#b{{position:relative;width:{COL*Z}px;height:{-(-len(ORD)//COL)*Z}px}}#b>*{{position:absolute;width:{Z}px;height:{Z}px}}</style>'
    h = css + '<div id="b">' + "".join(f'<{"div" if k in IT else "canvas"} data-k="{k}" {"" if k in IT else f"width={Z} height={Z}"} style="left:{i%COL*Z}px;top:{i//COL*Z}px">{svg(k) if k in IT else ""}</{"div" if k in IT else "canvas"}>' for i, k in enumerate(ORD)) + "</div>"
    with sync_playwright() as pw:
        b = pw.chromium.launch(); g_ = b.new_page(viewport=dict(width=COL*Z, height=600)); g_.set_content(h); [g_.add_script_tag(path=F + top(L)) for L in (A, P)]
        g_.evaluate("""()=>{ const A=window.ToshArt; document.querySelectorAll('canvas').forEach(c=>{ const k=c.dataset.k, g=c.getContext('2d'), z=c.width/240; g.scale(z,z); A.withPal('town','day',()=>{ A.use(g); const st=['moss','marble','tulip','night','gold'].includes(k); A.wear(k==='dog'?{}:{[st?'stone':'dog']:k},0); A.SH(120,212,st?72:62,st?9:8,.9);
          if(st) A.at(120,128,()=>A.boulder(0,0,.05,[],1.3)); else A.at(98,212,()=>A.dog(0,0,2.4,true,2.75,{pose:'sit'})); A.wear({},0); }); }); return document.fonts.ready.then(()=>0); }""")
        g_.locator("#b").screenshot(path="/tmp/it.png", omit_background=True); b.close()
    from PIL import Image; Image.open("/tmp/it.png").save(F + f"tosh1/it.{ver}.webp", quality=88, method=6, alpha_quality=95); print(len(ORD), os.path.getsize(F + f"tosh1/it.{ver}.webp") // 1024, "KB")
if __name__ == "__main__": build()

import pypdf

W, H = 842, 474  # 16:9 widescreen
RED = "0.82 0.06 0.12"
GOLD = "0.85 0.72 0.22"
DARK = "0.10 0.10 0.12"
MUTED = "0.36 0.36 0.40"
LIGHT_BG = "0.96 0.96 0.965"
DECK_FOOTER = (
    "How to Franchise Your Business in Singapore (2027 Blueprint) | "
    "Frederick Tan, Principal Management Consultant, FT Synergist"
)


def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def top_chrome(cmds, slide_title, kicker=None):
    cmds.append(f"1 1 1 rg 0 0 {W} {H} re f")
    cmds.append(f"{RED} rg 42 468 72 6 re f")
    cmds.append(f"BT /F2 10.5 Tf {RED} rg 42 444 Td (FT SYNERGIST) Tj ET")
    if kicker:
        cmds.append(f"BT /F2 8.5 Tf {MUTED} rg 135 444 Td (|   {esc(kicker)}) Tj ET")
    cmds.append(f"BT /F2 18.5 Tf {RED} rg 42 406 Td ({esc(slide_title)}) Tj ET")
    cmds.append("0.82 0.82 0.84 RG 0.6 w 42 395 m 800 395 l S")


def bottom_chrome(cmds, num, footer=None):
    f_text = footer if footer else DECK_FOOTER
    cmds.append(f"BT /F1 8.0 Tf {MUTED} rg 42 18 Td ({esc(f_text)}) Tj ET")
    cmds.append(f"BT /F2 8.5 Tf {DARK} rg 785 18 Td ({num} / 15) Tj ET")


def hard_truth_box(cmds, x, y, w, h, quote_line1, quote_line2="", tag="THE HARD TRUTH  |  FREDERICK TAN"):
    cmds.append(f"0.09 0.09 0.12 rg {x} {y} {w} {h} re f")
    cmds.append(f"{RED} rg {x} {y} 4.5 {h} re f")
    cmds.append(f"BT /F2 8.2 Tf {GOLD} rg {x+16} {y+h-16} Td ({esc(tag)}) Tj ET")
    if quote_line2:
        cmds.append(f"BT /F2 10.0 Tf 1 1 1 rg {x+16} {y+h-33} Td ({esc(quote_line1)}) Tj ET")
        cmds.append(f"BT /F2 10.0 Tf 1 1 1 rg {x+16} {y+h-48} Td ({esc(quote_line2)}) Tj ET")
    else:
        cmds.append(f"BT /F2 10.5 Tf 1 1 1 rg {x+16} {y+h-36} Td ({esc(quote_line1)}) Tj ET")


def grey_card_left_red(cmds, x, y, w, h, heading, lines, heading_size=12.0, body_size=9.1, line_step=13.8):
    cmds.append(f"{LIGHT_BG} rg {x} {y} {w} {h} re f")
    cmds.append(f"{RED} rg {x} {y} 3.5 {h} re f")
    ty = y + h - 22
    cmds.append(f"BT /F2 {heading_size} Tf {DARK} rg {x+15} {ty} Td ({esc(heading)}) Tj ET")
    ty -= 18
    for ln in lines:
        if ln == "":
            ty -= 6
            continue
        if ln.startswith("[R]"):
            cmds.append(f"BT /F2 {body_size} Tf {RED} rg {x+15} {ty} Td ({esc(ln[3:])}) Tj ET")
        elif ln.startswith("[B]"):
            cmds.append(f"BT /F2 {body_size} Tf {DARK} rg {x+15} {ty} Td ({esc(ln[3:])}) Tj ET")
        else:
            cmds.append(f"BT /F1 {body_size} Tf 0.20 0.20 0.23 rg {x+15} {ty} Td ({esc(ln)}) Tj ET")
        ty -= line_step


def white_card_bottom_red(cmds, x, y, w, h, badge, heading, lines):
    cmds.append(f"0.985 0.985 0.99 rg {x} {y} {w} {h} re f")
    cmds.append(f"0.88 0.88 0.90 RG 0.6 w {x} {y} {w} {h} re S")
    cmds.append(f"{RED} rg {x} {y} {w} 3.5 re f")
    cmds.append(f"{RED} rg {x + 12} {y + h - 32} 42 18 re f")
    cmds.append(f"BT /F2 8.2 Tf 1 1 1 rg {x + 19} {y + h - 26} Td ({esc(badge)}) Tj ET")
    ty = y + h - 52
    cmds.append(f"BT /F2 11.0 Tf {DARK} rg {x+12} {ty} Td ({esc(heading)}) Tj ET")
    ty -= 17
    for ln in lines:
        if ln == "":
            ty -= 5
            continue
        font = "/F2" if ln[:3] in ("[R]", "[B]") else "/F1"
        col = RED if ln.startswith("[R]") else (DARK if ln.startswith("[B]") else MUTED)
        txt = ln[3:] if ln[:3] in ("[R]", "[B]") else ln
        cmds.append(f"BT {font} 8.6 Tf {col} rg {x+12} {ty} Td ({esc(txt)}) Tj ET")
        ty -= 13.0


def divider_slide(title, subtitle, quote1, quote2, num):
    cmds = []
    cmds.append(f"{RED} rg 0 0 {W} {H} re f")
    cmds.append("1 1 1 RG 2.2 w 370 326 m 472 326 l S")
    cmds.append(f"BT /F2 26 Tf 1 1 1 rg 80 278 Td ({esc(title)}) Tj ET")
    cmds.append(f"BT /F1 12.5 Tf 0.98 0.92 0.92 rg 80 246 Td ({esc(subtitle)}) Tj ET")
    cmds.append("0.12 0.02 0.04 rg 80 112 682 86 re f")
    cmds.append(f"BT /F2 10.5 Tf 1 1 1 rg 100 170 Td ({esc(quote1)}) Tj ET")
    if quote2:
        cmds.append(f"BT /F2 10.5 Tf 1 1 1 rg 100 152 Td ({esc(quote2)}) Tj ET")
    cmds.append(
        "BT /F1 9 Tf 0.95 0.82 0.45 rg 100 128 Td "
        "(- Frederick Tan, Principal Management Consultant, FT Synergist) Tj ET"
    )
    cmds.append(f"BT /F1 8.0 Tf 0.92 0.78 0.78 rg 42 18 Td ({esc(DECK_FOOTER)}) Tj ET")
    cmds.append(f"BT /F2 8.5 Tf 1 1 1 rg 785 18 Td ({num} / 15) Tj ET")
    return "\n".join(cmds)


slides = []

# ==============================================================================
# SLIDE 1: COVER
# ==============================================================================
c = []
c.append(f"1 1 1 rg 0 0 {W} {H} re f")
c.append(f"{RED} rg 42 468 72 6 re f")
c.append(f"BT /F2 11.5 Tf {RED} rg 42 440 Td (FT SYNERGIST  |  EXECUTIVE BRIEFING DECK) Tj ET")
c.append(f"BT /F2 29 Tf 0.08 0.08 0.10 rg 42 374 Td (How to Franchise Your Business) Tj ET")
c.append(f"BT /F2 29 Tf 0.08 0.08 0.10 rg 42 336 Td (in Singapore: 2027 Blueprint) Tj ET")
c.append(
    f"BT /F1 12.5 Tf {MUTED} rg 42 294 Td "
    "(A Practitioner's Playbook on Unit Economics, IPOS Protection, EDGE Grants & AI Guardrails) Tj ET"
)
c.append(
    f"BT /F2 9.2 Tf {RED} rg 42 268 Td "
    "(Companion Executive Deck to Franchise.sg Feature Article  |  Going Live 22 December 2026) Tj ET"
)
c.append(f"{RED} rg 42 252 72 3 re f")
hard_truth_box(
    c,
    42,
    158,
    492,
    74,
    "\"Running a great business and running a great franchise are two completely different professions.",
    "Your customer is now the franchisee - and your product is a repeatable, profitable system.\"",
)
c.append(
    f"BT /F2 9.2 Tf {DARK} rg 42 122 Td "
    "(Authored by Frederick Tan, Principal Management Consultant, FT Synergist) Tj ET"
)
c.append(
    f"BT /F1 8.5 Tf {MUTED} rg 42 106 Td "
    "(SS 680:2021-Certified Management Consultant | TUV SUD | SCMC-1810-P0236 | IPOS GoBusiness IP Grow Listed) Tj ET"
)
c.append(
    f"BT /F1 8.5 Tf {MUTED} rg 42 90 Td "
    "(www.ftsynergist.com/franchise-consultant  |  www.franchise.sg  |  fredtan@ftsynergist.com) Tj ET"
)

# Right-hand dark index card
c.append("0.08 0.08 0.11 rg 556 72 244 338 re f")
c.append(f"{RED} rg 556 406 244 4 re f")
c.append(f"BT /F2 10.2 Tf {GOLD} rg 574 378 Td (INSIDE THIS 15-SLIDE PLAYBOOK) Tj ET")
index_items = [
    ("01. Reality Check & Readiness", "5 Singapore hurdles & 4-question gut check"),
    ("02. Q1-Q2 2027 Foundation", "Unit economics, IPOS, SOPs & commercials"),
    ("03. 4 Singapore Legal Traps", "CCCS pricing, delivery zones & REIT leases"),
    ("04. Q3-Q4 & FLAsia 2027", "Pilot validation, FLA & ASEAN master entry"),
    ("05. Grants, AI & Guardrails", "EDGE Grant, EIS 400% AI & Shadow AI risks"),
]
iy = 344
for title, sub in index_items:
    c.append(f"BT /F2 9.3 Tf 1 1 1 rg 574 {iy} Td ({esc(title)}) Tj ET")
    c.append(f"BT /F1 8.2 Tf 0.75 0.75 0.78 rg 574 {iy-14} Td ({esc(sub)}) Tj ET")
    iy -= 48
c.append(f"BT /F2 8.8 Tf {RED} rg 574 92 Td (FT SYNERGIST EXECUTIVE SERIES  |  2027) Tj ET")
bottom_chrome(c, 1)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 2: EXECUTIVE SUMMARY — THE FOUNDER'S CROSSROADS
# ==============================================================================
c = []
top_chrome(c, "EXECUTIVE SUMMARY: FROM FLAGSHIP OUTLET TO FRANCHISE SYSTEM", "THE FOUNDER'S CROSSROADS")
grey_card_left_red(
    c,
    42,
    144,
    366,
    234,
    "The \"10x Outlet\" Illusion (Practitioner Lens)",
    [
        "Around Year 3 or 4, successful founders hear the same pitch:",
        "'Open in the East - let me buy a franchise from you.'",
        "",
        "[R]Lessons from I Can Read & Adam Khoo Learning Centre:",
        "Helping scale I Can Read and building Adam Khoo Learning",
        "Centre from the ground up to a clean 2018 exit proved one",
        "reality: founder heroics do not survive multi-unit replication.",
        "",
        "[B]The Core Identity Shift:",
        "Outlet Owner -> Customer is the end consumer.",
        "Franchisor -> Customer is the franchisee; your product is",
        "a codified, profitable, repeatable business system.",
    ],
)
grey_card_left_red(
    c,
    434,
    144,
    366,
    234,
    "The 2027 Singapore Franchisor Architecture",
    [
        "Winning franchisors in 2027 do not start with a brochure.",
        "They sequence five commercial pillars in strict order:",
        "",
        "[R]1. Stress-Tested Unit Economics:",
        "Prove 12-24 month payback AFTER royalties & REIT rents.",
        "[R]2. IPOS & Legal Fortress:",
        "Lock down trademarks, trade secrets, CCCS & REIT step-in.",
        "[R]3. Grant-Supported System Build:",
        "Structure EDGE Grant (50%-70%) + EIS 400% AI deduction.",
        "[R]4. AI-Catalyzed, Guardrailed SOPs:",
        "Standardize 70%-80% of workflows first; block Shadow AI.",
    ],
)
hard_truth_box(
    c,
    42,
    52,
    758,
    74,
    "\"If your flagship only turns a profit because you work 60 hours a week fixing schedules and suppliers,",
    "you do not have a franchise yet - you have a very demanding job. Build the system before selling a unit.\"",
)
bottom_chrome(c, 2)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 3: 5 SINGAPORE STRUCTURAL HURDLES
# ==============================================================================
c = []
top_chrome(c, "5 SINGAPORE HURDLES YOU MUST DESIGN AROUND IN 2027", "REALITY CHECK")
# Table header
c.append(f"{DARK} rg 42 356 758 26 re f")
c.append(f"BT /F2 8.8 Tf {GOLD} rg 52 365 Td (SINGAPORE HURDLE) Tj ET")
c.append(f"BT /F2 8.8 Tf {GOLD} rg 245 365 Td (WHAT HAPPENS ON THE GROUND) Tj ET")
c.append(f"BT /F2 8.8 Tf {GOLD} rg 530 365 Td (HOW SMART FRANCHISORS DESIGN AROUND IT) Tj ET")

hurdles = [
    (
        "1. Prime Mall REIT Rents",
        "Major REIT landlords command steep base rents, service",
        "charges & reinstatement rules; thin margins choke on 3%-7%.",
        "Prove 12-24 month payback AFTER royalties & marketing",
        "levies - never on pre-royalty flagship P&L.",
    ),
    (
        "2. MOM Manpower Crunch",
        "Strict Dependency Ratio Ceilings (35% cap in services)",
        "and Progressive Wage Model (PWM) punish labour-heavy ops.",
        "Redesign workflows before franchising: central kitchens,",
        "self-ordering kiosks, leaner footprints & simplified prep.",
    ),
    (
        "3. The 6M-Person Ceiling",
        "Singapore is a premier launchpad, not a mass domestic play.",
        "Past 8-15 outlets, poorly mapped units cannibalize each other.",
        "Architect domestic systems for ASEAN master franchising",
        "(Malaysia, Indonesia, Vietnam, Thailand) from Day 1.",
    ),
    (
        "4. No Franchise Act",
        "No statutory franchise registration or cooling-off law;",
        "governed by contract law, Competition Act 2004 & FLA Code.",
        "With no statutory safety net, your contract is everything.",
        "Never cut corners with foreign boilerplate templates.",
    ),
    (
        "5. IP & Quality Leakage",
        "In a tight, hyper-connected city, one rogue outlet damages",
        "brand trust overnight; unregistered IP invites copycats.",
        "Register marks with IPOS before pitching a single prospect;",
        "isolate true trade secrets behind strict NDAs.",
    ),
]
ry = 304
for idx, (h_name, g1, g2, d1, d2) in enumerate(hurdles):
    bg = LIGHT_BG if idx % 2 == 0 else "1 1 1"
    c.append(f"{bg} rg 42 {ry} 758 50 re f")
    c.append(f"{RED} rg 42 {ry} 3 50 re f")
    c.append("0.88 0.88 0.90 RG 0.5 w 42 " + str(ry) + " m 800 " + str(ry) + " l S")
    c.append(f"BT /F2 9.2 Tf {DARK} rg 52 {ry+28} Td ({esc(h_name)}) Tj ET")
    c.append(f"BT /F1 8.5 Tf 0.22 0.22 0.25 rg 245 {ry+31} Td ({esc(g1)}) Tj ET")
    c.append(f"BT /F1 8.5 Tf 0.22 0.22 0.25 rg 245 {ry+17} Td ({esc(g2)}) Tj ET")
    c.append(f"BT /F2 8.5 Tf {DARK} rg 530 {ry+31} Td ({esc(d1)}) Tj ET")
    c.append(f"BT /F1 8.5 Tf 0.22 0.22 0.25 rg 530 {ry+17} Td ({esc(d2)}) Tj ET")
    ry -= 52

hard_truth_box(
    c,
    42,
    42,
    758,
    46,
    "None of these five Singapore hurdles should stop you - but ignoring any one of them will stall your 2027 rollout.",
    tag="PRACTITIONER TAKEAWAY",
)
bottom_chrome(c, 3)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 4: ARE YOU ACTUALLY FRANCHISE-READY? (4-QUESTION GUT CHECK)
# ==============================================================================
c = []
top_chrome(c, "ARE YOU FRANCHISE-READY? THE 4-QUESTION GUT CHECK", "PRE-LAUNCH DIAGNOSTIC")
cards4 = [
    (
        "TEST 01",
        "Manager-Run Profit",
        [
            "[B]Benchmark:",
            "Ideally 2-3 profitable outlets,",
            "or 1 flagship running cleanly",
            "for 18-24 months.",
            "",
            "[R]Pass Criterion:",
            "Consistent profit WITHOUT",
            "the founder on-site daily.",
            "Hustle is not replicable.",
        ],
    ),
    (
        "TEST 02",
        "Teachable System",
        [
            "[B]Benchmark:",
            "Recipes, service scripts,",
            "delivery workflows & QA",
            "checks are codifiable.",
            "",
            "[R]Pass Criterion:",
            "Can be taught to a capable",
            "stranger - not trapped inside",
            "one star employee's head.",
        ],
    ),
    (
        "TEST 03",
        "Real Buyer Demand",
        [
            "[B]Benchmark:",
            "Quietly interview 10-15",
            "prospective operators",
            "before building manuals.",
            "",
            "[R]Pass Criterion:",
            "Confirmed liquid capital,",
            "operator appetite & format",
            "fit (single vs. multi-unit).",
        ],
    ),
    (
        "TEST 04",
        "HQ Support Capacity",
        [
            "[B]Benchmark:",
            "Collecting an upfront fee",
            "is easy; supporting 10",
            "outlets demands discipline.",
            "",
            "[R]Pass Criterion:",
            "Dedicated HQ cash flow,",
            "field coaching & supply-",
            "chain governance ready.",
        ],
    ),
]
cx = 42
for badge, heading, lines in cards4:
    white_card_bottom_red(c, cx, 138, 178, 240, badge, heading, lines)
    cx += 193

hard_truth_box(
    c,
    42,
    50,
    758,
    70,
    "\"Testing unit replicability across two different Singapore locations - such as a heartland mall vs. a",
    "city-fringe site - gives prospective franchisees genuine confidence in your unit economics.\"",
)
bottom_chrome(c, 4)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 5: DIVIDER — THE 2027 STEP-BY-STEP BLUEPRINT
# ==============================================================================
slides.append(
    divider_slide(
        "THE 2027 STEP-BY-STEP BLUEPRINT",
        "Six Phases Across Q1-Q4 2027: From Unit Economics & IPOS to FLAsia 2027 & ASEAN Scale",
        "\"Start in Q1 2027 with economics, IP, and grant scoping - and you can debut cleanly on the",
        "regional stage at Franchising & Licensing Asia (FLAsia) 2027, 8-10 Sept at Marina Bay Sands.\"",
        5,
    )
)

# ==============================================================================
# SLIDE 6: Q1 2027 — UNIT ECONOMICS, IPOS & GRANT SCOPING
# ==============================================================================
c = []
top_chrome(c, "Q1 2027 (MONTHS 1-3): UNIT ECONOMICS, IPOS & GRANT SCOPING", "PHASES 1 & 2")
grey_card_left_red(
    c,
    42,
    134,
    366,
    244,
    "Phase 1: Stress-Test P&L & Simplify Labour",
    [
        "[B]Layer Realistic Franchise Costs on Actual P&L:",
        "- Ongoing royalties: 3%-7% of gross revenue (by sector)",
        "- Marketing fund levy: 1%-3% of gross revenue",
        "- Singapore REIT mall rents + PWM wage escalations",
        "",
        "[R]The Non-Negotiable Payback Floor:",
        "Franchisee must still achieve a 12-24 month payback",
        "AFTER royalties and levies.",
        "",
        "[B]If Margins Squeeze Below Target:",
        "Tighten COGS via bulk supplier contracts or central",
        "kitchens, and trim outlet headcount before pitching.",
    ],
)
grey_card_left_red(
    c,
    434,
    134,
    366,
    244,
    "Phase 2: Lock Down IPOS & Scope EDGE Grants",
    [
        "[B]Register with IPOS Before Pitching Anyone:",
        "- File brand name, logo, slogans & key service marks.",
        "- File early in target ASEAN markets (MY, ID, VN) so",
        "  trademark squatters do not beat you there.",
        "",
        "[B]Separate Know-How from Crown-Jewel Secrets:",
        "- Operational know-how -> Training & Ops Manual.",
        "- Proprietary sauces, algorithms, supplier pricing ->",
        "  Trade secrets behind strict NDAs & access controls.",
        "",
        "[R]Critical Grant Sequencing Rule:",
        "Scope EDGE Grant in Q1 BEFORE starting work or",
        "paying any deposit/payment to vendors.",
    ],
)
hard_truth_box(
    c,
    42,
    50,
    758,
    66,
    "\"Never start project work or pay a deposit before submitting your Business Grants Portal (BGP) application -",
    "premature commencement disqualifies otherwise eligible EDGE Grant support.\"",
)
bottom_chrome(c, 6)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 7: Q2 2027 — OPERATIONS MANUAL & COMMERCIAL BENCHMARKS
# ==============================================================================
c = []
top_chrome(c, "Q2 2027 (MONTHS 4-6): OPERATIONS MANUAL & FEE BENCHMARKS", "PHASES 3 & 4")
grey_card_left_red(
    c,
    42,
    134,
    366,
    244,
    "Phase 3: The 80-150 Page Operations Manual",
    [
        "[B]Codify Every Repeatable Daily Task:",
        "- Store fit-out standards & visual merchandising rules",
        "- Opening, shift handover & closing checklists",
        "- Supplier ordering, POS workflows & inventory norms",
        "- Sector compliance (SFA, MOE / SkillsFuture / CPE)",
        "- Crisis handling, staff onboarding & QA audits",
        "",
        "[R]The Friday-to-Monday Litmus Test:",
        "If a franchisee's outlet manager resigns on Friday,",
        "the manual must enable a trained replacement to run",
        "Monday's shift smoothly without calling HQ.",
    ],
)
grey_card_left_red(
    c,
    434,
    134,
    366,
    244,
    "Phase 4: 2027 Singapore Commercial Benchmarks",
    [
        "[R]Initial Franchise Fee (Local SMEs):",
        "S$30,000 - S$150,000 (sector, brand equity & fit-out)",
        "",
        "[R]Ongoing Royalties by Sector:",
        "- F&B: 5% - 6%  |  Retail: 3% - 5%  |  Services/Ed: 4% - 7%",
        "",
        "[R]Marketing Fund Levy:",
        "1% - 3% of gross revenue, ring-fenced for brand campaigns.",
        "",
        "[B]Entity & Regulatory Readiness:",
        "ACRA Pte. Ltd., resident director & MOM pass rules,",
        "plus early mapping of SFA / MOE / signage permits.",
    ],
)
hard_truth_box(
    c,
    42,
    50,
    758,
    66,
    "\"A generic template says 'charge 5%'. Real architecture models how that 5% survives a 12% Year-4 mall",
    "rent escalation while keeping both HQ and franchisee fairly funded.\"",
)
bottom_chrome(c, 7)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 8: 4 SINGAPORE LEGAL TRAPS
# ==============================================================================
c = []
top_chrome(c, "4 LEGAL TRAPS THAT CATCH SINGAPORE FRANCHISORS OFF GUARD", "RISK & GOVERNANCE")
traps = [
    (
        42,
        228,
        "1. Resale Price Maintenance (Competition Act 2004)",
        [
            "[R]The Trap: Forcing independent franchisees to sell at",
            "fixed or minimum retail prices risks CCCS enforcement.",
            "[B]The Fix: Issue Recommended Retail Prices (RRP) or",
            "maximum price caps - never hard minimum price floors.",
        ],
    ),
    (
        434,
        228,
        "2. Undefined Delivery & Digital Boundaries",
        [
            "[R]The Trap: Defining only a 1.5 km physical radius while",
            "ignoring GrabFood, Foodpanda & e-commerce zones.",
            "[B]The Fix: Map delivery app catchments, online order",
            "routing & revenue-sharing rules explicitly in contract.",
        ],
    ),
    (
        42,
        104,
        "3. Losing Control of Prime REIT Real Estate",
        [
            "[R]The Trap: Franchisee holds direct CapitaLand/Frasers",
            "lease, defaults, and you lose a prized flagship site.",
            "[B]The Fix: Hold the head lease and sublet where viable,",
            "or negotiate landlord step-in rights upfront.",
        ],
    ),
    (
        434,
        104,
        "4. Skipping Pre-Contract Disclosure",
        [
            "[R]The Trap: No statutory FDD in Singapore tempts founders",
            "to skip disclosure - inviting misrepresentation claims.",
            "[B]The Fix: Provide substantiated startup cost ranges and",
            "adhere to the FLA Singapore Code of Ethics.",
        ],
    ),
]
for x, y, heading, lines in traps:
    grey_card_left_red(c, x, y, 366, 112, heading, lines, heading_size=11.0, body_size=8.8, line_step=13.5)

c.append(
    f"BT /F1 8.3 Tf {MUTED} rg 42 74 Td "
    "(Governance Note: FT Synergist advises on commercial franchise architecture and IP strategy; formal legal agreements and Competition Act) Tj ET"
)
c.append(
    f"BT /F1 8.3 Tf {MUTED} rg 42 61 Td "
    "(opinions must be drafted and reviewed by qualified Singapore commercial lawyers.) Tj ET"
)
bottom_chrome(c, 8)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 9: Q3-Q4 2027 — PILOT, FLASIA 2027 & ASEAN PIVOT
# ==============================================================================
c = []
top_chrome(c, "Q3-Q4 2027 (MONTHS 7-12): PILOT, FLASIA 2027 & ASEAN PIVOT", "PHASES 5 & 6")
stages = [
    (
        "Q3: PILOT",
        "1-2 Pilot Outlets",
        [
            "[B]Onboard Hands-On Operators:",
            "Reject passive investors looking",
            "for a hands-off side hustle.",
            "",
            "[R]90-Day Real-World Audit:",
            "Stress-test training, supply",
            "chain & Ops Manual live.",
            "Every kink fixed on Pilot #1",
            "saves 10 headaches at Unit #10.",
        ],
    ),
    (
        "SEPT 2027",
        "FLA & FLAsia 2027",
        [
            "[B]Signal Governance Credibility:",
            "Apply for Franchising & Licensing",
            "Association (FLA) Singapore",
            "membership.",
            "",
            "[R]Regional Public Launchpad:",
            "Exhibit at FLAsia 2027",
            "(8-10 Sept 2027, Marina Bay",
            "Sands) for local & ASEAN buyers.",
        ],
    ),
    (
        "Q4: SCALE",
        "Launch & ASEAN Pivot",
        [
            "[B]Inaugural Launch Support:",
            "Site selection, lease terms,",
            "fit-out approvals & marketing.",
            "",
            "[R]ASEAN Master Franchise:",
            "Prepare MY, ID, VN & TH entry -",
            "factoring mandatory registration,",
            "disclosure timelines & royalty",
            "withholding taxes.",
        ],
    ),
]
sx = 42
for badge, heading, lines in stages:
    white_card_bottom_red(c, sx, 134, 240, 244, badge, heading, lines)
    sx += 259

hard_truth_box(
    c,
    42,
    50,
    758,
    66,
    "\"Singapore has no Franchise Act - but Malaysia, Indonesia, and Vietnam enforce strict franchise",
    "registrations and disclosure timelines. Build cross-border compliance before signing an ASEAN master.\"",
)
bottom_chrome(c, 9)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 10: DIVIDER — FUNDING & AI FORCE MULTIPLIERS
# ==============================================================================
slides.append(
    divider_slide(
        "FUNDING & AI FORCE MULTIPLIERS",
        "De-Risking Your 2027 Franchise Build with EDGE Grants, EIS 400% AI & Guardrailed Workflows",
        "\"AI amplifies whatever system you already have. If your underlying operations are messy,",
        "AI just scales the mess faster. Standardize 70%-80% of human workflows first.\"",
        10,
    )
)

# ==============================================================================
# SLIDE 11: FUNDING YOUR 2027 FRANCHISE BUILD (S.O.T. VERIFIED)
# ==============================================================================
c = []
top_chrome(c, "FUNDING YOUR 2027 BUILD: EDGE GRANT & TAX INCENTIVES", "SINGAPORE CO-FUNDING")
# 3 vertical cards
fund_cards = [
    (
        "EDGE GRANT",
        "EnterpriseSG EDGE",
        [
            "[B]Unified Grant (Eff. 30 Sept 2026):",
            "Replaced EDG, MRA & PSG across",
            "8 business areas & 150+ activities.",
            "",
            "[R]Verified Support Rates:",
            "- Business Strategy: Up to 50% SME",
            "  (up to 30% non-SME).",
            "- Internationalisation: Up to 70%",
            "  SME (up to 50% non-SME).",
            "- Shared S$100,000 annual cap",
            "  per company (refreshed 1 April).",
        ],
    ),
    (
        "IRAS EIS",
        "400% AI Tax Deduction",
        [
            "[B]Enterprise Innovation Scheme:",
            "Claim a 400% tax deduction on",
            "up to S$50,000 in qualifying AI",
            "expenditures per Year of",
            "Assessment (through YA 2028).",
            "",
            "[R]Ideal Franchise Use Cases:",
            "- Franchisee RAG SOP co-pilot",
            "- POS anomaly & margin alerts",
            "- Central inventory forecasting",
            "- Localised QA & audit tooling",
        ],
    ),
    (
        "SKILLS",
        "MySkillsFuture AI",
        [
            "[B]HQ Team AI Upskilling:",
            "Enroll core HQ operations &",
            "training staff in approved",
            "MySkillsFuture AI courses.",
            "",
            "[R]Practical Build Advantage:",
            "Includes complimentary 6-month",
            "access to leading AI tools to",
            "prototype internal SOP bots,",
            "training localization & brand",
            "templates in-house.",
        ],
    ),
]
fx = 42
for badge, heading, lines in fund_cards:
    white_card_bottom_red(c, fx, 140, 240, 238, badge, heading, lines)
    fx += 259

hard_truth_box(
    c,
    42,
    46,
    758,
    76,
    "EDGE Governance: Registered & operating in SG (for-profit, >=30% local ultimate ownership); applicant submits via BGP Corppass;",
    "no work started or deposit/payment prior to submission; reimbursement basis; SS 680 cert (SAC-accredited body) for strategy.",
    tag="VERIFIED ENTERPRISESG EDGE GRANT RULES",
)
bottom_chrome(c, 11)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 12: AI IN FRANCHISING (2027) — OLD WAY VS AI-CATALYZED WAY
# ==============================================================================
c = []
top_chrome(c, "AI IN FRANCHISING (2027): A GENUINE FORCE MULTIPLIER", "OPERATIONAL LEVERAGE")
c.append(f"{DARK} rg 42 354 758 26 re f")
c.append(f"BT /F2 8.8 Tf {GOLD} rg 52 363 Td (FRANCHISE PILLAR) Tj ET")
c.append(f"BT /F2 8.8 Tf {GOLD} rg 215 363 Td (THE OLD WAY (HIGH FRICTION)) Tj ET")
c.append(f"BT /F2 8.8 Tf {GOLD} rg 475 363 Td (THE 2027 AI-CATALYZED WAY) Tj ET")

ai_rows = [
    (
        "Operations Manuals",
        "A dusty 200-page PDF binder nobody",
        "opens during the lunch rush.",
        "Living SOPs & RAG Co-Pilot: Private knowledge bot",
        "(WhatsApp/Slack) gives staff instant, accurate answers.",
    ),
    (
        "Outlet Quality Audits",
        "Expensive, infrequent mystery shoppers",
        "once a quarter - too late to fix drift.",
        "Automated Daily Checks & POS Alerts: Photo QA checks",
        "plus central dashboards flagging void or margin spikes.",
    ),
    (
        "Training & ASEAN",
        "HQ trainers repeatedly flying out to",
        "retrain new hires in each market.",
        "Localised Video Modules: Adapt SOPs into Bahasa Melayu,",
        "Bahasa Indonesia, Thai or Vietnamese in days.",
    ),
    (
        "Marketing & Leads",
        "Slow HQ creative approvals and",
        "gut-feel franchisee candidate screening.",
        "Brand-Locked Templates & Smart CRM: Pre-screen leads",
        "on capital/fit; lock brand identity in local promos.",
    ),
]
ay = 294
for idx, (pil, o1, o2, n1, n2) in enumerate(ai_rows):
    bg = LIGHT_BG if idx % 2 == 0 else "1 1 1"
    c.append(f"{bg} rg 42 {ay} 758 58 re f")
    c.append(f"{RED} rg 42 {ay} 3 58 re f")
    c.append("0.88 0.88 0.90 RG 0.5 w 42 " + str(ay) + " m 800 " + str(ay) + " l S")
    c.append(f"BT /F2 9.5 Tf {DARK} rg 52 {ay+31} Td ({esc(pil)}) Tj ET")
    c.append(f"BT /F1 8.8 Tf {MUTED} rg 215 {ay+35} Td ({esc(o1)}) Tj ET")
    c.append(f"BT /F1 8.8 Tf {MUTED} rg 215 {ay+20} Td ({esc(o2)}) Tj ET")
    c.append(f"BT /F2 8.8 Tf {DARK} rg 475 {ay+35} Td ({esc(n1)}) Tj ET")
    c.append(f"BT /F1 8.8 Tf 0.22 0.22 0.25 rg 475 {ay+20} Td ({esc(n2)}) Tj ET")
    ay -= 60

hard_truth_box(
    c,
    42,
    46,
    758,
    56,
    "Used thoughtfully, AI solves the exact multi-outlet support bottlenecks that previously required a 20-person HQ.",
    tag="SCALABLE HQ ARCHITECTURE",
)
bottom_chrome(c, 12)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 13: THE QUIET DANGER — 5 SHADOW AI RISKS & GUARDRAILS
# ==============================================================================
c = []
top_chrome(c, "THE QUIET DANGER: 5 \"SHADOW AI\" RISKS IN YOUNG FRANCHISES", "AI GOVERNANCE")
grey_card_left_red(
    c,
    42,
    134,
    458,
    244,
    "Five Network Risks of Ungoverned Franchisee AI",
    [
        "[R]1. Broken SOPs (\"Shadow AI\"):",
        "Franchisees plug unapproved AI tools into ordering, pricing or",
        "customer replies - splintering brand consistency across outlets.",
        "[R]2. Singapore PDPA & Data Leaks:",
        "Pasting customer numbers, staff records or proprietary recipes",
        "into public AI tools exposes the entire network to PDPA breaches.",
        "[R]3. AI Cyber & Voice-Clone Scams:",
        "Multi-outlet SMEs with lean IT face deepfake 'boss transfer' fraud.",
        "[R]4. IP & Brand Dilution:",
        "Ungoverned AI visuals, copy or recipe tweaks weaken trademarks.",
        "[R]5. Hallucinated Site Forecasts:",
        "Over-trusting AI footfall estimates traps units in 3-year REIT leases.",
    ],
    line_step=15.0,
)
grey_card_left_red(
    c,
    522,
    134,
    278,
    244,
    "The 2027 Guardrail Protocol",
    [
        "[B]Step 1: 70%-80% Human Standard",
        "Standardize core workflows BEFORE",
        "adding any AI automation layer.",
        "",
        "[B]Step 2: Ops Manual AI Policy",
        "Embed an explicit AI & Data",
        "Guardrail Policy specifying:",
        "- Approved HQ-vetted tools",
        "- Off-limits PDPA & IP data",
        "- Out-of-band transfer verification",
        "",
        "[R]Step 3: Centralised Knowledge",
        "Keep RAG bots & brand templates",
        "governed centrally by HQ.",
    ],
    line_step=14.2,
)
hard_truth_box(
    c,
    42,
    50,
    758,
    66,
    "\"My Rule of Thumb for 2027: Standardize 70%-80% of your core human workflows first. Layer AI only where",
    "it genuinely improves speed or consistency - behind a binding AI & Data Guardrail Policy.\"",
)
bottom_chrome(c, 13)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 14: PROPRIETARY FT SYNERGIST PRACTITIONER ADVANTAGE & 90-DAY PLAN
# ==============================================================================
c = []
top_chrome(c, "WHY BATTLE-TESTED BEATS THEORY + YOUR 90-DAY ACTION PLAN", "FT SYNERGIST APPROACH")
grey_card_left_red(
    c,
    42,
    134,
    366,
    244,
    "The FT Synergist Practitioner Advantage",
    [
        "[B]Lived Founder-to-Exit Track Record:",
        "Hands-on scaling experience with I Can Read and building",
        "Adam Khoo Learning Centre from scratch to a 2018 exit.",
        "",
        "[B]Compressing 12-18 Months of Trial & Error:",
        "Navigating grey zones templates miss: Year-4 REIT rent",
        "escalations, HQ supply margins & spotting real operators.",
        "",
        "[R]Verified Institutional Credentials:",
        "- SS 680:2021-Certified Management Consultant",
        "  (TUV SUD | License SCMC-1810-P0236)",
        "- Listed on IPOS GoBusiness IP Grow Directory:",
        "  Branding Strategy | Innovation Consultancy |",
        "  IP Brokerage & Licensing | IP Strategy Consulting",
    ],
    line_step=13.5,
)
grey_card_left_red(
    c,
    434,
    134,
    366,
    244,
    "Your Immediate 90-Day Pre-2027 Action Plan",
    [
        "[R]Days 1-15: Franchise-Readiness & P&L Audit",
        "Run the 4-question gut check; model 3%-7% royalties",
        "+ 1%-3% levy against actual REIT rent & PWM payroll.",
        "[R]Days 16-30: IPOS & ASEAN Trademark Audit",
        "Audit registrable marks and isolate trade secrets.",
        "[R]Days 31-45: EDGE Grant & EIS Scoping",
        "Scope Business Strategic Planning (up to 50% SME) or",
        "Internationalisation (up to 70% SME) BEFORE starting.",
        "[R]Days 46-60: BGP Corppass Submission",
        "Submit applicant-only grant application cleanly.",
        "[R]Days 61-90: Blueprint & Pilot Kickoff",
        "Initiate 80-150p Ops Manual & FLAsia 2027 timeline.",
    ],
    line_step=14.0,
)
hard_truth_box(
    c,
    42,
    50,
    758,
    66,
    "\"Franchise & Licensing spans both IP Strategy (royalties, trade secrets, licensing) and Internationalisation",
    "(ASEAN master franchising). Structure both cleanly from Day 1.\"",
)
bottom_chrome(c, 14)
slides.append("\n".join(c))

# ==============================================================================
# SLIDE 15: CLOSING EXECUTIVE CTA SLIDE
# ==============================================================================
c = []
c.append(f"1 1 1 rg 0 0 {W} {H} re f")
c.append(f"{RED} rg 42 468 72 6 re f")
c.append(f"BT /F2 12 Tf {RED} rg 42 440 Td (FT SYNERGIST) Tj ET")
c.append(
    f"BT /F2 23.5 Tf {RED} rg 52 346 Td "
    "(Ready to turn your profitable Singapore business) Tj ET"
)
c.append(
    f"BT /F2 23.5 Tf {RED} rg 96 312 Td "
    "(into a scalable, grant-supported 2027 franchise?) Tj ET"
)
c.append(
    "BT /F1 12.5 Tf 0.22 0.22 0.25 rg 76 260 Td "
    "(Book a 60-Minute Franchise & IP Strategy Sprint to stress-test your unit economics & EDGE eligibility.) Tj ET"
)
c.append("0.82 0.82 0.84 RG 0.8 w 52 216 m 790 216 l S")
c.append(f"BT /F2 12 Tf {RED} rg 310 184 Td (Frederick Tan  |  FT Synergist) Tj ET")
c.append(
    f"BT /F1 9.5 Tf {MUTED} rg 178 164 Td "
    "(Principal Management Consultant  |  SS 680:2021-Certified Management Consultant | TUV SUD | SCMC-1810-P0236) Tj ET"
)
c.append(
    f"BT /F1 10.2 Tf {MUTED} rg 182 144 Td "
    "(www.ftsynergist.com/franchise-consultant  |  www.ftsynergist.com/edge-grant  |  fredtan@ftsynergist.com) Tj ET"
)

c.append(f"BT /F2 10.5 Tf {RED} rg 48 102 Td (COMPANION ARTICLE & GRANT CHECK) Tj ET")
c.append(
    f"BT /F1 9.2 Tf {DARK} rg 48 82 Td "
    "(Read the full practitioner article live 22 December 2026 on www.franchise.sg (How to Franchise Your Business in Singapore: 2027 Blueprint).) Tj ET"
)
c.append(
    f"BT /F2 9.2 Tf {DARK} rg 48 64 Td "
    "(Check EDGE Grant eligibility (up to 50% SME Business Strategy / up to 70% SME Internationalisation) BEFORE starting work or paying deposits.) Tj ET"
)
bottom_chrome(c, 15)
slides.append("\n".join(c))

# ==============================================================================
# BUILD PDF (Pure Vector PDF 1.4 with Standard Helvetica / Helvetica-Bold)
# ==============================================================================
objs = []


def add_obj(content):
    objs.append(content)
    return len(objs)


font1_id = add_obj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
font2_id = add_obj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")

page_ids = []
for s in slides:
    stream_bytes = s.encode("cp1252", "replace")
    c_id = add_obj(f"<< /Length {len(stream_bytes)} >>\nstream\n{s}\nendstream")
    p_id = add_obj(
        f"<< /Type /Page /Parent PAGES_ID 0 R /MediaBox [0 0 {W} {H}] "
        f"/Resources << /Font << /F1 {font1_id} 0 R /F2 {font2_id} 0 R >> >> /Contents {c_id} 0 R >>"
    )
    page_ids.append(p_id)

kids_str = " ".join(f"{pid} 0 R" for pid in page_ids)
pages_id = add_obj(f"<< /Type /Pages /Kids [{kids_str}] /Count {len(page_ids)} >>")
catalog_id = add_obj(f"<< /Type /Catalog /Pages {pages_id} 0 R >>")

objs = [o.replace("PAGES_ID", str(pages_id)) for o in objs]

out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
offsets = []
for idx, o in enumerate(objs, 1):
    offsets.append(len(out))
    out.extend(f"{idx} 0 obj\n{o}\nendobj\n".encode("cp1252", "replace"))

xref_pos = len(out)
out.extend(f"xref\n0 {len(objs)+1}\n0000000000 65535 f \n".encode("cp1252"))
for off in offsets:
    out.extend(f"{off:010d} 00000 n \n".encode("cp1252"))
out.extend(
    f"trailer\n<< /Size {len(objs)+1} /Root {catalog_id} 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("cp1252")
)

out_path = "public/ft-synergist-franchise-your-business-singapore-2027-blueprint.pdf"
with open(out_path, "wb") as f:
    f.write(out)

reader = pypdf.PdfReader(out_path)
print(f"Generated {out_path} | Pages: {len(reader.pages)} | Bytes: {len(out)}")
for i, page in enumerate(reader.pages, 1):
    first_line = page.extract_text().splitlines()[0] if page.extract_text() else ""
    print(f"  Slide {i:02d}: {first_line[:90]}")

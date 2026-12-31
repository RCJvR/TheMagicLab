"""
The Magic Lab — search-engine build step.

    python scripts/seo-build.py          # rewrite pages, sitemap.xml, robots.txt
    python scripts/seo-build.py --check  # report only, change nothing

Run it after adding or renaming lessons. For every page Google should find it
writes one generated block straight after <title> (description, canonical URL,
English/Afrikaans alternates, social-card tags, structured data), between
<!-- ml-seo --> markers, so edit this script, never the block. It also:

- gives lessons a descriptive <title> ("Topic — Grade 10 Physics | The Magic Lab")
- marks lessons window.MLLessonPreview (require-auth.js then shows anyone
  without access the lesson's header and first section, and a sign-up panel)
- opens the tool hubs to everyone (window.MLPublicPreview)
- marks private pages (accounts, dashboards, payments) noindex
- writes sitemap.xml (with hreflang alternates) and robots.txt
"""
import html, json, os, re, subprocess, sys

SITE = 'https://themagiclab.co.za'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OG_IMAGE = SITE + '/assets/og-card.png?v=3'
# Per-tool social cards (rendered by scripts/build-og-cards.js into assets/og/).
# A page uses its tool's card, the Afrikaans one on .af.html pages when it
# exists, and the site card otherwise.
OG_CARDS = ['code-conjurer', 'ai-oracle', 'java-genie', 'computer-codex', 'web-wizard', 'model-mage',
            'drawing-druid', 'science-sage', 'math-magician', 'spike-spellcaster', 'tech-tower',
            'robot-realm', 'time-turner', 'coding-cauldron']
# App pages that stay behind sign-in and out of Google, but still get a
# description and a card: link previews (WhatsApp, Facebook, Teams) read the
# page's tags without signing in, so a shared link shows the tool properly.
SHARE_ONLY = {
    'code-conjurer.html': 'Advanced Java for IT learners, Grades 10–12: classes, arrays, algorithms, exception handling and full OOP, in a browser-based IDE.',
    'ai-oracle.html': 'Understand how AI really works, learn to prompt well, and use AI ethically for studying, research and assignments. Grades 8–12.',
    'java-genie.html': 'Learn Java visually with turtle graphics, loops and interactive tutorials. Write real programs from day one. Grades 8–9.',
    'computer-codex.html': '229 theory lessons: Coding & Robotics for Grades 7–9, and CAT and IT for Grades 10–12, in separate CAPS and IEB tracks, each lesson with a quiz.',
    'web-wizard.html': 'Build websites in HTML and CSS with a live preview, in the browser. No server, no setup. Grades 8–9.',
    'model-mage-cad.html': 'Browser-based parametric CAD: sketch a profile, extrude it, cut holes and fillet edges, then export it for 3D printing.',
    'model-mage-circuits.html': 'Build circuits on a virtual breadboard, run a live simulation and program a microcontroller in code or blocks.',
    'spike-spellcaster/index.html': 'Code a LEGO® SPIKE Prime in Python or blocks, in the built-in simulator or on the real robot over Bluetooth. Built for WRO RoboMission.',
    'coding-cauldron/index.html': 'Code with blocks that click together: make sprites walk, talk and count on a stage, or program lights and a buzzer on a microcontroller board. Grades 4–6, in English and Afrikaans.',
    'robot-realm/index.html': 'Program and simulate robots in a 2D arena: motors, sensors, obstacles and line following. No hardware needed.',
    'time-turner.html': 'A weekly time-management planner: school, homework, activities, meals, chores and rest, planned around what the week is missing.',
    'math-magician/gr4/index.html': 'Grade 4 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook, in English and Afrikaans.',
    'math-magician/gr5/index.html': 'Grade 5 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook, in English and Afrikaans.',
    'math-magician/gr6/index.html': 'Grade 6 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook, in English and Afrikaans.',
    'math-magician/gr7/index.html': 'Grade 7 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook, in English and Afrikaans.',
    'math-magician/gr8/index.html': 'Grade 8 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook.',
    'math-magician/gr9/index.html': 'Grade 9 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook.',
    'math-magician/gr10/index.html': 'Grade 10 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook.',
    'math-magician/gr11/index.html': 'Grade 11 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook.',
    'math-magician/gr12/index.html': 'Grade 12 Mathematics, aligned to CAPS: every chapter as an interactive lesson with hands-on activities, practice questions and a workbook.',
    'math-magician/grapher.html': 'Plot functions and data on a clean coordinate grid in the browser: straight lines, parabolas, hyperbolas, exponentials and trig graphs.',
    'math-magician/geometry.html': 'Draw and measure geometry figures in the browser: points, lines, circles and angles, ready for worksheets and tests.',
    'math-magician/stats.html': 'Make statistics charts in the browser: bar graphs, histograms, pie charts, box-and-whisker plots and scatter plots from your own data.',
    'math-magician/probability.html': 'Draw tree diagrams and Venn diagrams for probability, and work out the answers step by step.',
    'math-magician/numberline.html': 'An interactive number line for integers, fractions, decimals and inequalities.',
    'math-magician/equations.html': 'Write mathematical equations and expressions neatly, ready to copy into worksheets, tests and slides.',
    'math-magician/manipulatives.html': 'Virtual fraction strips and algebra tiles: build, compare and simplify fractions and expressions by hand.',
    'math-magician/timeline.html': 'Draw finance timelines for simple and compound interest, annuities and loans, as used in Grade 10–12 Mathematics.',
    'math-magician/worksheet.html': 'Build a maths worksheet from ready-made questions and diagrams, then print it.',
    'math-magician/toolbox.html': 'Mathematics tools for teachers: graphs, geometry, statistics, probability, number lines and worksheets in one place.',
    'science-sage/chemistry.html': 'Balance chemical equations and work through mole calculations step by step, for Grade 10–12 Physical Sciences.',
    'science-sage/circuits.html': 'Build series and parallel circuits and draw clean circuit diagrams with the standard symbols.',
    'science-sage/forces.html': 'Draw force diagrams and free-body diagrams with labelled forces, for Physical Sciences.',
    'science-sage/genetics.html': 'Punnett squares, pedigrees and monohybrid and dihybrid crosses, worked out step by step, for Life Sciences.',
    'science-sage/lab-graph.html': 'Turn practical results into a proper graph: enter your data, choose the axes and draw a line of best fit.',
    'science-sage/motion.html': 'Position, velocity and acceleration graphs for motion in a straight line, drawn from your own values.',
    'science-sage/reaction-graphs.html': 'Draw energy profiles, rate graphs and equilibrium graphs for chemical reactions.',
    'science-sage/toolbox.html': 'Science tools for teachers: circuits, force diagrams, motion graphs, genetics, equations and lab graphs in one place.',
    'memory-mirror.html': 'Flashcards for exam revision, chapter by chapter: Mathematics Grades 4–12 and the sciences, in English and Afrikaans.',
    'join.html': 'Your teacher has invited you to a class. Tap the link, make a free account or sign in, and you are in the class.',
    'test-tome.html': 'Self-marking tests and mock exams for Natural Sciences, Physical Sciences, Life Sciences, Mathematics and Coding & Robotics.',
    'question-bank.html': 'Build a sectioned, school-style practice paper from a bank of questions, then print it or save it as a PDF.',
    'mock-exams/index.html': 'Grade 12 mock examinations in Mathematics, Physical Sciences and Life Sciences, with memos.',
}


def og_image(rel):
    if rel == 'spike-spellcaster/pictures.html': return SITE + '/assets/og/picture-robot.png?v=5'   # a screenshot of the page
    if rel == 'math-magician/toy-room/index.html': return SITE + '/assets/og/toy-room.png'   # a screenshot of the Grade 2 shelf
    base = (rel.split('/')[1] if rel.startswith('tools/') else rel.split('/')[0]).replace('.html', '')
    tool = next((t for t in OG_CARDS if base == t or base.startswith(t + '-')), None)
    if not tool: return OG_IMAGE
    if rel.endswith('.af.html') and os.path.exists(os.path.join(ROOT, 'assets', 'og', tool + '-af.png')):
        tool += '-af'
    # bump a card's number after re-rendering it, so WhatsApp and Facebook fetch the new image
    v = CARD_VERSION.get(tool, 6)
    return SITE + '/assets/og/' + tool + '.png' + ('?v=' + str(v) if v else '')
CARD_VERSION = {'picture-robot': 5}  # by card id; cards not named here use the default in og_image (6 since December 2026: plain tool names)
ORG = {'@type': 'Organization', 'name': 'The Magic Lab', 'url': SITE + '/',
       'logo': SITE + '/assets/logo-prism.svg'}
CHECK = '--check' in sys.argv

# Pages written by hand: title (None keeps the page's own), description.
PAGES = {
    'index.html': ('The Magic Lab: maths, science and coding for Grades 4 to 12',
                   'Interactive lessons, simulations and practice tests for South African learners and teachers, in line with CAPS and IEB. In English and Afrikaans.'),
    'pricing.html': ('Pricing — The Magic Lab',
                     'R45 per learner or teacher per term for every Magic Lab tool. Start with a free 30-day trial, or ask for a quote for your whole school.'),
    'pitch.html': ('About The Magic Lab — Reimagining STEM education in South Africa',
                   'Why The Magic Lab exists: interactive, curriculum-aligned STEM tools that run in any browser, built for South African learners and the teachers who teach them.'),
    'subjects.html': (None, None),
    'album.html': (None, None),
    'building.html': (None, None),
    'privacy.html': (None, 'How The Magic Lab collects, uses and protects personal information, in line with POPIA.'),
    'terms.html': (None, 'The terms of use for The Magic Lab’s STEM learning tools.'),
    'french-tutor.html': ('French Tutor — Listening, reading, writing and speaking practice | The Magic Lab',
                          'Practise French listening, reading, writing and speaking with real corrections, and a conversation partner whenever you need one.'),
    'mosaic-mage.html': (None, 'Mosaic Planner: design colourful pixel mosaics and patterns in the browser.'),
    'timer-talisman.html': (None, None),
    # one landing page per free timer, so each can be found on its own (their own title and description)
    'pomodoro-timer.html': (None, None),
    'countdown-timer.html': (None, None),
    'exam-timer.html': (None, None),
    'exam-enchanter.html': (None, 'A free exam study planner: add your subjects, see your exams on the calendar, click to add study sessions and drag them to fit, then save the plan as a phone or computer wallpaper.'),
    'math-magician/calculator.html': ('Free online scientific calculator — Mathematics',
                                      'A free scientific calculator in the browser, laid out like the ones South African learners use in class and exams.'),
    'spike-spellcaster/pictures.html': ('Picture Robot: coding with picture blocks for Grades 1 to 3 | The Magic Lab',
                                        'Drive a robot with picture blocks. 60 free puzzles for Grades 1 to 3, no reading and no sign-in needed, in English and Afrikaans.'),
    'math-magician/toy-room/index.html': ('The toy room: maths for Grades 1 to 3 | The Magic Lab',
                                          'Wooden maths toys for Grades 1 to 3: number bonds, adding tens, double and half, times tables, division, fractions and telling the time, in English and Afrikaans.'),
    'wro-mat-planner/index.html': (None, None),
    'wro-mat-planner/junior.html': (None, None),
    'wro-mat-planner/elementary.html': (None, None),
}
HUBS = {
    'science-sage/index.html': ('Science — CAPS Natural, Life & Physical Sciences, Grades 4–12',
                                'Interactive science lessons for Grades 4–12, aligned to CAPS (NSC) and IEB: Natural Sciences, Life Sciences and Physical Sciences, each with simulations, practice questions and a workbook, in English and Afrikaans.'),
    'tech-tower/index.html': ('Technology — CAPS lessons for Grades 7 to 9',
                              'CAPS-aligned Technology lessons for Grades 7 to 9: design, structures, mechanical systems, electrical systems and processing, with simulations and practice, in English and Afrikaans.'),
    'drawing-druid/index.html': ('Engineering Graphics & Design (EGD), Grades 10–12',
                                 'Interactive Engineering Graphics & Design for Grades 10–12: step-by-step constructions, orthographic and isometric drawing, perspective, loci, solid geometry and the civil, mechanical and electrical drawings in the CAPS curriculum.'),
    'math-magician/index.html': ('Mathematics — CAPS, Grades 4–12',
                                 'Interactive mathematics lessons, guided practice and workbook exercises for Grades 4–12, aligned to the South African curriculum, plus graphing, geometry and statistics tools.'),
    'model-mage.html': ('Circuits and 3D Design — CAD workshop and circuit simulator',
                        'Sketch and 3D-print parts in a browser-based CAD workshop, or build working circuits and program a microcontroller in the Circuit Simulator. For Grades 8–12.'),
}
NOINDEX = ['account.html', 'admin.html', 'dashboard-student.html', 'dashboard-teacher.html',
           'payment-success.html', 'payment-cancelled.html', 'reset-password.html', 'school-admin.html',
           'arena.html', 'arena-host.html', 'time-turner.html', 'time-turner-checkin.html', 'pitch-deck.html', 'memory-mirror.html', 'timer-talisman-display.html', 'timer.html', 'test-tome.html', 'join.html']
# interactive Drawing Druid chapters (resources and exam tasks stay members-only)
# one page per maths grade, one address per topic (?topic=101): open to read up to the sign-up panel
MATHS = {f'math-magician/gr{g}/index.html': g for g in range(4, 13)}
TOOLS = {'science-sage': 'Science', 'tech-tower': 'Technology', 'drawing-druid': 'Engineering Graphics and Design', 'coding-cauldron': 'Block Coding'}
DD_SKIP = {'resources.html', 'course-drawings.html', 'practical-assessment-task.html'}


def lesson_pages():
    out = []
    for tool in ('science-sage', 'tech-tower', 'coding-cauldron'):
        for d, _, fs in os.walk(os.path.join(ROOT, tool)):
            rel = os.path.relpath(d, ROOT).replace(os.sep, '/')
            if not re.match(r'^[a-z-]+/gr\d+', rel): continue
            out += [rel + '/' + f for f in fs if f.endswith('.html')]
    dd = os.path.join(ROOT, 'drawing-druid', 'chapters')
    out += ['drawing-druid/chapters/' + f for f in os.listdir(dd) if f.endswith('.html') and f not in DD_SKIP]
    return sorted(out)


def text(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()


def clip(s, n=158):
    if len(s) <= n: return s
    s = s[:n].rsplit(' ', 1)[0].rstrip(',;:—-')
    return s + '…'


def attr(s):
    return html.escape(s, quote=True)


def first(pat, s):
    m = re.search(pat, s, re.S)
    return m.group(1) if m else ''


def tool_name(title):
    title = html.unescape(title)
    if '|' in title: return title.rsplit('|', 1)[1].strip()   # a title this script already wrote
    parts = re.split(r'\s+[—–-]\s+', title)
    name = parts[-1].strip() if len(parts) > 1 else 'The Magic Lab'
    return re.sub(r'\s+Gr\s*\d+$', '', name)


def url(rel):
    return SITE + '/' + ('' if rel == 'index.html' else rel)


def twin(rel):
    """(en, af) paths when the page has an Afrikaans twin, else None."""
    if rel.endswith('.af.html'):
        en = rel[:-8] + '.html'
        return (en, rel) if os.path.exists(os.path.join(ROOT, en)) else None
    af = rel[:-5] + '.af.html'
    return (rel, af) if os.path.exists(os.path.join(ROOT, af)) else None


def lesson_meta(rel, s):
    af = rel.endswith('.af.html')
    h1 = text(first(r'<h1[^>]*class="lesson-title"[^>]*>(.*?)</h1>', s) or first(r'<h1[^>]*>(.*?)</h1>', s))
    sub = text(first(r'<p class="lesson-sub"[^>]*>(.*?)</p>', s))
    tag = text(first(r'<div class="lesson-tag"[^>]*>(.*?)</div>', s))
    tool = TOOLS[rel.split('/')[0]]
    parts = [p.strip() for p in tag.split('·')] if tag else []
    grade = parts[0] if parts and re.match(r'(Grade|Graad)\s*\d+', parts[0]) else ''
    gnum = int(re.search(r'\d+', grade).group()) if grade else 0
    if rel.startswith('tech-tower/'):
        subject = 'Tegnologie' if af else 'Technology'
    elif rel.startswith('coding-cauldron/'):
        subject = 'Kodering en Robotika' if af else 'Coding and Robotics'
    elif rel.startswith('drawing-druid/'):
        subject, grade = 'EGD', ('Graad 10–12' if af else 'Grade 10–12')
    elif gnum >= 10 and '/life/' in rel:
        subject = 'Lewenswetenskappe' if af else 'Life Sciences'
    elif gnum >= 10 and len(parts) > 1:
        subject = parts[1]
    else:
        subject = 'Natuurwetenskappe' if af else 'Natural Sciences'
    level = f'{grade} {subject}'.strip()
    # Google cuts long titles: the fullest one that fits, and the topic and grade always come first
    caps = 'KABV' if af else 'CAPS'
    site = 'The Magic Lab'
    options = ([f'{h1} — {level} ({caps}) | {site}', f'{h1} — {level} | {site}', f'{h1} — {level} ({caps})', f'{h1} — {level}']
               if level else [f'{h1} | {site}'])
    title = next((t for t in options if len(t) <= 65), options[-1])
    if not sub:   # no line under the title: the lesson's first real paragraph
        body = s.split('class="lesson-body', 1)[-1] if 'class="lesson-body' in s else ''
        sub = next((t for t in map(text, re.findall(r'<p(?:\s[^>]*)?>(.*?)</p>', body, re.S)[:6]) if len(t) >= 50), '')
    # say what the page holds, when there is room for it after the lesson's own words
    tabs = set(re.findall(r'''class="tab-btn[^"]*"[^>]*onclick="\w+\('(\w+)\'''', s))
    extra = ''
    if 'practice' in tabs and tabs & {'explore', 'simulate'}: extra = ' Met ’n simulasie en oefenvrae.' if af else ' With a simulation and practice questions.'
    elif 'practice' in tabs: extra = ' Met oefenvrae en ’n werkboek.' if af else ' With practice questions and a workbook.'
    desc = sub or h1
    if desc[-1] not in '.!?…': desc += '.'
    desc = desc + extra if len(desc + extra) <= 158 else clip(sub or h1)
    return h1, title, desc, level, subject, grade


def build_block(rel, s, kind, title, desc, extra=None):
    af = rel.endswith('.af.html') or s[:400].find('lang="af"') >= 0
    lines = ['<!-- ml-seo: generated by scripts/seo-build.py, edit the script not this block -->']
    lines.append(f'<meta name="description" content="{attr(desc)}">')
    lines.append(f'<link rel="canonical" href="{url(rel)}">')
    tw = twin(rel)
    if tw:
        lines.append(f'<link rel="alternate" hreflang="en-ZA" href="{url(tw[0])}">')
        lines.append(f'<link rel="alternate" hreflang="af-ZA" href="{url(tw[1])}">')
        lines.append(f'<link rel="alternate" hreflang="x-default" href="{url(tw[0])}">')
    og = {'og:type': 'article' if kind == 'lesson' else 'website', 'og:site_name': 'The Magic Lab',
          'og:title': title, 'og:description': desc, 'og:url': url(rel), 'og:image': og_image(rel),
          'og:image:width': '1200', 'og:image:height': '630', 'og:locale': 'af_ZA' if af else 'en_ZA'}
    lines += [f'<meta property="{k}" content="{attr(v)}">' for k, v in og.items()]
    lines.append('<meta name="twitter:card" content="summary_large_image">')
    if extra:
        lines.append('<script type="application/ld+json">' + json.dumps(extra, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    lines.append('<!-- /ml-seo -->')
    return '\n'.join(lines)


def charset_first(s):
    """<meta charset> must sit in the first 1024 bytes; put it first in <head>."""
    m = re.search(r'\s*<meta charset="[^"]*">', s)
    if not m or len(s[:m.start()].encode('utf-8')) < 900: return s
    tag = m.group().strip()
    s = s[:m.start()] + s[m.end():]
    h = re.search(r'<head[^>]*>', s)
    return s[:h.end()] + '\n  ' + tag + s[h.end():]


def put_block(s, block):
    s = charset_first(s)
    s = re.sub(r'\n?<!-- ml-seo:.*?<!-- /ml-seo -->', '', s, flags=re.S)
    m = re.search(r'</title>', s)
    return s[:m.end()] + '\n' + block + s[m.end():]


def set_title(s, title):
    return re.sub(r'<title>.*?</title>', '<title>' + attr(title).replace('&#x27;', '’') + '</title>', s, count=1, flags=re.S)


def set_flag(s, flag):
    """Declare window.<flag> just before require-auth.js loads."""
    if re.search(r'window\.ML(Public|Lesson)Preview\s*=\s*true', s):
        if flag == 'MLPublicPreview' or 'MLPublicPreview' in s: return s
        return re.sub(r'window\.MLLessonPreview\s*=\s*true', 'window.' + flag + ' = true', s)
    m = re.search(r'<script[^>]*src="[^"]*require-auth\.js"[^>]*></script>', s)
    if not m: return s
    return s[:m.start()] + f'<script>window.{flag} = true;</script>\n' + s[m.start():]


def lastmod(rel):
    try:
        out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', rel], cwd=ROOT, capture_output=True, text=True).stdout.strip()
        return out or None
    except Exception:
        return None


def main():
    changed, indexable = [], []
    # never mix generated changes into someone's unfinished edits
    dirty = set(l[3:].strip().strip('"') for l in subprocess.run(['git', 'status', '--porcelain'], cwd=ROOT,
                capture_output=True, text=True).stdout.splitlines() if l[:2].strip() == 'M')

    def save(rel, s, orig):
        # (a page this script has already processed is fair game: its pending changes are
        # ours; so is a page another build script just generated)
        if s != orig and rel in dirty and '<!-- ml-seo' not in orig and 'Generated by scripts/' not in orig[:400]:
            print('  skipped (has uncommitted changes):', rel)
            return
        if s != orig:
            changed.append(rel)
            if not CHECK: open(os.path.join(ROOT, rel), 'w', encoding='utf-8', newline='').write(s)

    for rel in lesson_pages():
        p = os.path.join(ROOT, rel)
        orig = s = open(p, encoding='utf-8').read()
        h1, title, desc, level, subject, grade = lesson_meta(rel, s)
        public = 'MLPublicPreview' in s
        af = rel.endswith('.af.html')
        tool = TOOLS[rel.split('/')[0]]
        hub = rel.split('/')[0] + '/index.html'
        if rel.startswith('coding-cauldron/'): hub = 'tools/coding-cauldron.html'   # the app itself is behind sign-in
        ld = [{
            '@context': 'https://schema.org', '@type': 'LearningResource', 'name': h1, 'description': desc,
            'url': url(rel), 'inLanguage': 'af-ZA' if af else 'en-ZA', 'learningResourceType': 'Lesson',
            'educationalLevel': grade or None, 'provider': ORG, 'isAccessibleForFree': public,
            'educationalAlignment': {'@type': 'AlignmentObject', 'alignmentType': 'educationalSubject',
                                     'educationalFramework': 'CAPS', 'targetName': subject},
            'audience': {'@type': 'EducationalAudience', 'educationalRole': 'student'},
            'isPartOf': {'@type': 'WebSite', 'name': 'The Magic Lab', 'url': SITE + '/'},
        }, {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
                {'@type': 'ListItem', 'position': 1, 'name': 'The Magic Lab', 'item': SITE + '/'},
                {'@type': 'ListItem', 'position': 2, 'name': tool.strip(), 'item': url(hub)},
                {'@type': 'ListItem', 'position': 3, 'name': h1, 'item': url(rel)}]}]
        if not public:
            ld[0]['hasPart'] = {'@type': 'WebPageElement', 'isAccessibleForFree': False, 'cssSelector': '.ml-paywalled'}
        ld[0] = {k: v for k, v in ld[0].items() if v is not None}
        s = set_title(s, title)
        s = put_block(s, build_block(rel, s, 'lesson', title, desc, ld))
        if not public: s = set_flag(s, 'MLLessonPreview')
        save(rel, s, orig)
        indexable.append(rel)

    # public tool pages from scripts/build-tool-pages.py: their own title and description
    tool_pages = {'tools/' + f: (None, None) for f in sorted(os.listdir(os.path.join(ROOT, 'tools')))
                  if f.endswith('.html')} if os.path.isdir(os.path.join(ROOT, 'tools')) else {}
    for rel, (title, desc) in list(PAGES.items()) + list(HUBS.items()) + list(tool_pages.items()):
        p = os.path.join(ROOT, rel)
        if not os.path.exists(p): continue
        orig = s = open(p, encoding='utf-8').read()
        if title: s = set_title(s, title)
        title = text(first(r'<title>(.*?)</title>', s))
        desc = desc or text(first(r'<meta\s+name="description"\s+content="(.*?)"', s)) or title
        ld = None
        if rel == 'index.html':
            ld = [dict(ORG, **{'@context': 'https://schema.org', 'description': desc, 'areaServed': 'ZA'}),
                  {'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'The Magic Lab', 'url': SITE + '/', 'inLanguage': ['en-ZA', 'af-ZA']}]
        elif rel in HUBS:
            ld = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': title, 'description': desc,
                  'url': url(rel), 'isPartOf': {'@type': 'WebSite', 'name': 'The Magic Lab', 'url': SITE + '/'}}
            s = set_flag(s, 'MLPublicPreview')
        # an existing hand-written description gives way to the generated one
        s = re.sub(r'\n?\s*<meta\s+name="description"\s+content="[^"]*">', '', s, count=1) if '<!-- ml-seo' not in s else s
        s = put_block(s, build_block(rel, s, 'page', title, desc, ld))
        save(rel, s, orig)
        indexable.append(rel)

    for rel, desc in SHARE_ONLY.items():
        p = os.path.join(ROOT, rel)
        if not os.path.exists(p): continue
        orig = s = open(p, encoding='utf-8').read()
        if rel in MATHS:
            g = MATHS[rel]
            title = f'Grade {g} Maths: CAPS lessons, practice and worked answers | The Magic Lab'
            s = set_title(s, title)
            ld = {'@context': 'https://schema.org', '@type': 'LearningResource', 'name': f'Grade {g} Mathematics', 'description': desc,
                  'inLanguage': ['en-ZA', 'af-ZA'], 'learningResourceType': 'Lesson', 'educationalLevel': f'Grade {g}', 'provider': ORG,
                  'isAccessibleForFree': False,
                  'educationalAlignment': {'@type': 'AlignmentObject', 'alignmentType': 'educationalSubject', 'educationalFramework': 'CAPS', 'targetName': 'Mathematics'},
                  'hasPart': {'@type': 'WebPageElement', 'isAccessibleForFree': False, 'cssSelector': '.ml-paywalled'}}
            block = build_block(rel, s, 'page', title, desc, ld)
            # math-magician/topic-head.js writes the canonical link, because it depends on the topic
            s = put_block(s, re.sub(r'<link rel="canonical"[^>]*>\n', '', block))
            s = set_flag(s, 'MLLessonPreview')
            save(rel, s, orig)
            indexable.append(rel)
            continue
        title = text(first(r'<title>(.*?)</title>', s))
        s = re.sub(r'\n?\s*<meta\s+name="description"\s+content="[^"]*">', '', s, count=1) if '<!-- ml-seo' not in s else s
        s = put_block(s, build_block(rel, s, 'page', title, desc))
        save(rel, s, orig)

    for rel in NOINDEX:
        p = os.path.join(ROOT, rel)
        if not os.path.exists(p): continue
        orig = s = open(p, encoding='utf-8').read()
        if 'name="robots"' not in s:
            s = re.sub(r'(<meta charset="[^"]*">)', r'\1\n  <meta name="robots" content="noindex">', s, count=1)
        save(rel, s, orig)

    # sitemap: every indexable page, with its language twin
    items = []
    for rel in sorted(set(indexable), key=lambda r: (r != 'index.html', r)):
        alt = ''
        tw = twin(rel)
        if tw:
            alt = ''.join(f'\n    <xhtml:link rel="alternate" hreflang="{h}" href="{url(u)}"/>'
                          for h, u in (('en-ZA', tw[0]), ('af-ZA', tw[1]), ('x-default', tw[0])))
        lm = lastmod(rel)
        items.append(f'  <url>\n    <loc>{url(rel)}</loc>' + (f'\n    <lastmod>{lm}</lastmod>' if lm else '') + alt + '\n  </url>')
    for rel in MATHS:
        folder = os.path.join(ROOT, os.path.dirname(rel))
        files = sorted((f for f in os.listdir(folder) if re.fullmatch(r'ch\d+\.js', f)), key=lambda f: int(f[2:-3]))
        for f in files:
            lm = lastmod(os.path.dirname(rel) + '/' + f)
            src = open(os.path.join(folder, f), encoding='utf-8').read()
            for t, nm in re.findall(r'(?:^|[{,])\s*"?id"?:\s*(\d+),(?:\s*"?chapter"?:\s*\d+,)?\s*"?name"?:\s*(.*)', src, re.M):
                if 'exam focus' in nm.lower(): continue   # two lines and a set of questions: nothing to read
                items.append(f'  <url>\n    <loc>{url(rel)}?topic={t}</loc>' + (f'\n    <lastmod>{lm}</lastmod>' if lm else '') + '\n  </url>')
    sitemap = ('<?xml version="1.0" encoding="UTF-8"?>\n'
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
               + '\n'.join(items) + '\n</urlset>\n')
    robots = ('# The Magic Lab\n'
              'User-agent: *\n'
              'Disallow: /supabase/\n'
              'Disallow: /scripts/\n'
              'Disallow: /mockups/\n'
              'Disallow: /*.sql$\n'
              'Disallow: /*.md$\n'
              # sign-in links and flashcard links on every lesson: hundreds of addresses with nothing to list
              'Disallow: /*?auth=required\n'
              'Disallow: /memory-mirror.html?lesson=\n'
              '\n'
              f'Sitemap: {SITE}/sitemap.xml\n')
    for name, body in (('sitemap.xml', sitemap), ('robots.txt', robots)):
        p = os.path.join(ROOT, name)
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != body:
            changed.append(name)
            if not CHECK: open(p, 'w', encoding='utf-8', newline='\n').write(body)

    print(f'{len(indexable)} indexable pages, {len(changed)} files {"would change" if CHECK else "changed"}')


if __name__ == '__main__':
    main()

from pathlib import Path
from html import escape

OUT = Path(r"C:/ai-agent-tools/career/portfolio-site/public/covers")
OUT.mkdir(parents=True, exist_ok=True)
COVERS = {
  'portfolio-overview.svg': ('AI SYSTEMS PORTFOLIO', ['INPUT', 'RULES', 'HUMAN GATE', 'OUTPUT', 'READ-BACK'], '#b7d4bf'),
  'script-engine.svg': ('SHORT-VIDEO SCRIPT ENGINE', ['PROFILE', 'SCENE', 'REAL SPEECH', 'SCRIPT', 'QA'], '#b7d4bf'),
  'audit-system.svg': ('SHORT-VIDEO AUDIT SYSTEM', ['ACCOUNT', '10 VIDEOS', '5-LAYER AUDIT', 'REPORT', 'PDF QA'], '#e5c178'),
  'outreach-system.svg': ('OUTREACH + EMAIL SYSTEM', ['DE-DUPE', 'PUBLIC LEAD', 'VERIFY', 'HUMAN GATE', 'SENT CHECK'], '#d88364'),
  'line-quiz.svg': ('LINE LEARNING SYSTEM', ['WEBHOOK', '15 QUESTIONS', 'SCORING', 'BLINDSPOT', 'FEEDBACK'], '#88aa82'),
  'line-service.svg': ('LINE AI SERVICE SYSTEM', ['MESSAGE', 'NEED GATE', 'CASE', 'DRIVE', 'HUMAN HANDOFF'], '#a9c8bb'),
  'slack-ai.svg': ('SHARED SLACK AI AGENT', ['TEAM MEMBERS', 'SLACK', 'ONE GATEWAY', 'ONE AGENT', 'THREADS'], '#9db8d2'),
  'social-api.svg': ('SOCIAL API PUBLISHING', ['RESEARCH', 'ASSET QA', 'HUMAN GATE', 'META API', 'READ-BACK'], '#d8a77c'),
  'agent-kanban.svg': ('AGENT KANBAN LAB', ['TASK', 'GEMINI', 'REVIEW', 'REPAIR', 'DONE?'], '#c78d74')
}

def make_svg(title, nodes, accent):
    width, height, node_w, gap = 1400, 820, 200, 36
    total = len(nodes)*node_w + (len(nodes)-1)*gap
    start, y = (width-total)//2, 395
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
      '<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".055"/></pattern><filter id="s"><feDropShadow dx="0" dy="18" stdDeviation="16" flood-opacity=".25"/></filter></defs>',
      '<rect width="1400" height="820" fill="#121711"/><rect width="1400" height="820" fill="url(#g)"/>',
      f'<circle cx="1180" cy="80" r="280" fill="{accent}" opacity=".09"/>',
      '<text x="72" y="76" fill="#f3efe5" font-family="ui-monospace,monospace" font-size="18" font-weight="700" letter-spacing="5">JIANG YOU-CHENG / SYSTEM CASE</text>',
      f'<text x="72" y="170" fill="#f3efe5" font-family="Georgia,serif" font-size="62" font-weight="700">{escape(title)}</text>',
      f'<rect x="72" y="205" width="92" height="6" fill="{accent}"/>']
    for i, node in enumerate(nodes):
        x = start + i*(node_w+gap)
        if i:
            x1, x2 = x-gap+8, x-8
            p.append(f'<path d="M{x1} {y+66}H{x2}" stroke="{accent}" stroke-width="3"/><path d="M{x2-10} {y+58}l10 8-10 8" fill="none" stroke="{accent}" stroke-width="3"/>')
        p += [f'<g filter="url(#s)"><rect x="{x}" y="{y}" width="{node_w}" height="132" rx="8" fill="#202a23" stroke="#f3efe5" stroke-opacity=".22"/>',
              f'<text x="{x+18}" y="{y+34}" fill="{accent}" font-family="ui-monospace,monospace" font-size="14" font-weight="700">0{i+1}</text>',
              f'<text x="{x+node_w/2}" y="{y+82}" text-anchor="middle" fill="#f3efe5" font-family="Arial,sans-serif" font-size="18" font-weight="700">{escape(node)}</text></g>']
    p += [f'<text x="72" y="720" fill="{accent}" font-family="ui-monospace,monospace" font-size="17" font-weight="700" letter-spacing="3">EVIDENCE-FIRST · HUMAN-GATED · READ-BACK VERIFIED</text>',
          '<text x="1328" y="720" text-anchor="end" fill="#f3efe5" fill-opacity=".45" font-family="ui-monospace,monospace" font-size="15">SYSTEM / NOT A VIDEO REEL</text>', '</svg>']
    return ''.join(p)

for filename, (title, nodes, accent) in COVERS.items():
    (OUT / filename).write_text(make_svg(title, nodes, accent), encoding='utf-8')
print(f'generated={len(COVERS)}')

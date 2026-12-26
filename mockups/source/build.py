import re,json
logic=open('logic.js').read()
INK,MUTE,LINE,GROUND,PANEL,ACC='#17242B','#54636B','#D3DBDE','#E9EEF0','#FFFFFF','#B4430F'
CSS=f"""body{{margin:0;background:{GROUND}}}
a{{color:{ACC}}}a:hover{{color:#7F2F0A}}
.app{{font-family:'IBM Plex Sans',system-ui,sans-serif;color:{INK};font-size:14px;font-variant-numeric:tabular-nums}}
.app button,.app input{{font:inherit;color:inherit}}
.b{{min-height:36px;padding:0 12px;border:1px solid {LINE};border-radius:6px;background:#fff;cursor:pointer}}
.b:hover{{border-color:{MUTE}}}.b:disabled{{color:#66747B;background:#F3F6F7;cursor:default}}
.app .go{{background:{ACC};border-color:{ACC};color:#fff;font-weight:600}}.app .go:hover{{background:#8F350B}}
.seg{{display:flex;border:1px solid {LINE};border-radius:6px;overflow:hidden;background:#fff}}
.seg button{{flex:1 1 0;min-height:34px;padding:0 8px;border:0;border-right:1px solid {LINE};background:none;cursor:pointer}}.seg button:last-child{{border-right:0}}
.app [aria-pressed=true],.app [aria-expanded=true]{{background:{INK};color:#fff}}
.n{{width:58px;min-height:32px;box-sizing:border-box;padding:0 6px;border:1px solid {LINE};border-radius:6px;background:#fff;text-align:right}}
input[type=range]{{accent-color:{ACC};width:100%;min-width:0;margin:0;height:24px;cursor:pointer}}
.app :focus-visible{{outline:2px solid {ACC};outline-offset:2px}}
h1,h2{{margin:0;font-size:14px;font-weight:600}}
.r{{display:grid;grid-template-columns:104px minmax(0,1fr) 58px;gap:10px;align-items:center;min-height:36px}}
.dk{{background:none}}
.t{{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px 6px;border:1px solid {LINE};border-radius:6px;background:#fff;cursor:pointer;font-size:12.5px;white-space:nowrap}}"""
def row(key,label,mn,mx,st,cls='r'):
    return f'''<div class="{cls}"><label for="{key}">{label}</label><input id="{key}" type="range" min="{mn}" max="{mx}" step="{st}" value="{{{{{key}}}}}" onChange="{{{{{key}Slide}}}}"><input class="n" aria-label="{label}, exact value" inputmode="decimal" value="{{{{{key}Txt}}}}" onChange="{{{{{key}Type}}}}" onBlur="{{{{settle}}}}" onKeyDown="{{{{enter}}}}"></div>'''
def num(key,label,style=''):
    return f'''<input class="n" style="{style}" aria-label="{label}" inputmode="decimal" value="{{{{{key}Txt}}}}" onChange="{{{{{key}Type}}}}" onBlur="{{{{settle}}}}" onKeyDown="{{{{enter}}}}">'''
def seg(key,opts,label,style=''):
    return f'<div class="seg" role="group" aria-label="{label}" style="{style}">'+''.join(f'<button type="button" aria-pressed="{{{{{key}_{k}}}}}" onClick="{{{{set_{key}_{k}}}}}">{t}</button>' for k,t in opts)+'</div>'
SH={'rect':('Box','M3 6H29V22H3Z'),'round':('Round','M16 4a12 10 0 1 0 .01 0Z'),'arch':('Arch','M4 24V14a12 10 0 0 1 24 0V24Z'),'leaf':('Leaf','M2 14Q16 -4 30 14Q16 32 2 14Z')}
def shapes(cols=5):
    s=f'<div role="group" aria-label="Outline" style="display:grid;grid-template-columns:repeat({cols},minmax(0,1fr));gap:6px">'
    for k,(t,d) in SH.items(): s+=f'<button type="button" class="t" aria-pressed="{{{{shape_{k}}}}}" onClick="{{{{set_shape_{k}}}}}"><svg width="32" height="28" viewBox="0 0 32 28" aria-hidden="true"><path d="{d}" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>{t}</button>'
    return s+'<button type="button" class="t" onClick="{{imp}}" style="border-style:dashed"><svg width="32" height="28" viewBox="0 0 32 28" aria-hidden="true"><path d="M16 4V18M10 12L16 18L22 12M5 24H27" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>Import</button></div>'
UNITS=seg('unit',[('mm','mm'),('cm','cm'),('in','inch')],'Units','flex:1 1 130px')
DENS=seg('density',[('even','Even'),('side','Side'),('centre','Centre'),('edge','Edge')],'Where cells are smaller')
LOOK=seg('look',[('frame','Frame'),('pieces','Pieces'),('lines','Lines')],'What you are making')
TOOLS=seg('tool',[('move','Move'),('add','Add'),('remove','Remove')],'Edit cells on the drawing','width:240px')
UNDO='''<button type="button" class="b" onClick="{{undo}}" disabled="{{noUndo}}">Undo</button><button type="button" class="b" onClick="{{redo}}" disabled="{{noRedo}}">Redo</button>'''
NOTE='''<sc-if value="{{hasNote}}" hint-placeholder-val="{{ false }}"><div role="status" style="position: absolute; left: 50%; top: 14px; transform: translateX(-50%); z-index: 5; display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 14px; border-radius: 6px; background: #17242B; color: #fff; width: max-content; max-width: 86%"><span>{{note}}</span><button type="button" onClick="{{shut}}" style="min-height: 30px; padding: 0 10px; border: 1px solid #72838B; border-radius: 5px; background: none; color: #fff; cursor: pointer">Close</button></div></sc-if>'''
def stage(dims=True):
    t='''<text x="{{wx}}" y="{{wy}}" font-size="{{fs}}" text-anchor="middle" fill="#17242B">{{wLab}}</text><text x="{{hx}}" y="{{hy}}" transform="{{hr}}" font-size="{{fs}}" text-anchor="middle" fill="#17242B">{{hLab}}</text>''' if dims else ''
    pal=['#1F5F8B','#E0A03A','#5B8C5A','#C65D3B','#7A6C9D']
    return '''<svg ref="{{svgRef}}" viewBox="{{view}}" role="img" aria-label="Voronoi pattern preview" onPointerDown="{{down}}" onPointerMove="{{move}}" onPointerUp="{{up}}" onPointerCancel="{{up}}" style="position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; user-select: none"><path d="{{mat}}" fill="#17242B" fill-rule="evenodd"></path><path d="{{edge}}" fill="#fff" stroke="#17242B" stroke-width="1.5" vector-effect="non-scaling-stroke"></path>'''+''.join(f'<path d="{{{{c{i}}}}}" fill="{c}"></path>' for i,c in enumerate(pal))+'''<path d="{{line}}" fill="none" stroke="#17242B" stroke-width="1.5" vector-effect="non-scaling-stroke"></path><path d="{{dots}}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke"></path><path d="{{dots}}" fill="none" stroke="#B4430F" stroke-width="6.5" stroke-linecap="round" vector-effect="non-scaling-stroke"></path><path d="{{dimW}}" fill="none" stroke="#54636B" stroke-width="1" vector-effect="non-scaling-stroke"></path><path d="{{dimH}}" fill="none" stroke="#54636B" stroke-width="1" vector-effect="non-scaling-stroke"></path>'''+t+'''<circle cx="{{ex}}" cy="{{ey}}" r="{{kr}}" fill="#fff" stroke="#B4430F" stroke-width="2" vector-effect="non-scaling-stroke" onPointerDown="{{grabE}}" style="cursor: ew-resize"></circle><circle cx="{{sx}}" cy="{{sy}}" r="{{kr}}" fill="#fff" stroke="#B4430F" stroke-width="2" vector-effect="non-scaling-stroke" onPointerDown="{{grabS}}" style="cursor: ns-resize"></circle><circle cx="{{cx}}" cy="{{cy}}" r="{{kr}}" fill="#B4430F" stroke="#B4430F" stroke-width="2" vector-effect="non-scaling-stroke" onPointerDown="{{grabC}}" style="cursor: nwse-resize"></circle></svg>'''
SIZE='<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px"><label>Width '+num('w','Width')+'</label><label>Height '+num('h','Height')+'</label>'+UNITS+'</div>'
SEC='padding: 12px 16px; border-bottom: 1px solid #D3DBDE; display: flex; flex-direction: column; gap: 6px'
def page(title,body,sub,h=800):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&amp;display=swap" rel="stylesheet">
<style>
{CSS}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":{h}}}}}'>
{logic.replace("class Component extends DCLogic {","class Component extends DCLogic {"+chr(10)+sub,1)}
</script>
</body>
</html>
'''
POINTS='<button type="button" class="b" aria-pressed="{{points}}" onClick="{{setPoints}}">Points</button>'
# A: everything in one panel
A=f'''<div class="app" style="min-height: 100vh; display: flex; flex-wrap: wrap; align-items: stretch">
<main style="flex: 999 1 560px; min-width: 0; min-height: 480px; display: flex; flex-direction: column">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 16px; background: #fff; border-bottom: 1px solid {LINE}"><h1 style="margin-right: auto; font-size: 16px">Voronoi editor</h1><span style="color: {MUTE}">Edit cells</span>{TOOLS}{POINTS}{UNDO}</div>
<div style="position: relative; flex: 1 1 420px; min-height: 420px">{NOTE}{stage()}</div>
</main>
<aside aria-label="Controls" style="flex: 1 1 348px; min-width: 0; background: #fff; border-left: 1px solid {LINE}; display: flex; flex-direction: column">
<section style="{SEC}"><h2>Size</h2>{SIZE}</section>
<section style="{SEC}"><h2>Outline</h2>{shapes()}</section>
<section style="{SEC}"><div style="display: flex; align-items: center; justify-content: space-between"><h2>Cells</h2><button type="button" class="b" onClick="{{{{shuffle}}}}">New pattern</button></div>{row('count','How many',3,200,1)}{row('even','Evenness',0,10,1)}<div style="display: flex; align-items: center; justify-content: space-between; min-height: 30px"><span>Smaller cells at</span><button type="button" class="b" onClick="{{{{img}}}}" style="min-height: 30px; border-style: dashed">Use a picture</button></div>{DENS}</section>
<section style="{SEC}"><h2>Bars and corners</h2>{row('gap','Bar width',0.4,12,0.2)}{row('rim','Outer rim',0,20,0.5)}{row('round','Roundness',0,100,1)}</section>
<section style="{SEC}"><h2>What you are making</h2>{LOOK}</section>
<div style="margin-top: auto; padding: 12px 16px; display: flex; gap: 8px"><button type="button" class="b go" onClick="{{{{saveSvg}}}}" style="flex: 1 1 0">Save SVG</button><button type="button" class="b" onClick="{{{{saveDxf}}}}" style="flex: 1 1 0">Save DXF</button><button type="button" class="b" onClick="{{{{share}}}}" style="flex: 1 1 0">Copy link</button></div>
</aside>
</div>'''
# B: controls on the drawing
def pop(n,inner,w=380): return f'<sc-if value="{{{{open_{n}}}}}" hint-placeholder-val="{{{{ {str(n=="cells").lower()} }}}}"><section style="width: {w}px; max-width: 100%; box-sizing: border-box; padding: 14px 16px; border-radius: 10px; background: #fff; border: 1px solid {LINE}; box-shadow: 0 6px 20px rgba(23,36,43,.14); display: flex; flex-direction: column; gap: 8px">{inner}</section></sc-if>'
def dock(n,t,val): return f'<button type="button" aria-expanded="{{{{open_{n}}}}}" onClick="{{{{tog_{n}}}}}" style="min-height: 52px; min-width: 112px; padding: 6px 14px; border: 0; border-radius: 8px; cursor: pointer; text-align: left; display: flex; flex-direction: column; justify-content: center" class="dk"><strong style="font-weight: 600">{t}</strong><span style="font-size: 12.5px">{val}</span></button>'
B=f'''<div class="app" style="min-height: 100vh; display: flex; flex-direction: column; position: relative">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px 16px"><h1 style="margin-right: auto; font-size: 16px">Voronoi editor</h1>{UNDO}<button type="button" class="b" onClick="{{{{shuffle}}}}">New pattern</button><button type="button" class="b" onClick="{{{{share}}}}">Copy link</button></div>
<main style="position: relative; flex: 1 1 560px; min-height: 560px">{NOTE}{stage(False)}
<div style="position: absolute; left: {{{{wLeft}}}}; top: {{{{wTop}}}}; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 6px; padding: 3px 8px 3px 3px; background: #fff; border: 1px solid {LINE}; border-radius: 8px">{num('w','Width')}<span>{{{{unit}}}}</span></div>
<div style="position: absolute; left: {{{{hLeft}}}}; top: {{{{hTop}}}}; transform: translate(-100%, -50%); display: flex; align-items: center; gap: 6px; padding: 3px 8px 3px 3px; background: #fff; border: 1px solid {LINE}; border-radius: 8px">{num('h','Height')}<span>{{{{unit}}}}</span></div>
<div style="position: absolute; left: 16px; right: 16px; bottom: 16px; display: flex; flex-direction: column; align-items: center; gap: 10px; pointer-events: none">
<div style="pointer-events: auto; max-width: 100%">{pop('size','<h2>Size</h2>'+SIZE+f'<p style="margin: 0; color: {MUTE}">Or drag the round handles on the drawing.</p>')}{pop('shape','<h2>Outline</h2>'+shapes(),420)}{pop('cells','<h2>Cells</h2>'+row('count','How many',3,200,1)+row('even','Evenness',0,10,1)+'<div style="display: flex; align-items: center; justify-content: space-between"><span>Smaller cells at</span><button type="button" class="b" onClick="{{img}}" style="border-style: dashed">Use a picture</button></div>'+DENS)}{pop('finish','<h2>Finish</h2>'+row('gap','Bar width',0.4,12,0.2)+row('rim','Outer rim',0,20,0.5)+row('round','Roundness',0,100,1)+LOOK)}{pop('save','<h2>Save at real size</h2><p style="margin: 0">{{wLab}} × {{hLab}}</p><div style="display: flex; gap: 8px"><button type="button" class="b go" onClick="{{saveSvg}}" style="flex: 1 1 0">SVG</button><button type="button" class="b" onClick="{{saveDxf}}" style="flex: 1 1 0">DXF for CAD</button></div>')}</div>
<nav aria-label="Pattern settings" style="pointer-events: auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; padding: 6px; border-radius: 12px; background: #fff; border: 1px solid {LINE}; box-shadow: 0 6px 20px rgba(23,36,43,.14)">{dock('size','Size','{{wLab}} × {{hLab}}')}{dock('shape','Outline','{{shapeName}}')}{dock('cells','Cells','{{count}} cells')}{dock('finish','Finish','{{gapLab}} bars')}{dock('save','Save','SVG or DXF')}</nav>
</div></main>
</div>'''
# C: suggestions
ID=[('more','More cells'),('wide','Wider bars'),('sharp','Straight corners'),('focus','Smaller at the centre'),('shape','Another outline'),('fresh','New pattern')]
cards=''.join(f'<button type="button" onClick="{{{{try_{k}}}}}" class="t" style="gap: 6px; padding: 10px 8px 8px"><svg viewBox="{{{{ib_{k}}}}}" aria-hidden="true" style="width: 100%; height: 96px"><path d="{{{{id_{k}}}}}" fill="#17242B" fill-rule="evenodd"></path></svg><span style="font-size: 14px">{ {"sharp":"{{il_sharp}}","focus":"{{il_focus}}"}.get(k,t)}</span></button>' for k,t in ID)
def crow(key,label,mn,mx,st): return row(key,label,mn,mx,st).replace('class="r"','class="r" style="grid-template-columns: 78px minmax(0, 1fr) 58px"')
COL='flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 6px'
C=f'''<div class="app" style="min-height: 100vh; display: flex; flex-direction: column">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 16px; background: #fff; border-bottom: 1px solid {LINE}"><h1 style="margin-right: auto; font-size: 16px">Voronoi editor</h1><span style="color: {MUTE}">Edit cells</span>{TOOLS}{UNDO}<button type="button" class="b" onClick="{{{{share}}}}">Copy link</button><button type="button" class="b" onClick="{{{{saveDxf}}}}">Save DXF</button><button type="button" class="b go" onClick="{{{{saveSvg}}}}">Save SVG</button></div>
<div style="flex: 1 1 auto; display: flex; flex-wrap: wrap; align-items: stretch">
<main style="position: relative; flex: 999 1 520px; min-width: 0; min-height: 420px">{NOTE}{stage()}</main>
<aside aria-label="Suggestions" style="flex: 1 1 400px; min-width: 0; box-sizing: border-box; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px"><h2>Try next</h2><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{cards}</div></aside>
</div>
<section aria-label="Controls" style="display: flex; flex-wrap: wrap; gap: 16px 28px; padding: 14px 16px 16px; background: #fff; border-top: 1px solid {LINE}">
<div style="{COL}"><h2>Size and outline</h2>{SIZE}{shapes()}</div>
<div style="{COL}"><h2>Cells</h2>{crow('count','How many',3,200,1)}{crow('even','Evenness',0,10,1)}{DENS}</div>
<div style="{COL}"><h2>Bars and corners</h2>{crow('gap','Bar width',0.4,12,0.2)}{crow('rim','Outer rim',0,20,0.5)}{crow('round','Roundness',0,100,1)}</div>
<div style="flex: 1 1 200px; min-width: 0; display: flex; flex-direction: column; gap: 6px"><h2>What you are making</h2>{LOOK}<button type="button" class="b" onClick="{{{{img}}}}" style="border-style: dashed">Use a picture for density</button></div>
</section>
</div>'''
ideas='''  margin = [64, 56, 48, 44];
  ideas(v, s) {
    const order = ['rect', 'round', 'arch', 'leaf'], base = this.snap(), next = { more: { count: Math.min(200, Math.round(s.count * 1.6)) }, wide: { gap: Math.min(12, s.gap * 2) }, sharp: s.round > 0 ? { round: 0 } : { round: 80 }, focus: { density: s.density === 'centre' ? 'edge' : 'centre' }, shape: { shape: order[(order.indexOf(s.shape) + 1) % 4] }, fresh: { seed: s.seed + 1 } };
    v.il_sharp = s.round > 0 ? 'Straight corners' : 'Round corners'; v.il_focus = s.density === 'centre' ? 'Smaller at the edge' : 'Smaller at the centre';
    this.sc = this.sc || {};
    Object.keys(next).forEach((k) => {
      const t = { ...base, ...next[k] };
      if (k === 'more' || k === 'focus' || k === 'shape' || k === 'fresh') { const key = [t.w, t.h, t.shape, t.count, t.even, t.density, t.seed].join(); if (!this.sc[k] || this.sc[k].key !== key) this.sc[k] = { key, pts: scatter(t) }; t.pts = this.sc[k].pts; }
      const d = this.drawn(k, t); v['id_' + k] = d.edge + d.cells.join(''); v['ib_' + k] = `0 0 ${s.w} ${s.h}`; v['try_' + k] = () => this.change('try' + k + Date.now(), { ...next[k], pts: t.pts });
    });
  }'''
P='/tmp/mock/root/project/'
open(P+'Main.dc.html','w').write(page('A. One panel',A,'  margin = [64, 56, 48, 44];'))
open(P+'OnTheDrawing.dc.html','w').write(page('B. On the drawing',B,'  margin = [130, 44, 60, 352]; modeless = true; alwaysPoints = true;'))
open(P+'TryNext.dc.html','w').write(page('C. Try next',C,ideas,900))
b={'Main.dc.html':('A. One panel',0,800),'OnTheDrawing.dc.html':('B. On the drawing',1360,800),'TryNext.dc.html':('C. Try next',2720,900)}
idx={"v":3,"createdOnFiles":{"v":1,"at":"2026-12-26T12:55:00Z"},"title":"Voronoi editor: interface mock-ups","launch":{"view":"canvas"},"pages":[],"boards":{k:{"x":x,"y":0,"w":1280,"h":h,"title":t,"expand":"fill","is_interactive":True} for k,(t,x,h) in b.items()},"order":list(b),"notes":{},"designSystems":[]}
json.dump(idx,open(P+'canvas.json','w'),indent=1)

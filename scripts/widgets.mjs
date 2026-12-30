import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const query = `query($cursor:String) {
  user(login:"RamitVishwakarma") {
    contributionsCollection { contributionCalendar {
      totalContributions
      weeks { contributionDays { weekday contributionLevel } }
    } }
    repositories(first:100,after:$cursor,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false) {
      pageInfo { endCursor hasNextPage }
      nodes { languages(first:100) { edges { size node { name color } } } }
    }
  }
}`;

let cursor, calendar;
const totals = new Map();
do {
  const args = ['api', 'graphql', '-f', 'query=' + query];
  if (cursor) args.push('-f', 'cursor=' + cursor);
  const { data: { user } } = JSON.parse(execFileSync('gh', args));
  calendar = user.contributionsCollection.contributionCalendar;
  for (const repo of user.repositories.nodes) {
    for (const {size, node} of repo.languages.edges) {
      const bytes = (totals.get(node.name)?.bytes ?? 0) + size;
      totals.set(node.name, { ...node, bytes });
    }
  }
  const page = user.repositories.pageInfo;
  cursor = page.hasNextPage && page.endCursor;
} while (cursor);
const { weeks, totalContributions } = calendar;
if (!totals.size || weeks.length < 50 || !Number.isSafeInteger(totalContributions) || totalContributions < 0) {
  throw Error('Incomplete GitHub data');
}

const languages = [...totals.values()].sort((a,b) => b.bytes - a.bytes);
const sum = list => list.reduce((n,l) => n + l.bytes, 0);
const total = sum(languages);
const slices = languages.slice(0,3);
if (languages.length > 3) slices.push({name:'Other', bytes:sum(languages.slice(3)), color:'#9398ac'});
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

function bar(dark) {
  const title = slices.map(l => l.name+' '+(100*l.bytes/total).toFixed(1)+'%').join(', ');
  let x = 0;
  const svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 56" width="1200" height="112">',
    '<title>Public code by bytes · '+escape(title)+'</title>',
    '<clipPath id="pill"><rect width="600" height="11" rx="5.5"/></clipPath>'];
  for (let i=0;i<slices.length;i++) {
    const {bytes, color, name} = slices[i], width = 600 * bytes / total;
    const fill = color || '#9398ac', left = [0,171,341,480][i];
    svg.push(`<rect clip-path="url(#pill)" x="${x}" width="${width}" height="11" fill="${fill}"/>`,
      `<circle cx="${left+6}" cy="35" r="5.5" fill="${fill}"/>`,
      `<text x="${left+18}" y="41" font-size="16" font-family="Arial,sans-serif" fill="${dark?'#e6edf3':'#1f2328'}">${escape(name)} <tspan font-weight="bold">${(width/6).toFixed(1)}%</tspan></text>`);
    x += width;
  }
  return svg.join('\n')+'\n</svg>';
}

// Each column is one week. Alternate direction so the snake never jumps between cells.
function snake(dark) {
  const colors = dark ? ['#20263b','#34497f','#546fb5','#79a5df','#9de3ed']
                      : ['#ebeff8','#bccaf1','#829ede','#4d70be','#283c83'];
  const levels = ['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE'];
  const step = 16, width = weeks.length * step, speed = 0.095;
  const route = [[-8,8]], cells = [];
  for (const [x,week] of weeks.entries()) {
    for (let row=0;row<7;row++) {
      const y = x%2 ? 6-row : row;
      const day = week.contributionDays.find(d=>d.weekday===y);
      const level = day ? levels.indexOf(day.contributionLevel) : 0;
      route.push([x*step+8,y*step+8]);
      cells.push({x:x*step+2,y:y*step+2,level,index:route.length-1});
    }
  }
  const sy = route.at(-1)[1];
  route.push([width+8,sy]);
  const path = 'M'+route.map(p=>p.join(' ')).join('L');
  const duration = (route.length-1)*speed;
  const start = 3.8;
  const count = totalContributions.toLocaleString('en-US');
  const label = totalContributions === 1 ? 'contribution in the last year' : 'contributions in the last year';
  const svg = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 192" width="${width*2}" height="384">`,
    `<title>${count} ${label} on GitHub</title>`,
    `<text x="0" y="54" font-family="Arial,sans-serif" font-size="32" fill="${dark?'#e6edf3':'#1f2328'}">` +
      `<tspan font-size="60" font-weight="bold" fill="${dark?'#9be2d8':'#14685d'}">${count}</tspan>` +
      `<tspan dx="14">${label}</tspan></text>`,
    `<svg y="80" width="${width}" height="112" overflow="hidden">`,
    `<style>.body{display:none}
    @media (prefers-reduced-motion:no-preference){
      .body{display:block;offset-path:path('${path}');animation:move ${duration}s linear infinite}
      .food{animation:eat ${duration}s linear infinite}
      @keyframes move{from{offset-distance:0%}to{offset-distance:100%}}
      @keyframes eat{0%,19%{opacity:0}27%,100%{opacity:1}}
    }</style>`];
  // Each square fades back in after the snake has moved on.
  for (const {x,y,level,index} of cells) {
    const rect = `<rect width="12" height="12" rx="3" x="${x}" y="${y}"`;
    svg.push(rect+' fill="'+colors[0]+'"/>');
    if (level>0) svg.push(rect+` fill="${colors[level]}" class="food" style="animation-delay:${(index*speed-start).toFixed(3)}s"/>`);
  }
  for (let i=8;i>=0;i--) {
    const radius = i===0?7.8:7-i*0.35;
    svg.push(`<g class="body" style="animation-delay:${(i*speed*0.76-start).toFixed(3)}s;offset-anchor:0px 0px">
    <circle r="${radius}" fill="${i?'#ff8969':'#ff684f'}"/>${i?'':'<circle cx="2.5" cy="-3" r="1.45"/><circle cx="2.5" cy="3" r="1.45"/>'}</g>`);
  }
  return svg.join('\n')+'\n</svg></svg>';
}

mkdirSync('widgets', {recursive:true});
for (const mode of ['light','dark']) {
  for (const render of [snake,bar]) {
    writeFileSync('widgets/'+render.name+'-'+mode+'.svg',render(mode==='dark')+'\n');
  }
}

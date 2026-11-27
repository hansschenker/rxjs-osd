// Pure, deterministic SVG renderer.
export function renderOSD(d){
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
 const colors={value:"#2563eb",state:"#7c3aed",time:"#c46c08",life:"#b91c1c",coord:"#4f46e5",share:"#be185d",observe:"#475569",organization:"#0f766e",source:"#087e9a"};
 const c=colors[d.familyKey]||"#475569", w=780;
 const a=d.inputs||[], b=d.outputs||[], n=Math.max(a.length,b.length,1);
 const cy=70+(n-1)*20+(d.control?18:0), h=cy+100+(n-1)*20;
 const bw=Math.max(126,Math.ceil(Math.max(d.name.length*8.5,d.parameter.length*6.8)+24));
 const portWidth=ps=>Math.max(80,...ps.map(p=>Math.ceil(p.length*8.4+22)));
 const iw=portWidth(a),ow=portWidth(b);
 const left=(w-(iw+30+bw+30+ow))/2, ox=left+iw+30, rx=ox+bw+30, mid=ox+bw/2;
 const txt=(x,y,t,size=14,anchor="middle",fill="#111827",bold=false)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}"${bold?' font-weight="700"':''}>${esc(t)}</text>`;
 const rect=(x,y,width,height,stroke,fill,rx=7)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
 const line=(p,color="#263241",extra="")=>`<path d="${p}" fill="none" stroke="${color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
 const arrow=(p,x,y,color="#263241")=>line(p,color)+line(`M${x-6} ${y-5}L${x} ${y}L${x-6} ${y+5}`,color);
 const circle=(x,y,r,color=c,fill="none")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="1.25"/>`;
 const py=(i,len)=>cy+(i-(len-1)/2)*38;
 const opTop=cy-23, opBottom=cy+23, cueY=opBottom+18;
 let body=rect(.5,.5,w-1,h-1,"#d1d5db","#fafafa",13)+txt(13,25,"Behavior family · "+d.family,13,"start","#475569");
 if(d.status)body+=txt(w-14,25,d.status,12,"end","#7c4a16");
 a.forEach((p,i)=>{const y=py(i,a.length);body+=rect(left,y-17,iw,34,"#94a3b8","#e9edf2")+txt(left+iw/2,y+5,p,16)+arrow(`M${left+iw} ${y}H${left+iw+15}V${cy}H${ox}`,ox,cy);});
 b.forEach((p,i)=>{const y=py(i,b.length);body+=rect(rx,y-17,ow,34,"#94a3b8","#e9edf2")+txt(rx+ow/2,y+5,p,16)+arrow(`M${ox+bw} ${cy}H${ox+bw+15}V${y}H${rx}`,rx,y);});
 body+=rect(ox,opTop,bw,46,c,"#ffffff")+txt(mid,cy-4,d.name,15,"middle","#111827",true)+txt(mid,cy+12,d.parameter,12);
 if(d.control){body+=txt(mid,opTop-13,d.control+" · control",11,"middle",c)+line(`M${mid} ${opTop-10}V${opTop}m-4 -5l4 5l4 -5`,c);}
 const x=mid,y=cueY;
 switch(d.cue){
 case "clock":body+=line(`M${x} ${opBottom}V${y-12}`,c)+circle(x,y,12)+line(`M${x} ${y-7}V${y}l6 4`,c);break;
 case "feedback":body+=line(`M${x+28} ${opBottom}V${y+4}H${x-28}V${opBottom}m-4 6l4 -6l4 6`,c);break;
 case "completion":body+=line(`M${x-24} ${y}H${x+20}M${x+7} ${y-9}V${y+9}M${x+20} ${y-9}V${y+9}`,c)+circle(x+7,y,4,c,"#fff");break;
 case "selection":body+=line(`M${x-11} ${y-9}H${x+11}L${x+3} ${y}V${y+10}L${x-3} ${y+7}V${y}Z`,c);break;
 case "cancel":body+=circle(x,y,11)+line(`M${x-5} ${y-5}l10 10m0 -10l-10 10`,c);break;
 case "switch":body+=line(`M${x-25} ${y-8}H${x-8}m-4 -4l8 8m0 -8l-8 8M${x-25} ${y+8}H${x+23}m-5 -4l5 4l-5 4`,c);break;
 case "fanout":body+=line(`M${x} ${opBottom}V${y-5}H${x-23}V${y+6}M${x} ${y-5}V${y+6}M${x} ${y-5}H${x+23}V${y+6}`,c)+[-23,0,23].map(dx=>circle(x+dx,y+10,4,c,"#fff")).join("");break;
 case "signals":body+=["N","E","C"].map((s,i)=>rect(x-33+i*24,y-9,18,18,c,"#fff",3)+txt(x-24+i*24,y+4,s,10,"middle",c,true)).join("");break;
 case "projection":body+=txt(x,y+5,"f",16,"middle",c,true);break;
 default: if(d.cue)body+=txt(x,y+5,d.cue,11,"middle",c);
 }
 body+=txt(w/2,h-18,d.intention,13,"middle","#475569");
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc" font-family="system-ui, -apple-system, Segoe UI, sans-serif"><title id="title">${esc(d.name+" — Operator Signature Diagram")}</title><desc id="desc">${esc(d.family+". "+d.signature+". "+d.intention)}</desc>${body}</svg>\n`;
}

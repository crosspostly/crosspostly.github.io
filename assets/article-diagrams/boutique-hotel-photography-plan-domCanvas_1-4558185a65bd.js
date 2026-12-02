(function(){
  const canvasId='domCanvas_1';
  const canvas=document.getElementById(canvasId);
  if(!canvas||!canvas.getContext)return;
  const ctx=canvas.getContext('2d');
  const W=800,H=420,PAD=24;
  const BG='#f4f0e8';
  const INK='#152439';
  const ACCENT='#946944';
  const INK_SOFT='rgba(21,36,57,0.62)';
  const INK_FAINT='rgba(21,36,57,0.35)';
  const ACCENT_SOFT='rgba(148,105,68,0.16)';
  const ACCENT_MID='rgba(148,105,68,0.32)';
  const RULE='rgba(21,36,57,0.14)';
  const CARD_BG='rgba(255,255,255,0.55)';
  const FOOTER_BG='rgba(148,105,68,0.08)';
  const dpr=Math.max(1,Math.min(window.devicePixelRatio||1,2));
  canvas.width=W*dpr;
  canvas.height=H*dpr;
  canvas.style.width=W+'px';
  canvas.style.height=H+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  let motionQuery=null;
  try{motionQuery=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');}catch(e){}
  const prefersReduced=motionQuery?motionQuery.matches:false;
  let startTime=null;
  function wrapText(text,maxWidth){
    const words=text.split(' ');
    const lines=[];
    let line='';
    for(let i=0;i<words.length;i++){
      const test=line?line+' '+words[i]:words[i];
      if(ctx.measureText(test).width>maxWidth&&line){
        lines.push(line);
        line=words[i];
      }else{line=test;}
    }
    if(line)lines.push(line);
    return lines;
  }
  function drawIdentifiableIcon(cx,cy,pulse){
    ctx.fillStyle=ACCENT;
    ctx.beginPath();
    ctx.arc(cx,cy-12,10,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx-20,cy+24);
    ctx.lineTo(cx-14,cy+4);
    ctx.quadraticCurveTo(cx,cy-2,cx+14,cy+4);
    ctx.lineTo(cx+20,cy+24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle=ACCENT;
    ctx.lineWidth=1.5;
    ctx.globalAlpha=0.4+0.4*pulse;
    ctx.beginPath();
    ctx.arc(cx,cy+4,28,0,Math.PI*2);
    ctx.stroke();
    ctx.globalAlpha=1;
    ctx.strokeStyle=INK_FAINT;
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(cx-5,cy+4);
    ctx.lineTo(cx+5,cy+4);
    ctx.moveTo(cx,cy-1);
    ctx.lineTo(cx,cy+9);
    ctx.stroke();
  }
  function drawBlurredIcon(cx,cy,pulse){
    ctx.fillStyle=ACCENT;
    ctx.globalAlpha=0.5;
    ctx.beginPath();
    ctx.arc(cx,cy-12,12,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx-24,cy+24);
    ctx.lineTo(cx-16,cy+4);
    ctx.quadraticCurveTo(cx,cy-2,cx+16,cy+4);
    ctx.lineTo(cx+24,cy+24);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha=1;
    ctx.strokeStyle=ACCENT;
    ctx.lineWidth=1.5;
    ctx.globalAlpha=0.2+0.3*pulse;
    ctx.beginPath();
    ctx.arc(cx,cy+4,30,0,Math.PI*2);
    ctx.stroke();
    ctx.globalAlpha=1;
    ctx.strokeStyle=INK_FAINT;
    ctx.lineWidth=1;
    ctx.globalAlpha=0.5;
    ctx.setLineDash([3,3]);
    ctx.beginPath();
    ctx.arc(cx,cy+4,38,0,Math.PI*2);
    ctx.stroke();
    ctx.globalAlpha=1;
    ctx.setLineDash([]);
  }
  function drawColumn(x,y,w,h,title,items,iconType,elapsed){
    ctx.fillStyle=CARD_BG;
    ctx.fillRect(x,y,w,h);
    ctx.strokeStyle=RULE;
    ctx.lineWidth=1;
    ctx.strokeRect(x+0.5,y+0.5,w-1,h-1);
    ctx.fillStyle=ACCENT_SOFT;
    ctx.fillRect(x,y,w,38);
    ctx.fillStyle=INK;
    ctx.font='600 18px Georgia, "Times New Roman", serif';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText(title,x+w/2,y+19);
    const iconCX=x+w/2;
    const iconY=y+88;
    const pulse=prefersReduced?0.5:(0.5+0.5*Math.sin(elapsed*0.0024));
    if(iconType==='identifiable'){
      drawIdentifiableIcon(iconCX,iconY,pulse);
    }else{
      drawBlurredIcon(iconCX,iconY,pulse);
    }
    ctx.font='500 13px "Helvetica Neue", "Segoe UI", Arial, sans-serif';
    ctx.textAlign='left';
    ctx.textBaseline='top';
    const itemsY0=y+154;
    const lineH=24;
    const maxTextW=w-56;
    for(let i=0;i<items.length;i++){
      const fadeStart=i*220;
      const fade=prefersReduced?1:Math.min(1,Math.max(0,(elapsed-fadeStart)/600));
      ctx.globalAlpha=fade;
      ctx.fillStyle=ACCENT;
      ctx.beginPath();
      ctx.arc(x+24,itemsY0+i*lineH+9,3,0,Math.PI*2);
      ctx.fill();
      ctx.fillStyle=INK_SOFT;
      const lines=wrapText(items[i],maxTextW);
      let yy=itemsY0+i*lineH;
      for(let li=0;li<lines.length;li++){
        ctx.fillText(lines[li],x+38,yy);
        yy+=16;
      }
      ctx.globalAlpha=1;
    }
  }
  function drawFooter(y){
    const fw=W-2*PAD;
    const fh=60;
    ctx.fillStyle=FOOTER_BG;
    ctx.fillRect(PAD,y,fw,fh);
    ctx.strokeStyle=ACCENT_MID;
    ctx.lineWidth=1;
    ctx.strokeRect(PAD+0.625,y+0.625,fw-1.25,fh-1.25);
    ctx.fillStyle=ACCENT;
    ctx.fillRect(PAD+10,y+14,3,32);
    ctx.fillStyle=INK;
    ctx.font='italic 500 13px Georgia, serif';
    ctx.textAlign='left';
    ctx.textBaseline='top';
    ctx.fillText('In either case, styling stays faithful to how the property normally arranges',PAD+24,y+14);
    ctx.fillText('its spaces — each area looks as a guest experiences it in person.',PAD+24,y+34);
  }
  function drawFrame(timestamp){
    const elapsed=startTime===null?0:Math.max(0,timestamp-startTime);
    ctx.fillStyle=BG;
    ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(21,36,57,0.035)';
    ctx.lineWidth=1;
    for(let i=0;i<5;i++){
      const ly=96+i*60;
      ctx.beginPath();
      ctx.moveTo(PAD,ly);
      ctx.lineTo(W-PAD,ly);
      ctx.stroke();
    }
    ctx.fillStyle=INK;
    ctx.font='700 22px Georgia, "Times New Roman", serif';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText('People & Complex-Setup Choices',W/2,42);
    ctx.fillStyle=ACCENT;
    ctx.font='italic 500 13px Georgia, serif';
    ctx.fillText('Illustrative planning aid · schematic — not a real hotel case',W/2,66);
    ctx.strokeStyle=ACCENT;
    ctx.lineWidth=1.2;
    ctx.beginPath();
    ctx.moveTo(W/2-90,80);
    ctx.lineTo(W/2+90,80);
    ctx.stroke();
    const colW=(W-3*PAD)/2;
    const colY=90;
    const colH=232;
    drawColumn(PAD,colY,colW,colH,'Identifiable people or models',[
      'Concrete subjects in frame',
      'May need a stylist or set designer',
      'Shapes access and timing on site'
    ],'identifiable',elapsed);
    drawColumn(PAD*2+colW,colY,colW,colH,'Blurred silhouettes',[
      'People appear as subtle scene enhancers only',
      'Lighter access requirements',
      'Lighter timing impact on site'
    ],'blurred',elapsed);
    drawFooter(336);
  }
  drawFrame(0);
  if(!prefersReduced){
    requestAnimationFrame(function loop(ts){
      if(startTime===null)startTime=ts;
      drawFrame(ts);
      requestAnimationFrame(loop);
    });
  }
})();

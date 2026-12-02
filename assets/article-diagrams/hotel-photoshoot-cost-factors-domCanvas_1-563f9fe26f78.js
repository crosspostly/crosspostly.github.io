(function(){
const c=document.getElementById('domCanvas_1');if(!c)return;const w=800,h=420,dpr=1;c.width=w;c.height=h;c.style.width='100%';c.style.height='auto';const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#f4f0e8';x.fillRect(0,0,w,h);
function rr(a,b,rw,rh,rad){x.beginPath();x.roundRect(a,b,rw,rh,rad);x.fill();}
function t(txt,xx,yy,size,color,weight){x.fillStyle=color;x.font=(weight||400)+' '+size+'px Arial,sans-serif';x.fillText(txt,xx,yy);}
function wrap(txt,maxWidth,size,weight){x.font=(weight||400)+' '+size+'px Arial,sans-serif';const result=[],words=txt.split(' ');let line='';for(const word of words){const candidate=line?line+' '+word:word;if(line&&x.measureText(candidate).width>maxWidth){result.push(line);line=word;}else line=candidate;}if(line)result.push(line);return result;}
function cell(a,b,rw,rh,line1,line2){x.fillStyle='#fffdf8';x.strokeStyle='#d7cdbf';x.lineWidth=1.5;x.beginPath();x.roundRect(a,b,rw,rh,10);x.fill();x.stroke();rr(a+14,b+12,96,28,14);t('Уточнить',a+27,b+32,18,'#946944','700');t(line1,a+14,b+57,18,'#152439');t(line2,a+14,b+78,18,'#152439');}
t('Матрица сравнения предложений',24,31,23,'#152439','700');t('Сравнивайте ответы на одинаковый запрос по составу работ.',24,57,18,'#152439');t('Предложение А',194,87,18,'#152439','700');t('Предложение Б',486,87,18,'#152439','700');
const rows=[['Съёмка',102,'Категории и локации','Кадры, детали, стиль'],['Подготовка и доступ',190,'Подготовка помещений','Доступ и ограничения'],['Обработка и выдача',278,'Правки и форматы','Использование, выдача']];
rows.forEach(function(r){const labels=wrap(r[0],150,17,'700'),start=r[1]+42-(labels.length-1)*10.5;labels.forEach(function(line,i){t(line,24,start+i*21,17,'#152439','700');});cell(194,r[1],278,84,r[2],r[3]);cell(486,r[1],290,84,r[2],r[3]);});
x.fillStyle='#e8ddcf';rr(24,378,752,2,1);const footer='Шаблон: отметьте «Включено», «Не включено» или «Уточнить» после получения сопоставимых запросов.';wrap(footer,752,15.5).forEach(function(line,i){t(line,24,395+i*18,15.5,'#152439');});
})();

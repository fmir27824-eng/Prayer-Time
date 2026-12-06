var CFG={};try{CFG=JSON.parse(localStorage.getItem("cfgc")||"{}")}catch(e){}
var M={MWL:[18,17],Karachi:[18,18],ISNA:[15,15],Egypt:[19.5,17.5],UmmAlQura:[18.5,0]};
var S={lat:34.0837,lng:74.7973,m:"Karachi",a:1,name:"Srinagar (default)"};
try{var z=JSON.parse(localStorage.getItem("pt")||"null");if(z)S=z}catch(e){}
S.t=CFG.t||"";S.an=String(CFG.an||"");S.ad=CFG.ad==="lr"?"lr":"rl";S.ct=CFG.ct||{};if(S.a!==1&&S.a!==2)S.a=1;S.l=CFG.l||"";S.j=CFG.j||{};S.jm=CFG.jm||0;S.za=CFG.za||{};S.h=CFG.h||0;
var R=Math.PI/180,$=function(i){return document.getElementById(i)};
function fix(x,n){return x-n*Math.floor(x/n)}
var TB="0101 0608 0737 1150 1235 1555 1736 1901|0105 0609 0737 1151 1237 1559 1739 1905|0109 0610 0737 1153 1239 1603 1742 1908|0113 0610 0736 1154 1240 1606 1746 1911|0117 0609 0735 1156 1242 1609 1750 1914|0121 0608 0735 1158 1242 1613 1753 1917|0125 0608 0733 1159 1243 1617 1757 1921|0129 0606 0730 1201 1244 1621 1801 1924|0131 0604 0730 1201 1245 1623 1803 1926|0201 0603 0729 1201 1245 1623 1804 1927|0205 0600 0725 1202 1245 1627 1809 1930|0209 0558 0723 1203 1245 1630 1812 1932|0213 0555 0720 1203 1245 1634 1815 1936|0217 0551 0716 1203 1245 1638 1819 1940|0221 0547 0711 1203 1245 1642 1823 1943|0225 0542 0706 1203 1245 1644 1826 1946|0228 0539 0702 1203 1244 1646 1829 1949|0301 0538 0701 1202 1244 1647 1830 1950|0305 0533 0656 1201 1243 1650 1833 1954|0309 0527 0650 1200 1242 1653 1836 1956|0313 0523 0645 1159 1241 1656 1839 2000|0317 0516 0641 1157 1239 1658 1842 2004|0321 0511 0635 1156 1238 1659 1846 2006|0325 0505 0629 1155 1238 1700 1849 2010|0329 0458 0623 1154 1236 1703 1852 2014|0331 0456 0621 1152 1236 1705 1854 2016|0401 0455 0619 1153 1235 1705 1854 2016|0405 0448 0614 1152 1234 1706 1857 2020|0409 0442 0609 1149 1233 1708 1900 2024|0413 0436 0604 1148 1232 1710 1903 2028|0417 0431 0557 1146 1231 1712 1906 2032|0421 0425 0553 1145 1230 1713 1910 2036|0425 0420 0549 1143 1229 1715 1913 2040|0429 0414 0545 1142 1228 1717 1916 2044|0430 0413 0544 1142 1228 1717 1916 2045|0501 0412 0543 1142 1228 1717 1917 2047|0505 0406 0539 1141 1228 1719 1920 2051|0509 0401 0535 1140 1228 1720 1923 2055|0513 0356 0532 1140 1227 1721 1926 2059|0517 0352 0529 1139 1227 1723 1930 2104|0521 0348 0525 1139 1228 1724 1932 2108|0525 0344 0524 1138 1228 1727 1935 2112|0529 0341 0523 1138 1228 1727 1938 2116|0531 0339 0522 1138 1228 1727 1939 2118|0601 0339 0521 1138 1229 1728 1940 2119|0605 0337 0520 1138 1229 1729 1941 2121|0609 0337 0520 1139 1230 1731 1944 2125|0613 0336 0519 1139 1231 1731 1945 2127|0617 0335 0519 1139 1232 1732 1947 2130|0621 0336 0520 1140 1233 1733 1948 2131|0625 0337 0521 1141 1233 1734 1950 2131|0629 0338 0522 1142 1234 1735 1950 2131|0630 0339 0523 1143 1235 1735 1950 2131|0701 0339 0523 1143 1235 1735 1950 2131|0705 0342 0524 1144 1235 1735 1950 2131|0709 0346 0527 1145 1236 1735 1949 2130|0713 0348 0530 1146 1237 1735 1947 2127|0717 0352 0531 1147 1237 1735 1945 2123|0721 0356 0534 1148 1237 1734 1943 2120|0725 0400 0537 1149 1238 1733 1941 2116|0729 0404 0539 1149 1238 1732 1938 2112|0731 0406 0541 1149 1237 1731 1937 2111|0901 0438 0604 1147 1231 1709 1901 2024|0905 0442 0607 1147 1230 1705 1855 2019|0909 0445 0609 1145 1228 1702 1851 2014|0913 0448 0611 1144 1227 1656 1845 2007|0917 0452 0614 1143 1225 1652 1839 2001|0921 0455 0617 1142 1224 1647 1833 1954|0925 0459 0620 1142 1223 1642 1828 1949|0929 0501 0624 1141 1221 1638 1823 1943|0930 0502 0624 1140 1221 1636 1821 1941|1001 0503 0625 1139 1221 1635 1819 1940|1005 0506 0628 1138 1220 1631 1814 1935|1009 0510 0630 1137 1219 1626 1809 1930|1013 0513 0633 1136 1218 1622 1804 1925|1017 0515 0637 1135 1217 1617 1759 1919|1021 0518 0640 1134 1216 1613 1754 1915|1025 0521 0644 1134 1215 1608 1749 1911|1029 0525 0647 1133 1215 1604 1745 1907|1031 0526 0649 1133 1215 1602 1743 1905|1101 0527 0650 1132 1215 1602 1742 1904|1105 0530 0654 1132 1215 1558 1739 1902|1109 0533 0657 1132 1215 1554 1736 1859|1113 0536 0701 1133 1215 1551 1733 1857|1117 0540 0705 1133 1216 1550 1730 1855|1121 0543 0709 1133 1217 1548 1727 1852|1125 0546 0712 1134 1218 1546 1727 1851|1129 0550 0715 1136 1219 1545 1726 1850|1130 0550 0716 1136 1220 1545 1726 1850|1201 0551 0717 1136 1220 1545 1726 1850|1205 0554 0721 1137 1221 1545 1725 1850|1209 0557 0725 1138 1223 1545 1725 1850|1213 0600 0728 1139 1225 1546 1726 1852|1217 0602 0731 1141 1227 1546 1727 1853|1221 0603 0733 1143 1229 1548 1729 1855|1225 0605 0735 1145 1231 1549 1731 1857|1229 0607 0736 1147 1234 1553 1733 1859|1231 0608 0737 1148 1234 1553 1735 1900";
function inK(){return S.lat>33.4&&S.lat<34.9&&S.lng>74.2&&S.lng<76}
function kash(dt){
 var x=Math.round((Date.UTC(2026,dt.getMonth(),dt.getDate())-Date.UTC(2026,0,1))/864e5),
 Q=TB.split("|").map(function(r){var p=r.split(" "),d=Math.round((Date.UTC(2026,+p[0].slice(0,2)-1,+p[0].slice(2))-Date.UTC(2026,0,1))/864e5);return [d].concat(p.slice(1).map(function(t){return +t.slice(0,2)*60+ +t.slice(2)}))}),i=0;
 while(i<Q.length-1&&Q[i+1][0]<=x)i++;
 var a=Q[i],b=Q[Math.min(i+1,Q.length-1)],f=b[0]>a[0]?(x-a[0])/(b[0]-a[0]):0,v=[];
 for(var k=1;k<8;k++)v.push((a[k]+(b[k]-a[k])*f)/60);
 var base=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()).getTime();
 function at(h){return new Date(base+h*36e5)}
 return [["Fajr (Subh Sadiq)",at(v[0])],["Sunrise",at(v[1]),1],["صبح کا زوال",at(v[1]),1,at(v[1]+1/3)],["دوپہر کا زوال",at(v[2]),1,at(v[3])],["Dhuhr",at(v[3])],["Asr",at(v[4])],["مغرب سے پہلے کا زوال",at(v[5]-1/3),1,at(v[5])],["Maghrib",at(v[5])],["Isha",at(v[6])]];
}
var CTK=["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"];
function ctAdj(R){var c=S.ct;if(!c)return R;return R.map(function(x){var k=x[0].split(" ")[0],v=c[k];if(v===undefined||v===""||CTK.indexOf(k)<0)return x;var y=x.slice(),d;
 if(String(v).indexOf(":")>0){var p=String(v).split(":");d=new Date(x[1]);d.setHours(nh(k,+p[0]),+p[1],0,0)}else{var n=parseInt(v);if(isNaN(n))return x;d=new Date(x[1].getTime()+n*6e4)}
 y[1]=d;return y})}
function cbuild(){var h="";CTK.forEach(function(k){h+='<label>'+k+' (type +2 or -3 minutes, or exact time like 6:35)</label><input data-k="'+k+'" type="text" placeholder="timetable time" value="'+String((S.ct&&S.ct[k])||"").replace(/"/g,"")+'">'});$("cf").innerHTML=h}
function calc(dt){return ctAdj(calc0(dt))}
function calc0(dt){
 if(inK())return kash(dt);
 var jd=Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate(),12)/864e5+2440587.5,d=jd-2451545;
 var g=fix(357.529+.98560028*d,360),q=fix(280.459+.98564736*d,360);
 var L=q+1.915*Math.sin(g*R)+.02*Math.sin(2*g*R),e=23.439-4e-7*d;
 var ra=fix(Math.atan2(Math.cos(e*R)*Math.sin(L*R),Math.cos(L*R))/R/15,24);
 var D=Math.asin(Math.sin(e*R)*Math.sin(L*R))/R,eq=q/15-ra;
 if(eq>12)eq-=24;if(eq<-12)eq+=24;
 var tz=-new Date(dt.getFullYear(),dt.getMonth(),dt.getDate(),12).getTimezoneOffset()/60;
 var noon=12+tz-S.lng/15-eq,lat=S.lat;
 function T(a){var c=(-Math.sin(a*R)-Math.sin(D*R)*Math.sin(lat*R))/(Math.cos(D*R)*Math.cos(lat*R));return isNaN(c)||c>1||c<-1?NaN:Math.acos(c)/R/15}
 var p=M[S.m],f=T(p[0]),sr=T(.833);
 var A=-Math.atan(1/(S.a*1+Math.tan(Math.abs(lat-D)*R)))/R;
 A=Math.atan(1/(+S.a+Math.tan(Math.abs(lat-D)*R)))/R;
 var c=(Math.sin(A*R)-Math.sin(D*R)*Math.sin(lat*R))/(Math.cos(D*R)*Math.cos(lat*R));
 var as=Math.acos(c)/R/15,mg=noon+sr,is=p[1]?noon+T(p[1]):mg+1.5;
 var base=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()).getTime();
 function at(h){return new Date(base+h*36e5)}
 return [["Fajr",at(noon-f)],["Sunrise",at(noon-sr),1],["صبح کا زوال",at(noon-sr),1,at(noon-sr+1/3)],["دوپہر کا زوال",at(noon+.0333-1/6),1,at(noon+.0333)],["Dhuhr",at(noon+.0333)],["Asr",at(noon+as)],["مغرب سے پہلے کا زوال",at(mg-1/3),1,at(mg)],["Maghrib",at(mg)],["Isha",at(is)]];
}
function fmt(t){return isNaN(t)?"--":t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit",hour12:true})}
var EN=["Muharram","Safar","Rabi’ al-Awwal","Rabi’ al-Thani","Jumada al-Ula","Jumada al-Thani","Rajab","Sha’ban","Ramadan","Shawwal","Dhul Qa’dah","Dhul Hijjah"],AR=["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
function hij(d){
 try{var f=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"});
 if(/islamic/.test(f.resolvedOptions().calendar)){var p={};f.formatToParts(d).forEach(function(x){p[x.type]=x.value});var r=[+p.day,+p.month,parseInt(p.year)];if(r[1]>=1&&r[1]<=12&&r[2]>1000)return r}}catch(e){}
 var F=Math.floor,jd=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+2440588,l=jd-1948440+10632,n=F((l-1)/10631);
 l=l-10631*n+354;var j=F((10985-l)/5316)*F(50*l/17719)+F(l/5670)*F(43*l/15238);
 l=l-F((30-j)/15)*F(17719*j/50)-F(j/16)*F(15238*j/43)+29;var m=F(24*l/709);
 return [l-F(709*m/24),m,30*n+j-30];
}
var JK=["Fajr","Dhuhr","Asr","Maghrib","Isha"];
function nh(k,h){if(k==="Fajr"||k==="Sunrise")return h;if(k==="Dhuhr")return h<=10?h+12:h;return h<12?h+12:h}
function dv(k,v){if(!v||String(v).indexOf(":")<0)return"";var p=String(v).split(":");return String(nh(k,+p[0])).padStart(2,"0")+":"+p[1]}
function jt(k,st){if(JK.indexOf(k)<0)return null;var v=S.j&&S.j[k];if(v===undefined||v==="")return null;if(String(v).indexOf(":")>0){var p=v.split(":"),d=new Date(st);d.setHours(nh(k,+p[0]),+p[1],0,0);return d}var n=parseInt(v);return isNaN(n)?null:new Date(st.getTime()+n*6e4)}
function azt(st,j,k){var v=S.za&&S.za[k];if(v===undefined||v==="")return null;if(String(v).indexOf(":")>0){var p=v.split(":"),d=new Date(st);d.setHours(nh(k,+p[0]),+p[1],0,0);return d}var n=parseInt(v);return(isNaN(n)||!j)?null:new Date(j.getTime()-n*6e4)}
function jl(x){if(x[2])return"";var k=x[0].split(" ")[0],j=jt(k,x[1]),a=azt(x[1],j,k),q=[];if(a)q.push("Azan "+fmt(a));if(j)q.push("Jamat "+fmt(j));return q.length?'<small style="display:block;font-weight:600;font-size:12px;opacity:.75">'+q.join(" · ")+'</small>':""}
function jbuild(){var h="";JK.forEach(function(k){h+='<label>'+k+' jamat time</label><input data-k="'+k+'" type="time" value="'+dv(k,S.j&&S.j[k])+'">'});$("jf").innerHTML=h}
function zbuild(){var h="";JK.forEach(function(k){h+='<label>'+k+' azan time</label><input data-k="'+k+'" type="time" value="'+dv(k,S.za&&S.za[k])+'">'});$("zf").innerHTML=h}
$("jm").onchange=function(){S.jm=+this.value;S.j={};jbuild()};
var NXK={Fajr:"Sunrise",Dhuhr:"Asr",Asr:"Maghrib",Maghrib:"Isha"};
function rowOf(rows,k){var r=null;rows.forEach(function(x){if(x[0].split(" ")[0]===k)r=x});return r}
function endOfP(k,rows,st){if(k==="Isha"){var mg0=rowOf(rows,"Maghrib"),nf=calc(new Date(st.getTime()+864e5))[0][1];return mg0?new Date(mg0[1].getTime()+(nf.getTime()-mg0[1].getTime())/2):nf}if(k==="Asr"){var m=rowOf(rows,"Maghrib");return m?new Date(m[1].getTime()-12e5):null}var r=rowOf(rows,NXK[k]);return r?r[1]:null}
function curP(now,t){
 for(var i=0;i<JK.length;i++){var k=JK[i],r=rowOf(t,k);if(!r)continue;var e=endOfP(k,t,r[1]);if(e&&r[1]<=now&&now<e)return{r:r,en:e}}
 var y=calc(new Date(now.getTime()-864e5)),ri=rowOf(y,"Isha");
 if(ri){var e2=endOfP("Isha",y,ri[1]);if(ri[1]<=now&&now<e2)return{r:ri,en:e2}}
 return null}
function UN(n){var k=String(n).split(" ")[0];return UR[k]?UR[k]+(n.indexOf("Subh")>0?" (\u0635\u0628\u062d \u0635\u0627\u062f\u0642)":""):n}
var UR={Fajr:"فجر",Dhuhr:"ظہر",Asr:"عصر",Maghrib:"مغرب",Isha:"عشاء"};
function JR(c,n,u,a,b,j,e){return '<div class="jr '+c+'"><span>'+n+(u?'<em>'+u+'</em>':'')+'</span><span>'+(a?fmt(a):'')+'</span><span>'+(b?fmt(b):'')+'</span><span>'+(j?fmt(j):'')+'</span><span>'+(e?fmt(e):'')+'</span></div>'}
function PR(k,t){var r=rowOf(t,k);if(!r)return"";var j=jt(k,r[1]),a=azt(r[1],j,k);return JR("",k,UR[k],r[1],a,j,endOfP(k,t,r[1]))}
function ZST(t,dh){return new Date(dh[1].getTime()-12e5)}
function ISH(t,now){var zr=rowOf(t,"Sunrise"),zd=rowOf(t,"Dhuhr");if(!zr||!zd)return null;var n=inK()?t.filter(function(x){return x[0]==="\u062f\u0648\u067e\u06c1\u0631 \u06a9\u0627 \u0632\u0648\u0627\u0644"})[0]:null,st=new Date(zr[1].getTime()+12e5),ns=n?n[1]:new Date(zd[1].getTime()-12e4);if(!(ns>st))return null;var en=new Date(st.getTime()+(ns-st)/4);if(st<=now&&now<en)return[st,en,"\u0627\u0634\u0631\u0627\u0642",""];if(en<=now&&now<ns)return[en,ns,"\u0686\u0627\u0634\u062a",""];return null}
function TJD(t,now){var f=rowOf(t,"Fajr");if(!f)return null;var f0=f[1],mg,fe,st;if(now<f0){var m=rowOf(calc(new Date(now.getTime()-864e5)),"Maghrib");if(!m)return null;mg=m[1];fe=f0}else{var m2=rowOf(t,"Maghrib"),f2=rowOf(calc(new Date(now.getTime()+864e5)),"Fajr");if(!m2||!f2)return null;mg=m2[1];fe=f2[1]}st=new Date(mg.getTime()+(fe-mg)/2);return st<=now&&now<fe?[st,fe,"\u062a\u06c1\u062c\u062f",""]:null}
function MAINL(t){
 var sr=rowOf(t,"Sunrise"),dh=rowOf(t,"Dhuhr"),mg=rowOf(t,"Maghrib"),M=12e5,L=[],
 nz=inK()?t.filter(function(x){return x[0]==="\u062f\u0648\u067e\u06c1\u0631 \u06a9\u0627 \u0632\u0648\u0627\u0644"})[0]:null;
 function P(r){if(r)L.push(r)}
 P(rowOf(t,"Fajr"));
 if(sr){L.push(["Sunrise",sr[1],1]);L.push(["\u0635\u0628\u062d \u06a9\u0627 \u0632\u0648\u0627\u0644",sr[1],1,new Date(sr[1].getTime()+M)])}
 if(nz)L.push(["Nisf-un-Nahar",nz[1],1]);
 if(dh)L.push(["\u062f\u0648\u067e\u06c1\u0631 \u06a9\u0627 \u0632\u0648\u0627\u0644",ZST(t,dh),1,dh[1]]);
 P(dh);P(rowOf(t,"Asr"));
 if(mg){L.push(["\u0645\u063a\u0631\u0628 \u0633\u06d2 \u067e\u06c1\u0644\u06d2 \u06a9\u0627 \u0632\u0648\u0627\u0644",new Date(mg[1].getTime()-M),1,mg[1]]);L.push(["Sunset",mg[1],1])}
 P(mg);var is=rowOf(t,"Isha");P(is);if(is&&mg){var f2=rowOf(calc(new Date(mg[1].getTime()+864e5)),"Fajr");if(f2)L.push(["\u062a\u06c1\u062c\u062f",new Date(mg[1].getTime()+(f2[1]-mg[1])/2),1,f2[1],1])}return L}
function CDH(s){var P=function(n){return String(n).padStart(2,"0")};return '<span class="d">'+P(Math.floor(s/3600))+'<small>hr</small></span><i>:</i><span class="d">'+P(Math.floor(s%3600/60))+'<small>min</small></span><i>:</i><span class="d">'+P(s%60)+'<small>sec</small></span>'}
function render(){
 var now=new Date(),t=calc(now),nx=null;
 for(var i=0;i<t.length;i++){if(!t[i][2]&&t[i][1]>now){nx=t[i];break}}
 if(!nx){var tm=new Date(now.getTime()+864e5);nx=calc(tm)[0]}
 $("date").textContent=now.toLocaleDateString([],{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 var L=$("lg");if(S.l){if(L.src!==S.l)L.src=S.l;L.style.display="block"}else L.style.display="none";
 var at="\ud83d\udce2 "+(S.an||"").replace(/\s*\n+\s*/g,"  \u2022  "),AT=$("at");if(AT.textContent!==at){AT.textContent=at;AT.style.animationDuration=Math.max(12,at.length*.28)+"s"}$("ann").style.display=S.an?"block":"none";
 $("ttl").textContent=S.t||"";$("ttl").style.display=S.t?"block":"none";document.title=S.t||"Meeqat-e-Salah";
 var hx=new Date(now.getTime()+(S.h||0)*864e5),H=hij(hx),hs=H[0]+" "+EN[H[1]-1]+" "+H[2]+" AH",UM=["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذیقعد","ذوالحجہ"],ud=function(n){return String(n).replace(/\d/g,function(c){return "۰۱۲۳۴۵۶۷۸۹".charAt(+c)})};
 $("hj").style.display="none";$("hj2").textContent=H[0]+" "+UM[H[1]-1]+" "+H[2]+" ہجری AH";
 $("clk").textContent=now.toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:true});
 $("loc").textContent="";$("loc").style.display="none";
 var cc=curP(now,t),sel=cc?cc.r:nx,nk=sel[0].split(" ")[0],jj=jt(nk,sel[1]),zz=azt(sel[1],jj,nk),en=cc?cc.en:endOfP(nk,calc(sel[1]),sel[1]);
 var zr=rowOf(t,"Sunrise"),zd=rowOf(t,"Dhuhr"),zm=rowOf(t,"Maghrib"),ZM=12e5,zw=null;
 [[zr&&zr[1],zr&&new Date(zr[1].getTime()+ZM),"\u0635\u0628\u062d \u06a9\u0627 \u0632\u0648\u0627\u0644"],[zd&&ZST(t,zd),zd&&zd[1],"\u062f\u0648\u067e\u06c1\u0631 \u06a9\u0627 \u0632\u0648\u0627\u0644"],[zm&&new Date(zm[1].getTime()-ZM),zm&&zm[1],"\u0645\u063a\u0631\u0628 \u0633\u06d2 \u067e\u06c1\u0644\u06d2 \u06a9\u0627 \u0632\u0648\u0627\u0644"]].forEach(function(w){if(w[0]&&w[0]<=now&&now<w[1])zw=w});var ish=zw?null:(ISH(t,now)||TJD(t,now)),zx=zw||ish;
 $("nn").textContent=zx?zx[2]:UN(nk);$("nl").textContent=zw?"Forbidden time":ish?ish[3]:(cc?"Current prayer · ends in":"Next prayer · starts in");
 var NXE=$("zb");if(NXE)NXE.className=zw?"zb zon":"zb";
 $("nj").className=zx?"nj nj2":"nj";$("nj").innerHTML=zx?'<div><small>Start</small>'+fmt(zx[0])+'</div><div><small>End</small>'+fmt(zx[1])+'</div>':'<div><small>Start</small>'+fmt(sel[1])+'</div><div><small>Azan</small>'+(zz?fmt(zz):'—')+'</div><div><small>Jamat</small>'+(jj?fmt(jj):'—')+'</div><div><small>End</small>'+(en?fmt(en):'—')+'</div>';
 var N2=$("n2");
 if(cc||zx){var q1=nx[0].split(" ")[0],q2=jt(q1,nx[1]),q3=azt(nx[1],q2,q1),q4=endOfP(q1,calc(nx[1]),nx[1]),qs=Math.max(0,Math.floor((nx[1]-now)/1000)),P2=function(n){return String(n).padStart(2,"0")};
  N2.innerHTML='<div class="n2h"><b>'+UN(q1)+'</b><div class="n2r"><small>starts in</small><div class="cdw cdw2">'+CDH(qs)+'</div></div></div><div class="nj"><div><small>Start</small>'+fmt(nx[1])+'</div><div><small>Azan</small>'+(q3?fmt(q3):'\u2014')+'</div><div><small>Jamat</small>'+(q2?fmt(q2):'\u2014')+'</div><div><small>End</small>'+(q4?fmt(q4):'\u2014')+'</div></div>';N2.style.display="block"}
 else{N2.innerHTML="";N2.style.display="none"}
 $("cd").innerHTML=zx?"":CDH(Math.max(0,Math.floor(((cc?cc.en:nx[1])-now)/1000)));
 $("jz").innerHTML="";$("jz").style.display="none";
 var RH=function(x){return '<div class="r'+(x[2]?' sub':'')+(x[3]&&!x[4]?' zw':'')+(x[0]==(zx?zx[2]:sel[0])?' on':'')+'"><span>'+UN(x[0])+jl(x)+'</span><span>'+fmt(x[1])+(x[3]?' – '+fmt(x[3]):'')+'</span></div>'};
 $("list").innerHTML=MAINL(t).map(RH).join("");
 var XT=[];$("xl").innerHTML=XT.map(RH).join("");$("xl").style.display=XT.length?"block":"none";
}
function save(){try{localStorage.setItem("pt",JSON.stringify(S))}catch(e){}}
function sync(){$("an").value=S.an||"";cbuild();$("ad").value=S.ad||"rl";$("tn").value=S.t||"";zbuild();$("jm").value=S.jm||0;jbuild();$("hd").value=S.h||0;$("m").value=S.m;$("a").value=S.a;$("la").value=S.lat;$("lo").value=S.lng}
$("apply").onclick=function(){var la=parseFloat($("la").value),lo=parseFloat($("lo").value);
 if(!isNaN(la)&&!isNaN(lo)){S.lat=la;S.lng=lo;S.name="Custom location";S.manual=1}
 S.ct={};document.querySelectorAll("#cf input").forEach(function(i){if(i.value.trim()!=="")S.ct[i.dataset.k]=i.value.trim()});S.an=$("an").value.trim();S.ad=$("ad").value;S.t=$("tn").value.trim();S.za={};document.querySelectorAll("#zf input").forEach(function(i){S.za[i.dataset.k]=i.value});S.jm=+$("jm").value;S.j={};document.querySelectorAll("#jf input").forEach(function(i){S.j[i.dataset.k]=i.value});S.m=$("m").value;S.a=+$("a").value;S.h=+$("hd").value;save();render()};
function gps(){var st=$("st");
 if(!navigator.geolocation){st.textContent="Location is not available here. Choose a city or enter coordinates.";return}
 st.textContent="Finding your location…";
 navigator.geolocation.getCurrentPosition(function(p){S.lat=p.coords.latitude;S.lng=p.coords.longitude;S.name="Your location";S.manual=0;save();sync();render();st.textContent="Location updated."},function(){st.textContent="Location is blocked here. Choose a city below or enter coordinates, then tap Apply."},{timeout:8000})}
$("gps").onclick=gps;
var C=[["Srinagar",34.0837,74.7973],["Baramulla",34.209,74.3436],["Anantnag",33.7311,75.1487],["Jammu",32.7266,74.857],["Delhi",28.6139,77.209],["Mumbai",19.076,72.8777],["Kolkata",22.5726,88.3639],["Hyderabad",17.385,78.4867],["Lucknow",26.8467,80.9462],["Lahore",31.5204,74.3587],["Karachi",24.8607,67.0011],["Dhaka",23.8103,90.4125],["Dubai",25.2048,55.2708],["Riyadh",24.7136,46.6753],["Makkah",21.4225,39.8262],["Madinah",24.4672,39.6024]];
$("city").innerHTML+=C.map(function(c,i){return '<option value="'+i+'">'+c[0]+'</option>'}).join("");
$("city").onchange=function(){var c=C[this.value];if(!c)return;S.lat=c[1];S.lng=c[2];S.name=c[0];S.manual=1;save();sync();render()};
sync();render();setInterval(render,1000);if(!S.manual)gps();
$("lf").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,256/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(im.width*k));cv.height=Math.max(1,Math.round(im.height*k));cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);var u=cv.toDataURL("image/png");if(u.length>200000)u=cv.toDataURL("image/jpeg",.85);S.l=u;render()};im.src=r.result};r.readAsDataURL(f)};
var mqX=null,mqT=0,mqD=null;
function mqTick(t){var el=$("at"),box=$("ann");
 if(S.an&&el.offsetWidth){var w=el.offsetWidth,cw=box.clientWidth;var lr=S.ad==="lr";if(mqD!==lr){mqD=lr;mqX=null}if(mqX===null)mqX=lr?-w:cw;if(!mqT)mqT=t;var dt=Math.min(.1,(t-mqT)/1000);mqT=t;if(lr){mqX+=70*dt;if(mqX>cw)mqX=-w}else{mqX-=70*dt;if(mqX<-w)mqX=cw}el.style.transform="translateX("+mqX+"px)"}else{mqT=0;mqX=null}
 requestAnimationFrame(mqTick)}
if(typeof requestAnimationFrame!=="undefined")requestAnimationFrame(mqTick);
$("lr").onclick=function(){S.l="";$("lf").value="";render()};
function readGh(){return{repo:$("gr").value.trim(),branch:$("gb").value.trim()||"main",token:$("gt").value.trim()}}
try{var G=JSON.parse(localStorage.getItem("ghc")||"{}");$("gr").value=G.repo||"";$("gb").value=G.branch||"main";$("gt").value=G.token||""}catch(e){}
$("pub").onclick=async function(){
 $("apply").onclick();var ps=$("ps"),g=readGh();
 if(!g.repo||!g.token){ps.textContent="Fill in the GitHub repository and token first.";return}
 try{localStorage.setItem("ghc",JSON.stringify(g))}catch(e){}
 var c={j:S.j,jm:1,za:S.za,h:S.h,t:S.t,l:S.l,an:S.an,ad:S.ad,ct:S.ct},u="https://api.github.com/repos/"+g.repo+"/contents/config.json",
 hd={Authorization:"Bearer "+g.token,Accept:"application/vnd.github+json"};
 ps.textContent="Saving\u2026";
 try{var r=await fetch(u+"?ref="+encodeURIComponent(g.branch),{headers:hd,cache:"no-store"}),sha=r.ok?(await r.json()).sha:undefined;
  var b={message:"Update timings",content:btoa(unescape(encodeURIComponent(JSON.stringify(c,null,1)))),branch:g.branch};if(sha)b.sha=sha;
  var w=await fetch(u,{method:"PUT",headers:hd,body:JSON.stringify(b)});
  ps.textContent=w.ok?"Saved. The public app shows the new timings within a few minutes.":"GitHub said no ("+w.status+"). Check the repository name, branch and token.";
  if(w.ok){try{localStorage.setItem("cfgc",JSON.stringify(c))}catch(e){}}
 }catch(e){ps.textContent="Could not reach GitHub. Check your internet."}
};
function applyCfg(c){CFG=c||{};S.t=CFG.t||"";S.an=String(CFG.an||"");S.ad=CFG.ad==="lr"?"lr":"rl";S.ct=CFG.ct||{};S.l=CFG.l||"";S.j=CFG.j||{};S.jm=1;S.za=CFG.za||{};S.h=CFG.h||0;sync();render()}
if(typeof fetch!=="undefined")fetch("config.json?"+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(c){try{localStorage.setItem("cfgc",JSON.stringify(c))}catch(e){}applyCfg(c)}).catch(function(){});

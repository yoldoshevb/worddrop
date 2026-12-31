/* Hisobga kirmagan kitobxonning sahifasi: hammaga bir xil yong'oq javon. Kim kirayotgani hali noma'lum,
   shuning uchun gulli shkaf ham, safar sandig'i ham emas: kutubxona chirog'i, ochiq kitob va qisqichdagi kirish varag'i. */
var KU=(function(){
function sv(c,w,h,s){return '<svg class="'+c+'" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function P(d,f,w){return '<path d="'+d+'" style="fill:'+f+'"'+(w===0?' stroke="none"':' stroke-width="'+(w||2.6)+'"')+'/>'}
function Q(d,c,w,o){return '<path d="'+d+'" fill="none" style="stroke:'+(c||'var(--line)')+'" stroke-width="'+(w||2)+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function sh(d,o){return '<path d="'+d+'" fill="#1E0A28" stroke="none" opacity="'+(o||.2)+'"/>'}
function hi(d,o,w){return Q(d,'#fff',w,o||.5)}
function O(x,y,r,f,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+f+'" stroke-width="'+(w||2)+'"/>'}
/* ikki kitob ustidagi yashil shishali stol chirog'i. Tunda yonadi */
function chiroq(){var s='<path class="ku-nur" d="M24 79H108L121 211H13Z" stroke="none"/><ellipse cx="67" cy="211" rx="54" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>';
 /* pastki kitob: umurtqasi bizga qaragan */
 s+=P('M24 190H110C114 190 116 193 116 200S114 210 110 210H24C20 210 18 207 18 200S20 190 24 190Z','#B4473A',2.8)+sh('M19 203H115C114.500 207 113 208.700 110 208.700H24C21 208.700 19.500 207 19 203Z',.24)+
  Q('M31 191V209M37 191V209M97 191V209M103 191V209','#F2C14E',2)+Q('M52 197.500H82M58 202.500H76','#F2C14E',1.800)+hi('M24 193.500H28M41 193.500H70',.45,1.800);
 /* ustki kitob: varaqlari bizga qaragan, orasida xatcho'p */
 s+=P('M34 172H105V190H34C29 190 27 187 27 181S29 172 34 172Z','#2F5F8F',2.8)+P('M36 176H107V186H36C33.500 186 32.500 184 32.500 181S33.500 176 36 176Z','#FFF5DC',1.800)+Q('M38 179.300H104M37 182.700H105','#CDB588',1.100)+P('M88 181H96V201L92 197L88 201Z','#F2C14E',1.800);
 /* tagligi va ustuni */
 s+=P('M63 92H69V156H63Z','var(--brass)',2.400)+sh('M66.800 93.500H68V155H66.800Z',.3)+P('M40 172V168.500C40 165 43 164 48 163C57 161 61 158 62 152H70C71 158 75 161 84 163C89 164 92 165 92 168.500V172Z','var(--brass)')+sh('M41.300 168.500H90.700V170.700H41.300Z',.26)+hi('M48 165.800C55 164.500 60 162.500 63 159.500',.7,1.800)+
  P('M58.500 122C58.500 118.500 61 117 66 117S73.500 118.500 73.500 122S71 127 66 127S58.500 125.500 58.500 122Z','var(--brass2)',2.200)+hi('M62 120.300H66.500',.6,1.400);
 s+=P('M58 78H74V86C74 90 71 92.500 66 92.500S58 90 58 86Z','var(--brass2)',2.400)+hi('M61.500 82V86',.6,1.600);
 /* zanjiri qalpoq ichidan tushadi */
 s+=Q('M92 78V105','var(--line)',3.200)+'<path d="M92 79V104" fill="none" style="stroke:var(--brass)" stroke-width="2.200" stroke-dasharray=".1 3.600"/>'+P('M88.500 107C88.500 104.500 90 103.500 92 103.500S95.500 104.500 95.500 107L96.500 112C96.500 114 95 115 92 115S87.500 114 87.500 112Z','var(--brass)',2);
 /* qalpog'i: chetidan ichki oq shishasi ko'rinadi */
 s+=P('M17 73H115C114 79.500 104 81.500 66 81.500S18 79.500 17 73Z','var(--ku-ic)',2.400);
 s+=P('M44 27H88C95 27 99 29.500 101.500 35L117 67.500C119.500 73 117 76 112 76H20C15 76 12.500 73 15 67.500L30.500 35C33 29.500 37 27 44 27Z','var(--ku-sh)',3)+
  sh('M88 28.500C94.500 28.500 98 30.800 100.200 35.600L115.600 68.100C117.500 72.300 115.800 74.500 112 74.500H20C16.700 74.500 14.900 72.700 15.800 69.500C40 71 80 70.500 98 66C101 58 95 40 88 28.500Z',.2)+
  hi('M36.500 38L25.500 61',.75,4)+hi('M45 33.500H56',.75,3.200)+hi('M44 41L39 52',.4,2.600);
 s+=P('M56 27C56 22.500 60 20.500 66 20.500S76 22.500 76 27Z','var(--brass)',2.400)+O(66,15.500,4.800,'var(--brass)',2.400)+hi('M64.300 14.200L65.300 13.200',.8,1.600);
 return sv('hb-kz',132,216,s)}
/* karniz o'rtasidagi lavha: ochiq kitob */
function lavha(){var o=P('M75 1C62 1 56 7 44 7C32 7 27 13 22 23C27 33 32 39 44 39C56 39 62 45 75 45C88 45 94 39 106 39C118 39 123 33 128 23C123 13 118 7 106 7C94 7 88 1 75 1Z','var(--brass)',2.4)+P('M75 5.500C63 5.500 57 11 45 11C36 11 31 15 27.500 23C31 31 36 35 45 35C57 35 63 40.500 75 40.500C87 40.500 93 35 105 35C114 35 119 31 122.500 23C119 15 114 11 105 11C93 11 87 5.500 75 5.500Z','var(--lq2)',1.6);
 o+=P('M50 15.500H100V34.500H81C78.500 34.500 77.500 36.500 75 36.500S71.500 34.500 69 34.500H50Z','#B4473A',2)+P('M75 14.500C70 10.500 61 10 53.500 11.500V31C61 29.800 70 30 75 33.500Z','#FFF5DC',1.800)+P('M75 14.500C80 10.500 89 10 96.500 11.500V31C89 29.800 80 30 75 33.500Z','#FFF5DC',1.800)+
  sh('M75 14.500C73.500 13.300 72 12.500 70.300 11.900V30.700C72 31.300 73.600 32.200 75 33.500Z',.16)+Q('M58 16C61.500 15.500 65 15.700 68 16.600M58 20.300C61.500 19.800 65 20 68 20.900M58 24.600C61.500 24.100 65 24.300 68 25.200M82 16.600C85 15.700 88.500 15.500 92 16M82 20.900C85 20 88.500 19.800 92 20.300M82 25.200C84 24.600 86 24.400 88 24.400','#8C7550',1.300);
 return sv('hb-uy',150,46,o)}
function tepa(){return '<div class="hb-tp"><i class="hb-t1"></i><i class="hb-t2"></i><i class="hb-t3"></i>'+lavha()+'</div>'}
/* varaqni ushlab turgan mis qisqich, devordagi mixga ilingan */
function qisqich(){return sv('hb-gb',96,66,O(48,9,4.200,'var(--brass2)',2)+Q('M37 34C31 20 34 6 48 6S65 20 59 34','var(--line)',6)+Q('M37 34C31 20 34 6 48 6S65 20 59 34','#D8D3E2',2.400)+
  P('M22 34H74L81 57C82 61 80 63 76 63H20C16 63 14 61 15 57Z','var(--brass)',2.8)+sh('M16.500 56H79.500C80.500 59.500 79 61.600 76 61.600H20C17 61.600 15.500 59.500 16.500 56Z',.24)+hi('M27 42L23.500 53',.65,2.600)+O(48,49,5.500,'var(--card)',2.200)+
  P('M20 28H76C80 28 82 30 82 33S80 38 76 38H20C16 38 14 36 14 33S16 28 20 28Z','var(--brass2)',2.600)+hi('M21 31.500H54',.6,1.800))}
/* bankaning po'kak tiqini */
function tiqin(){return P('M27 12C27 9 38 7 58 7S89 9 89 12L86 35H30Z','#D9A865',2.600)+P('M27 12C27 9 38 7 58 7S89 9 89 12S78 17 58 17S27 15 27 12Z','#EBC690',2.200)+sh('M76 16.300C81 15.700 85 15 87.300 14L84.700 33.700H75Z',.18)+Q('M36 22H40M47 27H52M61 21.500H64M69 28.500H72M41 12H45M56 11H59M70 13H74','#9A6A34',1.800)+P('M24 32H92V39H24Z','#CFEDE6',2.200)+hi('M29 35H58',.8,1.800)}
return{chiroq:chiroq,tepa:tepa,qisqich:qisqich,tiqin:tiqin}})();


const parts = [
['uno','아두이노 UNO R3','제어 보드',18000,'입력값을 처리하고 출력 장치를 제어하는 5V 논리 보드.'],
['nano','아두이노 Nano (classic)','제어 보드',12000,'소형 ATmega328P 기반 5V 보드.'],
['dht','DHT11 온습도 센서 모듈','입력 장치',3000,'온도와 습도를 디지털 신호로 전달한다.'],
['ldr','조도 센서 AO 모듈','입력 장치',1500,'빛의 세기에 따라 아날로그 출력이 달라진다.'],
['ultra','HC-SR04 초음파 센서','입력 장치',2500,'초음파 왕복 시간으로 거리를 추정한다.'],
['ir','적외선 반사 센서','입력 장치',2000,'반사되는 적외선으로 물체나 선을 감지한다.'],
['pir','PIR 인체 감지 센서','입력 장치',3500,'적외선 변화로 움직임을 감지한다.'],
['soil','토양 수분 센서 모듈','입력 장치',4000,'토양 수분에 따른 전기적 특성 변화를 측정한다.'],
['button','푸시 버튼','입력 장치',200,'누르면 접점이 연결된다.'],
['pot','10kΩ 가변저항','입력 장치',600,'회전 위치에 따라 분압 출력이 달라진다.'],
['led','LED','출력 장치',200,'전류가 흐르면 빛을 내는 다이오드.'],
['rgb','RGB LED','출력 장치',500,'세 가지 색의 LED 밝기를 조합한다.'],
['buzz','능동 부저 모듈','출력 장치',1000,'제어 신호로 소리를 발생시킨다.'],
['servo','SG90 서보 모터','출력 장치',4500,'제어 펄스에 따라 목표 각도로 회전한다.'],
['motor','DC 모터','출력 장치',3000,'전기에너지를 회전 운동으로 변환한다.'],
['fan','DC 팬','출력 장치',4500,'모터로 날개를 돌려 공기를 이동시킨다.'],
['lcd','I2C LCD 1602','출력 장치',6000,'문자 데이터를 화면에 표시한다.'],
['oled','I2C OLED 모듈','출력 장치',6500,'작은 화면에 글자나 그림을 표시한다.'],
['board','브레드보드','보조 부품',2500,'납땜 없이 회로를 연결한다.'],
['wire','점퍼선','보조 부품',200,'부품 사이 전기적 연결을 만든다.'],
['res','220Ω 저항','보조 부품',100,'LED 전류를 제한하는 데 사용한다.'],
['driver','모터 드라이버 모듈','보조 부품',4500,'제어 신호로 모터 구동 전류를 제어한다.'],
['power','적합한 외부 전원','보조 부품',6000,'부하 정격에 맞는 전원을 별도로 공급한다.'],
['usb','USB 케이블','보조 부품',2000,'보드 전원 및 프로그램 업로드에 사용한다.'],
['diode','보호 다이오드','보조 부품',200,'유도성 부하의 역기전력 보호에 활용한다.']
].map(([id,name,cat,price,desc])=>({id,name,cat,price,desc}));

const features = [
['빛 측정',{ldr:1,wire:3}],['온습도 측정',{dht:1,wire:3}],['거리 측정',{ultra:1,wire:4}],['움직임 감지',{pir:1,wire:3}],['버튼 입력',{button:1,wire:2}],['토양 수분 측정',{soil:1,wire:3}],
['빛으로 알림',{led:1,res:1,wire:2}],['소리로 알림',{buzz:1,wire:3}],['각도 제어',{servo:1,power:1,wire:4}],['팬 제어',{fan:1,driver:1,power:1,wire:6}],['문자 표시',{lcd:1,wire:4}]
];

const templates = [
{name:'스마트 자동 조명', f:[0,6], color:'#f6f0d4', tone:'#7a6a31', desc:'주변 밝기에 따라 LED를 제어', tags:['입문','센서 + LED'], guide:'조도 모듈 AO → A0, VCC/GND → 모듈 정격에 맞는 전원/GND. LED는 D6 → 220Ω 저항 → LED 양극, 음극 → GND. 실제 밝기 변화 방향을 측정해 조건을 조정한다.', code:'void setup(){ pinMode(6, OUTPUT); Serial.begin(9600); }\nvoid loop(){\n  int light = analogRead(A0);\n  Serial.println(light);\n  digitalWrite(6, light < 400 ? HIGH : LOW);\n  delay(100);\n}'},
{name:'장애물 감지 알림 장치', f:[2,7], color:'#f0b8b8', tone:'#8d4754', desc:'가까운 물체를 감지하여 소리로 알림', tags:['입문','초음파 + 부저'], guide:'UNO 기준 HC-SR04 VCC→5V, GND→GND, Trig→D9, Echo→D10. 저전류 능동 부저 모듈 신호→D6, 전원은 모듈 정격에 맞춘다. 무응답을 가까운 물체로 판단하지 않도록 한다.', code:'void setup(){ pinMode(9,OUTPUT); pinMode(10,INPUT); pinMode(6,OUTPUT); }\nvoid loop(){\n  digitalWrite(9,LOW); delayMicroseconds(2);\n  digitalWrite(9,HIGH); delayMicroseconds(10); digitalWrite(9,LOW);\n  unsigned long t=pulseIn(10,HIGH,30000);\n  float cm=t*0.0343/2;\n  digitalWrite(6,t>0 && cm<20 ? HIGH:LOW);\n  delay(100);\n}'},
{name:'스마트 온도 조절 장치', f:[1,9], color:'#c3e0c0', tone:'#4f7758', desc:'기준 온도에 따라 팬을 제어', tags:['응용','온습도 + 팬'], guide:'DHT11 모듈 DATA→D2. 팬은 보드 핀에서 직접 구동하지 않는다. 팬의 정격에 맞는 외부 전원과 드라이버를 사용하고 GND를 공유한다. 아래 코드는 활성 HIGH 방식 단일 입력 드라이버 예시이며 실제 모델의 데이터시트를 먼저 확인한다.', code:'#include <DHT.h>\nDHT dht(2,DHT11);\nvoid setup(){ dht.begin(); pinMode(6,OUTPUT); }\nvoid loop(){\n  float t=dht.readTemperature();\n  digitalWrite(6,!isnan(t) && t>=28 ? HIGH:LOW);\n  delay(2000);\n}'},
{name:'스마트 자동문', f:[2,8], color:'#b3dcd3', tone:'#456f68', desc:'접근 물체에 따라 서보 각도 변경', tags:['응용','초음파 + 서보'], guide:'HC-SR04는 Trig→D9, Echo→D10, 5V/GND에 연결한다. SG90 신호→D6, 모터 전원은 정격에 맞는 별도 전원, GND는 UNO와 공통 연결한다. 실제 출입문이 아닌 작은 모형용이다.', code:'#include <Servo.h>\nServo door;\nvoid setup(){ pinMode(9,OUTPUT); pinMode(10,INPUT); door.attach(6); }\nvoid loop(){\n  digitalWrite(9,LOW); delayMicroseconds(2);\n  digitalWrite(9,HIGH); delayMicroseconds(10); digitalWrite(9,LOW);\n  unsigned long t=pulseIn(10,HIGH,30000);\n  if(t>0) door.write(t*0.0343/2<20 ? 90:0);\n  delay(100);\n}'}
];

const scienceSource = 'https://dn.vivasam.com/vs/promotion2022/830/index/download/22%EA%B0%9C%EC%A0%95_%EA%B3%BC%ED%95%99%ED%83%90%EA%B5%AC%EC%8B%A4%ED%97%981%2C2%20%ED%86%B5%ED%95%A9.pdf#page=4';
const scienceTemplates = [
{
 id:'ramp',course:1,page:20,name:'경사면과 낙하 운동',desc:'질량이 다른 물체의 운동 시간 비교',concept:'중력, 운동, 공정한 비교', color:'#f6f0d4', tone:'#7a6a31',
 question:'크기와 모양이 비슷한 물체의 질량을 바꾸면 같은 경사면을 굴러가는 시간이 달라질까?',
 hypothesis:'질량만 달라진다면 이동 시간은 크게 달라지지 않을 것이다.',
 independent:'물체의 질량',dependent:'일정 구간을 이동하는 데 걸린 시간',controlled:'경사각, 출발 위치, 이동 거리, 물체의 지름과 형태, 놓는 방법',
 x:'질량 (g)',y:'이동 시간 (s)', conditions:['',''],trials:3,
 tools:[['경사판과 미끄럼 방지 받침', '단단한 판과 안정적인 받침'],['크기·형태가 같은 질량이 다른 구 2종 이상','학교 실험용 구'],['전자저울','학교 저울'],['자·줄자','눈금 테이프'],['스톱워치 또는 촬영 기기','슬로모션 영상']],
 req:{}, steps:['경사판을 낮고 안정적으로 설치하고 출발선과 도착선을 표시한다.','지름과 형태가 비슷한 물체의 질량을 측정한다.','물체를 밀지 않고 같은 위치에서 놓아 이동 시간을 측정한다.','각 조건을 세 번 측정하고 평균과 차이를 비교한다.'],
 safety:'경사판을 고정하고 바닥 가까이에서 실험한다. 떨어지는 물체를 발이나 손으로 막지 않는다.',
 deeper:['경사각을 바꾸면 시간 차이는 어떻게 달라질까?','측정 방법(수동 타이머와 영상 분석)에 따른 오차는 어느 쪽이 작을까?'],
 art:'<path d="M17 81H145L17 23Z" fill="#d9bc9e"/><path d="M17 23L145 81" stroke="#54463a" stroke-width="3"/><circle cx="44" cy="25" r="12" fill="#a9d4cb"/><circle cx="87" cy="45" r="12" fill="#e7a4ad"/><path d="M36 100h115m-65-5v10m42-10v10" />'
},
{
 id:'prism',course:1,page:56,name:'프리즘과 빛의 분산',desc:'입사 방향에 따라 나타나는 빛의 색 변화 관찰',concept:'굴절, 분산, 가시광선',color:'#f6e0e3',tone:'#8d4754',
 question:'프리즘을 통과하는 빛의 입사 방향에 따라 화면에 나타나는 색 띠의 너비는 어떻게 달라질까?',
 hypothesis:'입사 방향이 달라지면 화면에 보이는 색 띠의 위치와 너비도 달라질 것이다.',
 independent:'프리즘에 들어가는 빛의 입사 방향 또는 각도',dependent:'스크린에서 관찰되는 색 띠의 너비',controlled:'손전등, 프리즘, 스크린 거리, 실내 밝기, 측정 기준',
 x:'입사 방향/각도',y:'색 띠 너비 (cm)',conditions:['각도 A','각도 B','각도 C'],trials:3,
 tools:[['백색 LED 손전등','밝기가 일정한 LED 광원'],['교육용 삼각 프리즘','학교 광학 실험 도구'],['흰색 스크린','흰 종이'],['자와 각도기','눈금 종이']],
 req:{},steps:['어두운 곳에서 흰 종이를 고정하고 손전등과 프리즘을 배치한다.','손전등과 스크린 거리를 일정하게 유지하면서 빛의 입사 방향을 바꾼다.','색 띠가 관찰되면 사진을 기록하고 같은 기준으로 너비를 잰다.','반복 측정한 너비와 색 배열을 비교한다. 색 띠가 불명확하면 관찰 실패로 표시한다.'],
 safety:'레이저나 태양을 직접 광원으로 사용하지 않는다. 빛을 눈에 비추지 않고 유리 도구를 조심히 다룬다.',
 deeper:['광원의 종류에 따라 색 띠는 어떻게 달라질까?','프리즘과 스크린 사이 거리를 바꾸면 어떤 관계가 나타날까?'],
 art:'<rect x="12" y="34" width="36" height="34" rx="7" fill="#f1cf9e"/><path d="M48 51L77 51" stroke="#d4a45e" stroke-width="4"/><path d="M79 17L116 80H43Z" fill="#b9ded9" opacity=".8"/><path d="M96 52l65-15" stroke="#df8491" stroke-width="4"/><path d="M97 56l64 0" stroke="#e6bd6d" stroke-width="4"/><path d="M97 60l64 15" stroke="#91bfa6" stroke-width="4"/><path d="M95 63l66 30" stroke="#9cafd4" stroke-width="4"/>'
},
{
 id:'climate',course:1,page:60,name:'기후 변화 데이터 분석',desc:'관측값을 모아 기온의 장기 변화 시각화',concept:'시계열 자료, 추세, 자료 해석',color:'#e1edde',tone:'#4f7758',
 question:'한 지역의 연평균 기온은 장기간에 걸쳐 어떤 변화 경향을 보일까?',
 hypothesis:'분석 기간 동안 연평균 기온은 전체적으로 증가하는 경향을 보일 것이다.',
 independent:'관측 연도',dependent:'같은 관측소의 연평균 기온',controlled:'관측소, 기온 지표와 단위, 연평균의 집계 방식, 분석 기간 설정',
 x:'연도',y:'연평균 기온 (°C)',conditions:['','','','',''],trials:1,
 tools:[['공개 기상 관측 자료','기상자료개방포털의 동일 관측소 자료'],['인터넷과 스마트 기기','학교 컴퓨터 또는 태블릿']],
 req:{},steps:['한 지역의 동일 관측소를 선택한다. 기상자료개방포털 등에서 연평균 기온 자료를 확보하고 출처를 기록한다.','같은 기준으로 집계된 연도별 데이터를 입력한다. 결측값은 0으로 대체하지 않는다.','연도를 오름차순으로 정렬해서 그래프를 확인한다.','장기 경향과 단기 변동을 구분하고 자료 범위의 한계를 기록한다.'],
 safety:'과학 데이터의 출처, 단위, 기간을 반드시 명시한다. 개별 연도나 짧은 구간만으로 장기 기후 변화를 단정하지 않는다.',
 deeper:['최고·최저 기온의 경향도 연평균과 비슷할까?','서로 다른 지역의 관측소를 비교하면 어떤 차이가 나타날까?'],
 art:'<rect x="20" y="13" width="136" height="86" rx="12" fill="#fffaf0"/><path d="M35 28v55h106" /><path d="M39 69l20-8 17 10 22-24 16 10 21-25" stroke="#c97686" stroke-width="3.5"/><circle cx="39" cy="69" r="3" fill="#e8a4ad"/><circle cx="135" cy="32" r="3" fill="#e8a4ad"/><path d="M37 43h102M37 58h102M37 73h102" stroke="#cbdad2" stroke-dasharray="3 4"/>'
},
{
 id:'accel',course:2,page:24,name:'가속도 측정 실험',desc:'스마트 기기의 운동 센서로 움직임 비교',concept:'가속도, 센서, 운동 상태',color:'#dcefeb',tone:'#456f68',
 question:'정지, 천천히 출발, 빠르게 출발하는 조건에서 센서가 측정하는 최대 가속도는 어떻게 달라질까?',
 hypothesis:'출발 속도 변화가 클수록 고정된 방향에서 측정한 가속도의 크기가 커질 것이다.',
 independent:'이동 조건',dependent:'측정 구간 내 선형 가속도 최대 크기',controlled:'스마트 기기 방향, 측정 앱과 설정, 이동 경로, 측정 시간',
 x:'이동 조건',y:'최대 가속도 (m/s²)',conditions:['정지','천천히 출발','빠르게 출발'],trials:3,
 tools:[['가속도 센서가 있는 스마트 기기','학교용 센서 또는 SPIKE 센서'],['센서 측정 앱','선형 가속도 기록 기능이 있는 앱'],['완충 재료와 고정 장치','저속 모형 수레']],
 req:{},steps:['학교에서 안전하게 통제할 수 있는 저속 이동 조건을 정한다.','기기를 모형 수레에 단단히 고정하고 같은 방향·설정으로 측정한다.','정지와 서로 다른 출발 조건에서 선형 가속도를 각각 기록한다.','각 조건의 최대 가속도 크기를 입력해 평균을 비교한다. 앱의 중력 포함 여부를 확인한다.'],
 safety:'놀이기구나 차량에서 휴대전화를 꺼내 측정하지 않는다. 안전한 저속 모형 또는 교사가 허용한 기존 자료만 활용한다.',
 deeper:['측정축에 따라 기록되는 값은 어떻게 달라질까?','측정 간격이 최대 가속도 추정에 어떤 영향을 줄까?'],
 art:'<rect x="48" y="10" width="64" height="98" rx="12" fill="#a8c9da"/><rect x="54" y="22" width="52" height="68" rx="5" fill="#fffaf3"/><path d="M60 67l10-18 9 24 9-34 12 19" stroke="#c97686" stroke-width="3"/><path d="M15 47h24m-16-8l-8 8 8 8m99 18h26m-8-8l8 8-8 8" stroke-width="2.5"/><circle cx="80" cy="99" r="3" fill="#54463a"/>'
},
{
 id:'quake',course:2,page:26,name:'내진 설계 모형 제작',desc:'보강 구조에 따른 모형의 흔들림 비교',concept:'진동, 구조적 안정성, 보강재',color:'#f4edcf',tone:'#7a6a31',
 question:'같은 크기의 모형 건축물에서 대각선 보강재를 추가하면 흔들림의 크기가 달라질까?',
 hypothesis:'대각선 보강재를 사용한 모형에서 상단의 흔들림 폭이 더 작을 것이다.',
 independent:'보강재 구조',dependent:'건물 모형 상단의 최대 좌우 변위',controlled:'모형의 높이와 재료, 바닥판, 흔들기 폭과 횟수, 측정 위치',
 x:'구조 유형',y:'최대 변위 (cm)',conditions:['보강 없음','대각선 보강'],trials:3,
 tools:[['종이 빨대 또는 나무 막대','같은 종류의 가벼운 막대'],['접착 테이프','종이 연결 부품'],['바닥판','두꺼운 종이판'],['자·촬영 기기','눈금표와 스마트폰']],
 req:{},steps:['높이와 가로·세로가 같은 두 개의 작은 모형을 제작한다.','한 모형에만 대각선 보강재를 추가한다.','같은 바닥판에서 같은 진폭과 횟수로 약하게 흔들고 모형 상단 변위를 기록한다.','조건별 반복값 평균을 비교하고 실제 건물과 모형의 차이를 정리한다.'],
 safety:'소형·가벼운 재료만 사용한다. 바닥 가까이에서 실험하고 모형이 넘어지는 범위 밖에 둔다.',
 deeper:['보강재의 위치가 안정성에 어떤 영향을 줄까?','모형의 높이를 변경하면 흔들림이 어떻게 달라질까?'],
 art:'<rect x="13" y="98" width="153" height="10" rx="4" fill="#c9ae91"/><path d="M43 96V21h95v75M43 45h95M43 70h95M90 21v75" stroke-width="4"/><path d="M43 21l47 24-47 25 47 26m48-75L90 45l48 25-48 26" stroke="#79a99d" stroke-width="3"/><path d="M10 90h23m-15-7l-8 7 8 7m128-7h24m-8-7l8 7-8 7" stroke="#bd7380"/>'
},
{
 id:'air',course:2,page:36,name:'학교 주변 환경 측정',desc:'장소별 환경 센서 측정값 비교',concept:'환경 데이터, 반복 측정, 표본',color:'#dcefeb',tone:'#456f68',
 question:'학교에서 서로 다른 장소의 미세먼지 측정값은 어떤 차이가 있을까?',
 hypothesis:'장소에 따라 주변 활동과 공기 흐름이 달라 측정값에 차이가 나타날 것이다.',
 independent:'측정 장소',dependent:'PM2.5 농도 측정값',controlled:'측정 장치, 측정 높이, 안정화 시간, 날짜 및 비슷한 시간대, 측정 방법',
 x:'측정 장소',y:'PM2.5 (μg/m³)',conditions:['장소 A','장소 B','장소 C'],trials:3,
 tools:[['PM2.5 측정기','학교에서 대여 가능한 센서 측정기'],['기록지 또는 스마트 기기','BuildMate 기록 도구'],['장소 정보와 시간 기록','지도 또는 관찰 기록']],
 req:{},steps:['교사의 허락을 받은 안전한 교내 장소를 세 곳 정한다.','같은 측정기로 같은 높이와 안정화 시간을 유지해 값을 기록한다.','가능한 한 비슷한 시간대에 반복 측정하고 기상 및 주변 활동을 메모한다.','평균을 비교하되 위치뿐 아니라 측정 조건과 센서 한계도 함께 해석한다.'],
 safety:'차도, 공사장, 위험한 오염원 가까이 접근하지 않는다. 환경 센서값을 개인 건강 판정으로 해석하지 않는다. 직접 측정기가 없으면 출처가 명확한 공개 관측값을 활용한다.',
 deeper:['날짜나 시간대에 따라 측정값이 달라질까?','습도와 함께 비교하면 센서값 해석에 어떤 도움이 될까?'],
 art:'<rect x="23" y="29" width="103" height="70" rx="12" fill="#b6d8ca"/><rect x="35" y="39" width="79" height="31" rx="5" fill="#f8f3e7"/><path d="M43 59h9l7-11 8 14 8-9 9 5h19" stroke="#78a79b" stroke-width="2.5"/><path d="M40 82h8m6 0h8m6 0h8m6 0h8m6 0h8"/><path d="M140 28q11-15 22 0m-20 14q14-13 28 0m-26 14q8-8 16 0" stroke="#aabcce"/><circle cx="140" cy="76" r="4" fill="#e6b976"/><circle cx="154" cy="89" r="3" fill="#e6b976"/>'
},
{
 id:'impact',course:2,page:40,name:'안전사고 예방 장치 제작',desc:'완충 구조가 충격을 줄이는 효과를 모형으로 비교',concept:'충격량, 완충, 에너지 전달',color:'#f6e0e3',tone:'#8d4754',
 question:'같은 낙하 높이에서 완충재의 종류에 따라 점토에 남는 변형 깊이가 달라질까?',
 hypothesis:'부드럽게 변형되는 완충재를 사용하면 점토의 변형 깊이가 더 작아질 것이다.',
 independent:'완충재 종류',dependent:'아래 놓인 점토의 눌린 깊이',controlled:'낙하물의 질량과 형태, 낙하 높이, 점토 양과 초기 상태, 완충재 두께',
 x:'완충재 유형',y:'점토 눌림 깊이 (mm)',conditions:['완충재 없음','스펀지','접은 종이'],trials:3,
 tools:[['가벼운 낙하 모형','작은 플라스틱 블록'],['스펀지·종이 등 완충재','학교에서 승인한 부드러운 재료'],['점토','같은 종류의 모델링 점토'],['자·고정 높이 표시','눈금종이']],
 req:{},steps:['같은 양의 점토와 낮은 낙하 높이를 준비한다.','낙하물 바닥에 동일 두께의 완충재를 부착한 조건을 준비한다.','정해진 높이에서 물체를 놓아 점토 변형 깊이를 측정한다.','반복값의 평균을 비교한다. 변형 깊이는 충격의 간접 지표이며 힘의 직접 측정값은 아님을 기록한다.'],
 safety:'사람 또는 실제 안전 장비에 시험하지 않는다. 낮은 높이와 가벼운 모형을 사용해 손과 발을 보호한다.',
 deeper:['완충재 두께를 바꾸면 변형 깊이는 어떻게 달라질까?','재료를 겹쳐 사용했을 때 단일 재료와 어떻게 달라질까?'],
 art:'<path d="M79 10v28m-7-9l7 9 7-9" stroke="#bf7884" stroke-width="3"/><rect x="57" y="43" width="45" height="24" rx="5" fill="#a0bdd3"/><path d="M26 79q12-18 24 0t24 0t24 0t24 0t24 0v15H26Z" fill="#f1cb91"/><rect x="18" y="96" width="145" height="12" rx="4" fill="#c5b9ca"/><path d="M13 55h27m-18-6l-9 6 9 6M124 55h27m-9-6l9 6-9 6" />'
},
{
 id:'greenhouse',course:2,page:48,name:'스마트 온실 설계',desc:'센서와 마이크로컨트롤러를 이용한 온실 모형',concept:'센서 입력, 기준값 제어, 피드백',color:'#dfeeda',tone:'#4f7758',
 question:'온도 제어 기준값을 다르게 설정하면 온실 모형의 일정 시간 후 온도가 어떻게 달라질까?',
 hypothesis:'팬이 더 일찍 작동하도록 기준을 설정하면 모형 내부 온도가 낮아지는 경향을 보일 것이다.',
 independent:'팬 작동 온도 기준값',dependent:'동일 시간 후의 모형 내부 온도',controlled:'같은 모형과 팬, 주변 온도, 초기 내부 온도, 측정 위치와 시간',
 x:'작동 기준값 (°C)',y:'측정 종료 온도 (°C)',conditions:['','',''],trials:3,
 tools:[['투명 온실 모형','투명 용기와 통풍구'],['센서·제어 보드','아두이노 UNO와 온습도 센서'],['팬 구동 장치','정격에 맞는 드라이버 및 별도 저전압 전원'],['온도 기록용 기기','디지털 온도계 또는 센서 시리얼 로그']],
 req:{uno:1,dht:1,fan:1,driver:1,power:1,board:1,wire:10,usb:1},steps:['온실 모형과 온도 센서 위치를 고정한다.','제작 가이드의 온도 조절 예시를 참고해 입력값과 팬 제어 조건을 구성한다.','초기 조건을 비슷하게 맞추고 교사가 승인한 안전한 기준값별로 동일 시간 동안 온도를 측정한다.','팬 작동 상태와 최종 온도를 기록해 제어 조건을 비교한다.'],
 safety:'팬을 보드 핀에서 직접 구동하지 않는다. 저전압 정격 전원과 드라이버를 사용하고 물·전원이 닿지 않게 한다. 밀폐된 가열 장치나 뜨거운 광원은 사용하지 않는다.',
 deeper:['온도와 토양 수분을 동시에 제어하면 어떤 문제가 생길까?','팬의 켜짐·꺼짐 기준을 다르게 두면 잦은 동작을 줄일 수 있을까?'],
 art:'<path d="M14 50L79 9l66 41v50H14Z" fill="#d4ebdd"/><path d="M14 50h131M79 9v91M45 29v71m68-71v71" stroke="#8daea1"/><rect x="23" y="84" width="45" height="16" fill="#d3ad8e"/><path d="M44 84V62q-15-1-15-12 15 0 15 12 12-18 23-12-5 13-23 12" fill="#92bb8a"/><rect x="92" y="58" width="35" height="32" rx="4" fill="#9bbbd6"/><rect x="100" y="66" width="17" height="15" fill="#6c777c"/><path d="M127 74h22"/><circle cx="151" cy="61" r="15" fill="#fffaf1"/><path d="M151 61q-14-9-4-9t4 9q12 10 10 0t-10 0q-8 13-10 5t10-5" fill="#b8ced5"/>'
},
{
 id:'invention',course:2,page:54,name:'센서 활용 생활 발명품',desc:'생활 속 문제를 센서와 출력 장치로 해결',concept:'입력-처리-출력, 조건문, 시제품',color:'#dcefeb',tone:'#456f68',
 question:'주변의 밝기에 따른 LED 작동 조건을 조절하면 자동 조명 모형의 목표 동작과 일치하는 비율은 어떻게 달라질까?',
 hypothesis:'실제 측정한 밝기값을 기준으로 조건을 설정하면 원하는 동작과 일치하는 비율이 높아질 것이다.',
 independent:'조도 센서의 작동 기준값',dependent:'예상 동작과 실제 동작의 일치 비율',controlled:'센서 위치와 광원, LED, 테스트 밝기 조건, 테스트 횟수',
 x:'조도 기준값 (센서값)',y:'목표 동작 일치율 (%)',conditions:['','',''],trials:3,
 tools:[['해결할 생활 문제와 모형 설계 재료','종이·상자 등'],['제어 보드와 센서','아두이노 UNO + 조도 센서 예시'],['출력 부품','LED와 저항 예시'],['테스트 기록지','BuildMate 측정값 입력']],
 req:{uno:1,ldr:1,led:1,res:1,board:1,wire:5,usb:1},steps:['생활에서 해결할 문제를 정하고 입력·처리·출력 장치를 결정한다. 기본 예시는 자동 조명이다.','제작 가이드의 자동 조명 예시를 참고해 저전압 모형을 구성한다.','기준값을 변경하며 동일한 밝기 조건에서 테스트하고 목표 동작 일치 횟수를 기록한다.','일치한 횟수 ÷ 전체 시험 횟수 × 100으로 일치율을 계산하여 비교하고 개선한다.'],
 safety:'전원을 끄고 배선한다. 실제 전등이나 가정용 전원에 연결하지 않는다. 센서 모듈의 신호 방향과 전원 정격을 확인한다.',
 deeper:['거리 센서나 버튼 등 다른 입력을 사용하면 어떤 문제를 해결할 수 있을까?','두 개의 센서 조건을 조합하면 오작동을 줄일 수 있을까?'],
 art:'<rect x="12" y="64" width="80" height="36" rx="5" fill="#9bbbd6"/><rect x="36" y="73" width="23" height="17" rx="3" fill="#6c777c"/><path d="M22 72h7m-7 8h7m-7 8h7m38-16h14m-14 8h14m-14 8h14"/><path d="M91 72q22-35 44-6m-44 21q27 10 43-9" stroke="#b87985" stroke-width="2.5"/><path d="M122 43q-6-21 19-24 25 3 19 24-3 9-12 12v12h-15V55q-9-3-11-12" fill="#f6d69a"/><path d="M140 8v-5m23 16 7-5m-46 5-7-5" stroke="#d9ac68" stroke-width="2.5"/>'
}
];

const icons = {
  home:'<svg viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5"></path><path d="M7 10v9h10v-9"></path></svg>',
  design:'<svg viewBox="0 0 24 24"><path d="M7 4h10"></path><path d="M6 8h12"></path><path d="M8 12h8"></path><path d="M4 16h16"></path><path d="M9 20h6"></path></svg>',
  catalog:'<svg viewBox="0 0 24 24"><path d="M6 5h12"></path><path d="M6 10h12"></path><path d="M6 15h12"></path><path d="M6 19h8"></path></svg>',
  inventory:'<svg viewBox="0 0 24 24"><rect x="5" y="6" width="14" height="12" rx="2"></rect><path d="M9 6V4h6v2"></path></svg>',
  share:'<svg viewBox="0 0 24 24"><path d="M8 8h8"></path><path d="M8 16h8"></path><path d="M8 8l-3 3 3 3"></path><path d="M16 8l3 3-3 3"></path></svg>',
  guide:'<svg viewBox="0 0 24 24"><path d="M7 5h10"></path><path d="M7 9h10"></path><path d="M7 13h7"></path><path d="M7 19l3-3 3 3"></path></svg>',
  projects:'<svg viewBox="0 0 24 24"><path d="M5 7h14"></path><path d="M5 12h14"></path><path d="M5 17h9"></path></svg>',
  arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg>',
  spark:'<svg viewBox="0 0 24 24"><path d="M12 3v5"></path><path d="M12 16v5"></path><path d="M3 12h5"></path><path d="M16 12h5"></path><path d="m6.5 6.5 3 3"></path><path d="m14.5 14.5 3 3"></path><path d="m17.5 6.5-3 3"></path><path d="m9.5 14.5-3 3"></path></svg>',
  chip:'<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2"></rect><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"></path></svg>',
  box:'<svg viewBox="0 0 24 24"><path d="M12 3 4 7l8 4 8-4-8-4Z"></path><path d="M4 7v10l8 4 8-4V7"></path><path d="M12 11v10"></path></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M6 5h10a3 3 0 0 1 3 3v11H9a3 3 0 0 0-3 3Z"></path><path d="M6 5v14a3 3 0 0 1 3-3h10"></path></svg>',
  tool:'<svg viewBox="0 0 24 24"><path d="M14 6a3 3 0 0 0 4 4l-9 9-4 1 1-4 9-9Z"></path><path d="M15 5 19 9"></path></svg>'
};

const by = id => parts.find(p=>p.id===id);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => Number(n||0).toLocaleString('ko-KR') + '원';
const sampleStock = {uno:2,ldr:3,ultra:2,led:8,res:10,board:4,wire:30,buzz:2,servo:1,dht:2};

let state = {owned:{}, stock:{...sampleStock}, favorites:[], projects:[], current:null};
try{
  const saved = JSON.parse(localStorage.getItem('buildmate-v1'));
  if(saved) state = {...state, ...saved};
}catch(e){}

let page='home', selected=[0,6], projectName='', mode='template', query='', cat='전체', onlyFav=false, onlyMissing=false;
let slideIndex = 0, slideTimer = null;

function save(){
  try{ localStorage.setItem('buildmate-v1', JSON.stringify(state)); }
  catch(e){ console.warn('localStorage save failed', e); }
}

function current(){ return state.projects.find(p=>p.id===state.current) || null; }

function recommend(indices){
  if(!indices.length) return {};
  const result = {uno:1, board:1, usb:1};
  for(const i of indices){
    for(const [id,count] of Object.entries(features[i][1])){
      result[id] = id==='power' ? Math.max(result[id]||0, count) : (result[id]||0)+count;
    }
  }
  return result;
}

function match(req, owned, stock){
  return Object.entries(req).map(([id,need])=>{
    const have = Math.min(need, owned[id]||0);
    const shortage = need - have;
    const borrow = Math.min(shortage, stock[id]||0);
    return {id, need, have, borrow, buy: shortage - borrow};
  });
}

function metrics(req){
  const rows = match(req, state.owned, state.stock);
  const need = rows.reduce((s,r)=>s+r.need,0);
  const have = rows.reduce((s,r)=>s+r.have+r.borrow,0);
  const buy = rows.reduce((s,r)=>s+r.buy,0);
  const ready = need ? Math.round(have/need*100) : 0;
  const fullCost = rows.reduce((s,r)=>s + r.need*by(r.id).price,0);
  const buyCost = rows.reduce((s,r)=>s + r.buy*by(r.id).price,0);
  return {rows,need,ready,buy,fullCost,buyCost,saveCost:fullCost-buyCost};
}

function chooseTemplate(i){
  selected = [...templates[i].f];
  projectName = templates[i].name;
  mode='free';
  go('design');
}

function toggleFeature(i){
  selected = selected.includes(i) ? selected.filter(x=>x!==i) : [...selected, i];
  render();
}

function createProject(){
  if(!projectName.trim() || !selected.length){ alert('프로젝트 이름과 기능을 선택하세요.'); return; }
  const p = {id:Date.now(), name:projectName.trim(), features:[...selected], req:recommend(selected), checks:[]};
  state.projects.push(p);
  state.current = p.id;
  save();
  go('projects');
}

function editCount(group,id,v){
  const n = Math.max(0, Math.min(999, Math.floor(Number(v)||0)));
  state[group][id] = n;
  save();
  render();
}

function favorite(id){
  state.favorites = state.favorites.includes(id) ? state.favorites.filter(x=>x!==id) : [...state.favorites,id];
  save();
  if(page==='catalog') catalogUpdate();
  else render();
}

function loadSample(){
  state.owned = {uno:1, led:3, res:3, wire:5};
  state.stock = {...sampleStock};
  save();
  render();
}

function resetAll(){
  if(confirm('저장한 프로젝트, 보유 부품, 즐겨찾기를 모두 삭제할까요?')){
    state = {owned:{}, stock:{...sampleStock}, favorites:[], projects:[], current:null};
    save();
    render();
  }
}

function heading(title, sub=''){
  return `<header><h1>${title}</h1>${sub?`<p class="muted">${sub}</p>`:''}</header>`;
}

const projectArt = ["<ellipse cx=\"180\" cy=\"185\" rx=\"138\" ry=\"15\" fill=\"#d9cda1\" opacity=\".45\" stroke=\"none\"/>\n<rect x=\"42\" y=\"162\" width=\"272\" height=\"22\" rx=\"8\" fill=\"#d9bfa1\"/>\n<path d=\"M64 162v-20h94v20\" fill=\"#a8c5d9\"/>\n<rect x=\"69\" y=\"136\" width=\"84\" height=\"13\" rx=\"3\" fill=\"#6e7779\"/>\n<rect x=\"58\" y=\"144\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#e0dfda\"/>\n<rect x=\"105\" y=\"148\" width=\"30\" height=\"10\" rx=\"2\" fill=\"#54463a\"/>\n<path d=\"M147 148C187 146 167 172 210 170M80 138C58 104 120 105 127 123\" stroke=\"#c75f71\" stroke-width=\"3\"/>\n<rect x=\"107\" y=\"116\" width=\"40\" height=\"24\" rx=\"5\" fill=\"#b3dcd3\"/>\n<circle cx=\"127\" cy=\"128\" r=\"9\" fill=\"#f1cf86\"/><path d=\"M121 122v12h4v-12h4v12h4v-12\" stroke=\"#9c7358\" stroke-width=\"1.5\"/>\n<path d=\"M232 159V70\" stroke-width=\"12\" stroke=\"#9baf9a\"/><ellipse cx=\"232\" cy=\"162\" rx=\"42\" ry=\"9\" fill=\"#a2ae9d\"/>\n<path d=\"M196 68Q195 35 231 35Q267 35 268 68Z\" fill=\"#c3e0c0\"/>\n<path d=\"M190 68h84\" stroke-width=\"3\"/><ellipse cx=\"232\" cy=\"69\" rx=\"37\" ry=\"7\" fill=\"#fff4cc\"/>\n<path d=\"M200 78L166 151H298L264 78Z\" fill=\"#fff0ae\" opacity=\".62\" stroke=\"none\"/>\n<path d=\"M232 75v10m-25-5-7 10m58-10 7 10\" stroke=\"#c59c50\" stroke-width=\"2.5\"/>\n<circle cx=\"69\" cy=\"54\" r=\"20\" fill=\"#faf5e5\"/><path d=\"M76 38a16 16 0 1 0 8 25 18 18 0 0 1-8-25\" fill=\"#d7b96d\" stroke=\"none\"/><path d=\"M102 46v12m-6-6h12M49 90v8m-4-4h8\" stroke=\"#9c8754\"/>","<ellipse cx=\"180\" cy=\"185\" rx=\"140\" ry=\"15\" fill=\"#d99aa2\" opacity=\".38\" stroke=\"none\"/>\n<rect x=\"30\" y=\"160\" width=\"300\" height=\"23\" rx=\"8\" fill=\"#e5c3a8\"/>\n<rect x=\"45\" y=\"95\" width=\"120\" height=\"65\" rx=\"10\" fill=\"#b3dcd3\"/>\n<rect x=\"55\" y=\"108\" width=\"100\" height=\"42\" rx=\"5\" fill=\"#7da9c3\"/>\n<circle cx=\"80\" cy=\"129\" r=\"15\" fill=\"#e5e5e2\"/><circle cx=\"130\" cy=\"129\" r=\"15\" fill=\"#e5e5e2\"/>\n<circle cx=\"80\" cy=\"129\" r=\"9\" fill=\"#777b7c\"/><circle cx=\"130\" cy=\"129\" r=\"9\" fill=\"#777b7c\"/>\n<rect x=\"70\" y=\"80\" width=\"60\" height=\"14\" rx=\"5\" fill=\"#e1e5dd\"/><ellipse cx=\"100\" cy=\"80\" rx=\"30\" ry=\"9\" fill=\"#54463a\"/><circle cx=\"100\" cy=\"80\" r=\"4\" fill=\"#c9beb3\"/>\n<path d=\"M72 65Q100 40 128 65M60 53Q100 16 140 53\" stroke=\"#c75f71\" stroke-width=\"3\"/>\n<path d=\"M177 112q21 17 0 34M193 102q36 27 0 54M209 92q50 37 0 74\" stroke=\"#986269\" stroke-width=\"2.6\" stroke-dasharray=\"5 5\"/>\n<path d=\"M248 86l29-13 36 15-30 14z\" fill=\"#f6f0d4\"/><path d=\"M248 86v68l35 15v-67z\" fill=\"#e9caa2\"/><path d=\"M283 102l30-14v68l-30 13z\" fill=\"#c3ad98\"/>\n<path d=\"M235 53v12m-6-6h12\" stroke=\"#a46e75\" stroke-width=\"2\"/>","<ellipse cx=\"180\" cy=\"185\" rx=\"139\" ry=\"15\" fill=\"#9cbf9b\" opacity=\".5\" stroke=\"none\"/>\n<rect x=\"38\" y=\"159\" width=\"281\" height=\"24\" rx=\"8\" fill=\"#e1c4a7\"/>\n<rect x=\"169\" y=\"37\" width=\"135\" height=\"121\" rx=\"17\" fill=\"#f3eee5\"/>\n<circle cx=\"237\" cy=\"98\" r=\"49\" fill=\"#dbe9df\"/>\n<path d=\"M237 96Q207 84 219 59Q250 58 250 83Z\" fill=\"#a2ae9d\" transform=\"rotate(0 237 98)\"/><path d=\"M237 96Q207 84 219 59Q250 58 250 83Z\" fill=\"#a2ae9d\" transform=\"rotate(72 237 98)\"/><path d=\"M237 96Q207 84 219 59Q250 58 250 83Z\" fill=\"#a2ae9d\" transform=\"rotate(144 237 98)\"/><path d=\"M237 96Q207 84 219 59Q250 58 250 83Z\" fill=\"#a2ae9d\" transform=\"rotate(216 237 98)\"/><path d=\"M237 96Q207 84 219 59Q250 58 250 83Z\" fill=\"#a2ae9d\" transform=\"rotate(288 237 98)\"/>\n<circle cx=\"237\" cy=\"98\" r=\"13\" fill=\"#6d8574\"/><circle cx=\"237\" cy=\"98\" r=\"5\" fill=\"#e8e9df\"/>\n<path d=\"M178 70q-14-8-27 0M178 92q-20-8-39 0M178 115q-14 8-27 0\" stroke=\"#789e91\" stroke-width=\"2.5\"/>\n<rect x=\"54\" y=\"106\" width=\"86\" height=\"53\" rx=\"7\" fill=\"#a8c5d9\"/><rect x=\"62\" y=\"113\" width=\"27\" height=\"13\" rx=\"2\" fill=\"#54463a\"/><rect x=\"104\" y=\"131\" width=\"25\" height=\"12\" rx=\"2\" fill=\"#54463a\"/><rect x=\"47\" y=\"126\" width=\"13\" height=\"18\" rx=\"2\" fill=\"#dedfdb\"/>\n<rect x=\"70\" y=\"48\" width=\"45\" height=\"51\" rx=\"5\" fill=\"#93b7d0\"/><rect x=\"77\" y=\"56\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"88\" y=\"56\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"99\" y=\"56\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"77\" y=\"65\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"88\" y=\"65\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"99\" y=\"65\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"77\" y=\"74\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"88\" y=\"74\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"99\" y=\"74\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"77\" y=\"83\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"88\" y=\"83\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/><rect x=\"99\" y=\"83\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#637b91\" stroke=\"none\"/>\n<path d=\"M81 99v8m11-8v8m11-8v8M139 149Q162 172 187 158\" stroke=\"#c75f71\" stroke-width=\"3\"/>\n<rect x=\"37\" y=\"15\" width=\"111\" height=\"25\" rx=\"12\" fill=\"#faf9f1\"/><text x=\"92\" y=\"32\" fill=\"#54463a\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">28°C 이상</text>","<ellipse cx=\"180\" cy=\"185\" rx=\"140\" ry=\"15\" fill=\"#80b6ab\" opacity=\".45\" stroke=\"none\"/>\n<rect x=\"34\" y=\"164\" width=\"285\" height=\"20\" rx=\"7\" fill=\"#dfc5a9\"/>\n<rect x=\"71\" y=\"36\" width=\"184\" height=\"129\" rx=\"9\" fill=\"#eaf3ea\"/>\n<rect x=\"89\" y=\"54\" width=\"148\" height=\"111\" rx=\"3\" fill=\"#89b5b0\"/>\n<rect x=\"97\" y=\"61\" width=\"58\" height=\"104\" rx=\"3\" fill=\"#f7f0d4\"/>\n<path d=\"M155 61l40 14v90l-40-7z\" fill=\"#d6e5d9\"/><path d=\"M165 116l8 2\" stroke-width=\"3\"/>\n<rect x=\"135\" y=\"29\" width=\"67\" height=\"29\" rx=\"6\" fill=\"#a8c5d9\"/>\n<circle cx=\"152\" cy=\"43\" r=\"9\" fill=\"#e5e5e2\"/><circle cx=\"184\" cy=\"43\" r=\"9\" fill=\"#e5e5e2\"/><circle cx=\"152\" cy=\"43\" r=\"4.5\" fill=\"#73797a\"/><circle cx=\"184\" cy=\"43\" r=\"4.5\" fill=\"#73797a\"/>\n<path d=\"M144 21q24-17 49 0M134 13q34-24 69 0\" stroke=\"#62968c\" stroke-dasharray=\"4 4\"/>\n<rect x=\"214\" y=\"126\" width=\"42\" height=\"36\" rx=\"5\" fill=\"#8caec8\"/><circle cx=\"226\" cy=\"127\" r=\"8\" fill=\"#fff9ea\"/><path d=\"M226 127L198 112\" stroke=\"#fff9ea\" stroke-width=\"6\"/>\n<path d=\"M255 150q22 20 32 0\" stroke=\"#c75f71\" stroke-width=\"3\"/>\n<rect x=\"271\" y=\"133\" width=\"35\" height=\"30\" rx=\"4\" fill=\"#a8c5d9\"/><rect x=\"280\" y=\"143\" width=\"15\" height=\"10\" rx=\"2\" fill=\"#54463a\"/>\n<path d=\"M39 113h22m-9-8 9 8-9 8\" stroke=\"#62968c\" stroke-width=\"3\"/>"];
function templateIllustration(i){return '<figure class="template-art"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" role="img" aria-label="'+esc(templates[i].name)+' 완성 모형 예시"><g stroke="#54463a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none">'+projectArt[i]+'</g></svg><figcaption>완성 모형 예시</figcaption></figure>';}
function heroSlider(){
  const t = templates[slideIndex];
  return `
    <section class="hero-slider" id="homeSlider" aria-label="추천 프로젝트">
      <div class="slider-panel illustrated-slide" id="sliderPanel" style="background:${t.color}">
        <div class="row spread slide-top">
          <span class="slide-badge">${icons.chip} 템플릿 ${slideIndex+1} / ${templates.length}</span>
          <div class="slide-controls">
            <button class="ghost" aria-label="이전 템플릿" onclick="changeSlide(-1)">‹</button>
            <button class="ghost" aria-label="다음 템플릿" onclick="changeSlide(1)">›</button>
          </div>
        </div>
        <div class="slide-copy">
          <div class="slide-title" style="color:${t.tone}">${t.name}</div>
          <p class="slide-desc">${t.desc}</p>
          <div class="slide-meta">${t.tags.map(tag=>`<span class="meta-pill">${tag}</span>`).join('')}</div>
          <div class="slide-actions">
            <button class="slide-start" style="color:${t.tone}" onclick="chooseTemplate(${slideIndex})">이 템플릿으로 시작 ${icons.arrow}</button>
            <div class="slide-dots">${templates.map((_,i)=>`<button aria-label="슬라이드 ${i+1}" class="${i===slideIndex?'active':''}" onclick="setSlide(${i})"></button>`).join('')}</div>
          </div>
        </div>
        ${templateIllustration(slideIndex)}
      </div>
    </section>`;
}
 
function homeStats(){
  const stats = [
    ['저장된 프로젝트', state.projects.length + '개'],
    ['보유 부품', Object.values(state.owned).filter(x=>x>0).length + '종'],
    ['즐겨찾기', state.favorites.length + '개']
  ];
  return `<div class="grid section-space">${stats.map(([n,v],i)=>`<div class="card stat-card"><small>${n}</small><div class="stat">${v}</div></div>`).join('')}</div>`;
}

function quickCards(){
  const items = [
    ['design','프로젝트 설계실','기능 조합으로 부품 추천', '#e9b0b4', icons.tool],
    ['catalog','전자부품 백과사전','25종 부품 탐색', '#b9d7b4', icons.book],
    ['inventory','나의 부품함','보유 수량 관리', '#a9d5cf', icons.box],
    ['share','교내 부품 공유소','부족한 부품 매칭', '#ebe4bc', icons.chip]
  ];
  return `<h2 class="section-space">빠른 메뉴</h2><div class="grid">${items.map(([id,n,d,c,ico])=>`
    <button class="quick-card" style="background:${c}" onclick="go('${id}')">
      <span class="card-ico">${ico}</span>
      <h3>${n}</h3>
      <p>${d}</p>
      <div class="card-arrow">바로 가기 ${icons.arrow}</div>
      <span class="card-deco"></span>
    </button>`).join('')}</div>`;
}

let scienceDraft=null;
let templateFilter='all',templateSearch='';
const scientific = id=>scienceTemplates.find(t=>t.id===id);
const scienceLabel=t=>'과학탐구실험 '+t.course;
const sciIcon=art=>'<svg viewBox="0 0 180 120" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g stroke="#54463a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">'+art+'</g></svg>';
const sciCard=(t)=>`<button class="template-card science-card" style="background:${t.color};color:${t.tone}" onclick="chooseScience('${t.id}')">
  <span class="science-tag">${scienceLabel(t)} · ${t.page}쪽</span>
  <span class="science-art">${sciIcon(t.art)}</span>
  <h3>${t.name}</h3><p>${t.desc}</p><span class="card-arrow">탐구 설계 시작 ${icons.arrow}</span>
</button>`;
function setTemplateFilter(v){templateFilter=v;refreshTemplateResults();}
function refreshTemplateResults(){
  document.querySelectorAll('[data-filter]').forEach(el=>{const active=el.dataset.filter===templateFilter;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});
  const el=document.getElementById('templateResults');if(el)el.innerHTML=templateResults();
}
function templateResults(){
  const q=templateSearch.trim().toLowerCase();
  const engineering=templates.map((t,i)=>({t,i})).filter(({t})=>(templateFilter==='all'||templateFilter==='engineering')&&(!q||(t.name+' '+t.desc+' 공학 '+t.tags.join(' ')).toLowerCase().includes(q)));
  const science=scienceTemplates.filter(t=>(templateFilter==='all'||templateFilter==='science'+t.course)&&(!q||(t.name+' '+t.desc+' '+t.concept+' '+scienceLabel(t)).toLowerCase().includes(q)));
  const engHtml=engineering.map(({t,i})=>`<button class="template-card engineering-card" style="background:${t.color};color:${t.tone}" onclick="chooseTemplate(${i})">
      <span class="science-tag">공학 프로젝트</span><span class="science-art">${templateIllustration(i)}</span>
      <h3>${t.name}</h3><p>${t.desc}</p><span class="card-arrow">설계 시작 ${icons.arrow}</span>
    </button>`).join('');
  return engHtml||science.length?`<div class="grid template-list">${engHtml}${science.map(sciCard).join('')}</div>`:'<section class="card"><p>일치하는 템플릿이 없습니다.</p><button class="secondary" onclick="templateFilter=\'all\';templateSearch=\'\';render()">전체 보기</button></section>';
}
function unifiedTemplateGrid(){
  return `<section class="template-toolbar">
  <div class="row spread"><div><h2>프로젝트 템플릿</h2><p class="muted">공학 프로젝트와 교과 연계 탐구를 한곳에서 시작하세요.</p></div><input id="templateSearch" type="search" aria-label="템플릿 검색" placeholder="템플릿 검색" value="${esc(templateSearch)}" oninput="templateSearch=this.value;refreshTemplateResults()"></div>
  <div class="row filter-row" aria-label="템플릿 분류">${[['all','전체 13개'],['engineering','공학 4개'],['science1','과탐실 1 · 3개'],['science2','과탐실 2 · 6개']].map(([id,label])=>`<button data-filter="${id}" aria-pressed="${templateFilter===id}" class="filter-chip ${templateFilter===id?'active':''}" onclick="setTemplateFilter('${id}')">${label}</button>`).join('')}</div></section>
  <div id="templateResults">${templateResults()}</div>
  <p class="muted science-source">교과 연계: 비상교육 2022 개정 과학탐구실험 1·2. <a href="${scienceSource}" target="_blank" rel="noopener">공식 교과서 목차</a>를 기준으로 BuildMate가 실험 설계 예시를 별도로 구성했습니다.</p>`;
}
function browseScience(){
  mode='template';templateFilter='all';templateSearch='';go('design');
}
function newScience(t){
  return {kind:'science',templateId:t.id,name:t.name,req:{...t.req},checks:[],toolChecks:t.tools.map(()=>false),
    question:t.question,hypothesis:t.hypothesis,independent:t.independent,dependent:t.dependent,controlled:t.controlled,
    xLabel:t.x,yLabel:t.y,rows:t.conditions.map(label=>({label,values:Array(t.trials).fill('')})),
    sourceNote:'',procedureNote:'',result:'',limits:'',followUp:'',created:new Date().toISOString().slice(0,10)};
}
function chooseScience(id){
  const t=scientific(id); if(!t)return;
  if(scienceDraft&&scienceDraft.templateId!==id&&!confirm('저장되지 않은 탐구 초안을 새 템플릿으로 바꿀까요?'))return;
  if(!scienceDraft||scienceDraft.templateId!==id)scienceDraft=newScience(t);
  mode='science';go('design');
}
function activeScience(){return page==='design'&&mode==='science'?scienceDraft:current();}
function sciSave(){if(page==='projects')save();}
function saveScienceProject(){
  if(!scienceDraft)return;
  if(!scienceDraft.name.trim()){alert('프로젝트 이름을 입력하세요.');return;}
  let id=Date.now();while(state.projects.some(p=>p.id===id))id++;
  const p={...scienceDraft,id,name:scienceDraft.name.trim()};
  state.projects.push(p);state.current=id;scienceDraft=null;mode='template';save();go('projects');
}
function editSciField(key,value){
  const p=activeScience();
  if(!p||p.kind!=='science')return;
  const allowed=['name','question','hypothesis','independent','dependent','controlled','xLabel','yLabel','sourceNote','procedureNote','result','limits','followUp'];
  if(!allowed.includes(key))return;
  p[key]=String(value).slice(0,8000);sciSave();
  if(key==='xLabel'||key==='yLabel')refreshSciResults();
  if(key==='name'){
    const el=document.getElementById('sciNameEcho');if(el)el.textContent=p.name||'제목 없는 탐구';
    const projectTitle=document.getElementById('project-name-'+p.id);if(projectTitle)projectTitle.textContent=p.name||'제목 없는 탐구';
  }
}
function sciText(p,key,label,placeholder='',area=false){
  return `<label class="sci-field"><span>${esc(label)}</span>${area?`<textarea rows="3" maxlength="8000" placeholder="${esc(placeholder)}" oninput="editSciField('${key}',this.value)">${esc(p[key])}</textarea>`:`<input maxlength="400" value="${esc(p[key])}" placeholder="${esc(placeholder)}" oninput="editSciField('${key}',this.value)">`}</label>`;
}
function sciTool(index,checked){
  const p=activeScience();if(!p||p.kind!=='science')return;
  p.toolChecks[index]=checked;sciSave();
  const count=document.getElementById('scienceToolCount');if(count)count.textContent=p.toolChecks.filter(Boolean).length+' / '+p.toolChecks.length+' 준비';const card=document.getElementById('project-name-'+p.id)?.nextElementSibling;if(card)card.textContent=scienceLabel(scientific(p.templateId))+' · 준비물 '+p.toolChecks.filter(Boolean).length+'/'+p.toolChecks.length+' 완료';
}
function useFollowUp(i){
  const p=activeScience();const t=scientific(p.templateId); if(!p||!t||!t.deeper[i])return;
  p.followUp=t.deeper[i];sciSave();
  const el=document.getElementById('scienceFollowInput');if(el)el.value=p.followUp;
}
function validReadings(row){
  return row.values.filter(v=>String(v).trim()!==''&&Number.isFinite(Number(v))).map(Number);
}
function rowAvg(row){ const nums=validReadings(row);return nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:null; }
function fmtValue(n){return n===null?'—':Number(n.toFixed(3)).toLocaleString('ko-KR',{maximumFractionDigits:3});}
function updateSciCell(i,j,value){
  const p=activeScience(); if(!p||!p.rows[i])return;
  if(j===-1)p.rows[i].label=String(value).slice(0,120);else p.rows[i].values[j]=String(value).slice(0,30);
  sciSave();refreshSciResults();
}
function addSciRow(){
  const p=activeScience();if(!p)return;const t=scientific(p.templateId);
  if(p.rows.length>=30){alert('최대 30개 조건까지 기록할 수 있습니다.');return;}
  p.rows.push({label:'',values:Array(t.trials).fill('')});sciSave();refreshSciTable();
  const last=document.querySelector('#scienceRows tr:last-child input');last?.focus();
}
function deleteSciRow(i){
  const p=activeScience();if(!p||p.rows.length<=1){alert('최소 한 조건은 남겨 주세요.');return;}
  if((p.rows[i].label||validReadings(p.rows[i]).length)&&!confirm('이 조건과 측정값을 삭제할까요?'))return;
  p.rows.splice(i,1);sciSave();refreshSciTable();
}
function scienceRowMarkup(p){
  return p.rows.map((row,i)=>`<tr><td><input class="condition-input" aria-label="${i+1}번째 조건" placeholder="조건 ${i+1}" value="${esc(row.label)}" oninput="updateSciCell(${i},-1,this.value)"></td>${row.values.map((v,j)=>`<td><input type="number" step="any" inputmode="decimal" aria-label="${i+1}번째 조건 ${j+1}회 측정값" placeholder="—" value="${esc(v)}" oninput="updateSciCell(${i},${j},this.value)"></td>`).join('')}<td id="sciAvg${i}" class="sci-avg">${fmtValue(rowAvg(row))}</td><td><button class="ghost sci-delete" aria-label="${i+1}번째 조건 삭제" onclick="deleteSciRow(${i})">삭제</button></td></tr>`).join('');
}
function refreshSciTable(){const p=activeScience();const el=document.getElementById('scienceRows');if(el){el.innerHTML=scienceRowMarkup(p);refreshSciResults();}}
function scienceChart(p){
  const t=scientific(p.templateId);
  let data=p.rows.map((row,i)=>({label:row.label.trim()||'미지정 조건 '+(i+1),value:rowAvg(row),count:validReadings(row).length})).filter(d=>d.value!==null);
  if(!data.length)return '<div class="sci-chart-empty"><span class="card-ico">'+icons.design+'</span><b>측정값을 입력하면 그래프가 표시됩니다.</b><small>빈 칸은 평균 계산에서 제외됩니다.</small></div>';
  const numericYears=t.id==='climate'&&data.length>1&&data.every(d=>/^\d{4}$/.test(d.label))&&new Set(data.map(d=>d.label)).size===data.length;
  if(numericYears)data.sort((a,b)=>Number(a.label)-Number(b.label));
  const vals=data.map(d=>d.value);
  const w=Math.max(500,data.length*84+105),h=285,left=74,right=w-24,top=37,bottom=205;
  const min=Math.min(0,...vals),max=Math.max(0,...vals);
  let lo=min,hi=max;if(lo===hi){hi=1;lo=0;}
  const span=hi-lo,pad=span*.12; if(hi>0)hi+=pad;if(lo<0)lo-=pad;
  const yy=v=>bottom-(v-lo)/(hi-lo)*(bottom-top);
  const axis=yy(0);
  const slot=(right-left)/data.length;
  const xx=(d,i)=>numericYears?left+16+(Number(d.label)-Number(data[0].label))/(Number(data[data.length-1].label)-Number(data[0].label))*(right-left-32):left+(i+.5)*slot;
  let grid='';for(let i=0;i<=4;i++){const v=lo+(hi-lo)*i/4,y=yy(v);grid+=`<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#e7dfd9"/><text x="${left-8}" y="${y+4}" text-anchor="end" font-size="10">${esc(fmtValue(v))}</text>`;}
  const marks=data.map((d,i)=>{
    const x=xx(d,i),y=yy(d.value),label=d.label.length>11?d.label.slice(0,10)+'…':d.label;
    const mark=numericYears?`<circle cx="${x}" cy="${y}" r="4.5" fill="#7aa9a0" stroke="#456f68"/>`:`<rect x="${x-Math.min(slot*.28,24)}" y="${Math.min(y,axis)}" width="${Math.min(slot*.56,48)}" height="${Math.max(1,Math.abs(y-axis))}" rx="4" fill="#9bc9bc" stroke="#69958a"/>`;
    return `<g><title>${esc(d.label)}: ${esc(fmtValue(d.value))} (${d.count}개 값)</title>${mark}<text x="${x}" y="${d.value>=0?Math.max(top-6,y-9):Math.min(bottom+11,y+12)}" font-size="11" text-anchor="middle" font-weight="bold">${esc(fmtValue(d.value))}</text><text x="${x}" y="${bottom+16}" font-size="11" text-anchor="end" transform="rotate(-27 ${x} ${bottom+16})">${esc(label)}</text></g>`;
  }).join('');
  const line=numericYears?`<polyline points="${data.map((d,i)=>xx(d,i)+','+yy(d.value)).join(' ')}" stroke="#70a89c" stroke-width="2.5" fill="none"/>`:'';
  return `<div class="sci-chart-scroll"><svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${esc(p.yLabel)} 조건별 평균 그래프"><g fill="#655b50" font-family="system-ui,sans-serif"><text x="${left}" y="17" font-size="12" font-weight="bold">${esc((p.yLabel||'측정값').slice(0,50))}</text>${grid}<line x1="${left}" x2="${left}" y1="${top}" y2="${bottom}" stroke="#897f73"/><line x1="${left}" x2="${right}" y1="${axis}" y2="${axis}" stroke="#897f73"/>${line}${marks}<text x="${(left+right)/2}" y="${h-8}" font-size="12" text-anchor="middle">${esc((p.xLabel||'조건').slice(0,50))}</text></g></svg></div><small>측정값이 있는 조건의 ${t.trials===1?'기록값':'평균값'}만 표시합니다. 긴 조건명은 그래프에서 줄여 표시하며 표에서 원문을 확인할 수 있습니다.</small>`;
}
function scienceSummary(p){
  const counts=p.rows.map(validReadings).map(v=>v.length);
  const entered=counts.reduce((a,b)=>a+b,0),total=p.rows.reduce((a,b)=>a+b.values.length,0);
  const complete=counts.filter((n,i)=>n===p.rows[i].values.length).length;
  return `<span class="tag">측정값 ${entered}/${total}개 입력</span><span class="tag">조건 ${complete}/${p.rows.length}개 측정 완료</span>`;
}
function refreshSciResults(){
  const p=activeScience(); if(!p||p.kind!=='science')return;
  p.rows.forEach((row,i)=>{const el=document.getElementById('sciAvg'+i);if(el)el.textContent=fmtValue(rowAvg(row));});
  const ch=document.getElementById('scienceChart');if(ch)ch.innerHTML=scienceChart(p);
  const sum=document.getElementById('scienceSummary');if(sum)sum.innerHTML=scienceSummary(p);
}
function scienceWorkspace(p,draft=false){
  const t=scientific(p.templateId);
  if(!t)return '<div class="notice">탐구 템플릿을 찾을 수 없습니다.</div>';
  const req=Object.keys(p.req).length;
  return `<section class="science-workspace">
  <div class="sci-hero" style="background:${t.color};color:${t.tone}">
    <div><div class="row"><span class="science-tag">${scienceLabel(t)} · ${t.page}쪽</span><span class="tag">${draft?'저장 전 초안':'저장된 탐구'}</span></div>
    <h2 id="sciNameEcho">${esc(p.name||'제목 없는 탐구')}</h2><p>${t.desc}</p><p class="sci-concept">${esc(t.concept)}</p>
    <div class="row">${draft?'<button class="slide-start" onclick="saveScienceProject()">탐구 프로젝트 저장 '+icons.arrow+'</button><button class="ghost" onclick="mode=\'template\';render()">목록으로</button>':'<span class="science-autosave">변경사항 자동 저장</span>'}</div></div>
    <div class="sci-hero-art">${sciIcon(t.art)}</div>
  </div>
  <div class="card sci-section">
    <div class="sci-heading"><span class="sci-step">1</span><div><h2>탐구 설계</h2><small>예시 내용을 자신의 탐구에 맞게 수정하세요.</small></div></div>
    ${sciText(p,'name','프로젝트 이름','프로젝트 이름')}
    ${sciText(p,'question','탐구 문제','무엇을 알아보고 싶나요?',true)}
    ${sciText(p,'hypothesis','가설','예상 결과와 근거를 적으세요.',true)}
    <div class="sci-form-grid">${sciText(p,'independent','조작 변인')}${sciText(p,'dependent','종속 변인')}</div>
    ${sciText(p,'controlled','통제 변인')}
  </div>
  <div class="card sci-section">
    <div class="sci-heading row spread"><div class="row"><span class="sci-step">2</span><div><h2>준비물 및 대체 도구</h2><small>준비 여부를 체크하고 장비를 구할 방법을 찾아보세요.</small></div></div><span class="tag" id="scienceToolCount">${p.toolChecks.filter(Boolean).length} / ${t.tools.length} 준비</span></div>
    <div class="science-tools">${t.tools.map(([name,alt],i)=>`<label class="science-tool"><input type="checkbox" ${p.toolChecks[i]?'checked':''} onchange="sciTool(${i},this.checked)"><span><b>${esc(name)}</b><small>추천·대체: ${esc(alt)}</small></span></label>`).join('')}</div>
    ${req?`<p class="muted" style="margin-top:14px">아래 전자부품은 기본 모형용 추천 조합입니다. 장비 모델과 사양은 직접 확인하세요.</p><div class="row">${Object.entries(p.req).map(([id,n])=>`<button class="secondary" onclick="showPart('${id}')">${esc(by(id).name)} × ${n}</button>`).join('')}</div><button class="ghost" style="margin-top:12px" onclick="go('guide')">기존 전자부품 제작 가이드 보기</button>`:'<p class="muted" style="margin-top:14px">이 활동은 기본 전자부품 재고와 별도로 일반 실험 기구를 준비합니다.</p>'}
  </div>
  ${req?analysis(p.req):''}
  <div class="card sci-section">
    <div class="sci-heading"><span class="sci-step">3</span><div><h2>실험 계획</h2><small>교과 연계 실험을 위한 BuildMate 자체 설계 예시</small></div></div>
    <ol class="science-steps">${t.steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>
    <div class="notice"><b>안전 및 해석 주의</b><p>${esc(t.safety)}</p></div>
    ${sciText(p,'procedureNote','나의 실험 방법 및 변경 사항','실제 적용할 절차, 조정한 방법, 측정 조건을 기록하세요.',true)}
  </div>
  <div class="card sci-section">
    <div class="sci-heading"><span class="sci-step">4</span><div><h2>실험 데이터 기록</h2><small>직접 측정하거나 출처가 있는 데이터를 입력하세요.</small></div></div>
    <div class="sci-form-grid">${sciText(p,'xLabel','가로축 / 조건명')}${sciText(p,'yLabel','세로축 / 측정값 및 단위')}</div>
    <div id="scienceSummary" class="row sci-summary">${scienceSummary(p)}</div>
    <div class="tablewrap sci-table-wrap"><table class="sci-table"><thead><tr><th>조건</th>${Array.from({length:t.trials},(_,i)=>'<th>'+(t.trials===1?'관측값':(i+1)+'회')+'</th>').join('')}<th>${t.trials===1?'기록값':'평균'}</th><th>관리</th></tr></thead><tbody id="scienceRows">${scienceRowMarkup(p)}</tbody></table></div>
    <button class="secondary" onclick="addSciRow()">+ 조건 추가</button>
    <p class="muted" style="margin:8px 0 14px">빈 값은 제외하며 0은 유효한 측정값입니다. 평균은 입력한 값 기준입니다.</p>
    <h3>조건별 측정 결과</h3><div id="scienceChart">${scienceChart(p)}</div>
    ${sciText(p,'sourceNote','측정 날짜 · 자료 출처 · 관찰 메모','직접 측정한 날짜, 사용 센서, 관측소, 자료 URL 등',true)}
  </div>
  <div class="card sci-section">
    <div class="sci-heading"><span class="sci-step">5</span><div><h2>결과 분석과 심화 탐구</h2><small>실제 측정값을 바탕으로 직접 해석을 작성하세요.</small></div></div>
    ${sciText(p,'result','결과 및 가설 검토','조건별 평균이 어떻게 달랐나요? 가설과 일치했나요?',true)}
    ${sciText(p,'limits','오차·한계 및 개선 방안','측정 오차 또는 통제하지 못한 조건은 무엇인가요?',true)}
    <h3>심화 탐구 질문 추천</h3><div class="deeper-list">${t.deeper.map((q,i)=>`<button class="secondary" onclick="useFollowUp(${i})"><span>${esc(q)}</span><span>${icons.arrow}</span></button>`).join('')}</div>
    <label class="sci-field"><span>나의 추가 탐구 질문</span><textarea id="scienceFollowInput" rows="3" maxlength="8000" oninput="editSciField('followUp',this.value)" placeholder="새로운 질문을 적거나 위 추천 질문을 선택하세요.">${esc(p.followUp)}</textarea></label>
  </div>
  <div class="card sci-section">
    <div class="sci-heading"><span class="sci-step">6</span><div><h2>탐구 보고서</h2><small>입력한 설계와 측정값을 보고서 초안으로 정리합니다. 결과는 자동으로 지어내지 않습니다.</small></div></div>
    <div class="row"><button onclick="previewScienceReport()">보고서 미리보기</button><button class="secondary" onclick="downloadScienceReport()">보고서 다운로드 (HTML)</button>${draft?'<button class="ghost" onclick="saveScienceProject()">프로젝트 저장</button>':''}</div>
    <p class="muted" style="margin:10px 0 0">교과 연계 출처: 비상교육 2022 개정 ${scienceLabel(t)}, ${t.page}쪽 활동. <a href="${scienceSource}" target="_blank" rel="noopener">공식 교과서 목차</a> · 실험 계획 예시는 교과서 본문과 별개의 자체 구성입니다.</p>
  </div></section>`;
}
function scienceReportBody(p){
  const t=scientific(p.templateId), val=v=>esc(String(v||'미작성')).replace(/\n/g,'<br>');
  const section=(heading,value)=>`<h3>${heading}</h3><p>${val(value)}</p>`;
  const head=`<h1>${val(p.name)}</h1><p class="muted">${scienceLabel(t)} · 교과서 ${t.page}쪽 연계 탐구</p>`;
  const tools=t.tools.map(([n,a],i)=>'<li>'+esc(n)+' ('+(p.toolChecks[i]?'준비 완료':'준비 확인 필요')+') · '+esc(a)+'</li>').join('');
  const rows=p.rows.map((r,i)=>`<tr><td>${esc(r.label||'미지정 조건 '+(i+1))}</td>${r.values.map(v=>`<td>${esc(v===''?'—':v)}</td>`).join('')}<td>${fmtValue(rowAvg(r))}</td></tr>`).join('');
  return head+`<h2>1. 탐구 설계</h2>${section('관련 개념',t.concept)}${section('탐구 문제',p.question)}${section('가설',p.hypothesis)}${section('조작 변인',p.independent)}${section('종속 변인',p.dependent)}${section('통제 변인',p.controlled)}
  <h2>2. 준비물</h2><ul>${tools}</ul>${Object.entries(p.req).length?'<p>전자부품 추천: '+Object.entries(p.req).map(([id,n])=>esc(by(id).name)+' × '+n).join(', ')+'</p>':''}
  <h2>3. 실험 계획</h2><p>템플릿의 제안 절차:</p><ol>${t.steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>${section('실제 실험 방법 및 변경 사항',p.procedureNote)}${section('안전 및 주의',t.safety)}
  <h2>4. 측정 결과</h2><p>${esc(p.xLabel)} / ${esc(p.yLabel)}</p>
  <div class="tablewrap"><table><thead><tr><th>조건</th>${Array.from({length:t.trials},(_,i)=>'<th>'+(t.trials===1?'관측값':(i+1)+'회')+'</th>').join('')}<th>${t.trials===1?'기록값':'평균'}</th></tr></thead><tbody>${rows}</tbody></table></div>${scienceChart(p)}
  ${section('자료 출처 및 관찰 메모',p.sourceNote)}
  <h2>5. 해석 및 개선</h2>${section('결과와 가설 검토',p.result)}${section('오차·한계 및 개선',p.limits)}${section('추가 탐구 질문',p.followUp)}
  <hr><small>출처: 비상교육, 2022 개정 ${scienceLabel(t)}, ${t.page}쪽 연계 활동. <a href="${scienceSource}" target="_blank" rel="noopener">공식 교과서 목차</a>. BuildMate 자체 실험 설계 예시이며, 입력된 데이터와 작성 내용만을 기록했습니다. 미작성 내용은 보완이 필요합니다.</small>`;
}
function previewScienceReport(){
  const p=activeScience();if(!p||p.kind!=='science')return;
  const d=document.getElementById('detail');
  d.innerHTML=`<div class="row spread report-actions"><h2>보고서 미리보기</h2><div class="row"><button class="secondary" onclick="downloadScienceReport()">HTML 저장</button><button class="ghost" onclick="document.getElementById('detail').close()">닫기</button></div></div><article class="science-report">${scienceReportBody(p)}</article>`;
  d.showModal();
}
function downloadScienceReport(){
  const p=activeScience();if(!p||p.kind!=='science')return;
  const title=p.name.trim()||'탐구 보고서';
  const content=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} 탐구 보고서</title><style>body{font:15px/1.65 system-ui,sans-serif;color:#54463a;max-width:900px;margin:28px auto;padding:20px;background:#fff}h1{color:#95616d}h2{margin-top:28px;border-bottom:2px solid #d0e4db;padding-bottom:5px}h3{font-size:16px;margin-bottom:4px}p{margin-top:0;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd4ce;padding:8px;text-align:left}th{background:#e7f0e6}.tablewrap,.sci-chart-scroll{overflow:auto}svg{max-width:100%;height:auto}.muted,small{color:#786e63}.sci-chart-empty{background:#f7f2ee;padding:15px}.sci-chart-empty .card-ico{display:none}button{border:0;padding:10px 16px;border-radius:12px;background:#efd0d3;color:#54463a;cursor:pointer}li{margin-bottom:6px}@media print{button{display:none}body{padding:0;margin:0}h2,h3{break-after:avoid}table,svg{break-inside:avoid}}</style></head><body><button onclick="window.print()">인쇄 / PDF 저장</button>${scienceReportBody(p)}</body></html>`;
  const blob=new Blob([content],{type:'text/html;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=title.replace(/[\\/:*?"<>|]/g,'_').slice(0,80)+'_탐구보고서.html';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}

function templateGridLegacy(){
  return `<div class="grid">${templates.map((t,i)=>`
    <button class="template-card" style="background:${t.color};color:${t.tone}" onclick="chooseTemplate(${i})">
      <span class="card-ico">${icons.spark}</span>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <div class="card-arrow">설계 시작 ${icons.arrow}</div>
      <span class="card-deco"></span>
    </button>`).join('')}</div>`;
}

function featureBox(f,i){
  return `<label class="feature-label"><input type="checkbox" ${selected.includes(i)?'checked':''} onchange="toggleFeature(${i})">${f[0]}</label>`;
}

function analysis(req){
  const m = metrics(req);
  return `
  <section class="card">
    <div class="analysis-header">
      <div>
        <h2>제작 준비 분석</h2>
        <small>보유 수량과 교내 재고를 기준으로 부족 수량을 계산합니다.</small>
      </div>
      <span class="tag">준비율 ${m.ready}%</span>
    </div>
    <div class="bar"><i style="width:${m.ready}%"></i></div>
    <div class="grid">
      <div class="card stat-card"><small>필요 부품 수</small><div class="stat">${Object.keys(req).length}종</div></div>
      <div class="card stat-card"><small>모두 새로 구매</small><div class="stat">${money(m.fullCost)}</div></div>
      <div class="card stat-card"><small>추가 구매 비용</small><div class="stat">${money(m.buyCost)}</div></div>
      <div class="card stat-card"><small>예상 절감</small><div class="stat">${money(m.saveCost)}</div></div>
    </div>
    <div class="tablewrap section-space">
      <table>
        <tr><th>부품명</th><th>필요</th><th>보유</th><th>대여 후보</th><th>구매</th></tr>
        ${m.rows.map(r=>`<tr><td>${esc(by(r.id).name)}</td><td>${r.need}</td><td>${r.have}</td><td>${r.borrow}</td><td>${r.buy}</td></tr>`).join('')}
      </table>
    </div>
    <p class="muted">수량 기준 준비율이며 실제 회로의 완성도나 호환성을 보장하지 않습니다. 대여 후보는 예약된 재고가 아닙니다.</p>
  </section>`;
}

const partDrawings = {"uno":"<rect x=\"30\" y=\"16\" width=\"120\" height=\"88\" rx=\"6\" fill=\"#9bbbd6\"/><circle cx=\"37\" cy=\"23\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"143\" cy=\"97\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"20\" y=\"32\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#d9dcdd\"/><rect x=\"22\" y=\"73\" width=\"24\" height=\"20\" rx=\"3\" fill=\"#69625f\"/><rect x=\"52\" y=\"22\" width=\"78\" height=\"10\" rx=\"2\" fill=\"#69625f\"/><circle cx=\"59\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"67\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"75\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"83\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"91\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"99\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"107\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"115\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"123\" cy=\"27\" r=\"1.6\" fill=\"#83776b\"/><rect x=\"55\" y=\"88\" width=\"82\" height=\"9\" rx=\"2\" fill=\"#69625f\"/><circle cx=\"61\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"69\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"77\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"85\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"93\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"101\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"109\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"117\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"125\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"133\" cy=\"92\" r=\"1.6\" fill=\"#83776b\"/><rect x=\"83\" y=\"54\" width=\"42\" height=\"18\" rx=\"2\" fill=\"#69625f\"/><path d=\"M79 58L83 58\" /><path d=\"M125 58L129 58\" /><path d=\"M79 60.5L83 60.5\" /><path d=\"M125 60.5L129 60.5\" /><path d=\"M79 63L83 63\" /><path d=\"M125 63L129 63\" /><path d=\"M79 65.5L83 65.5\" /><path d=\"M125 65.5L129 65.5\" /><path d=\"M79 68L83 68\" /><path d=\"M125 68L129 68\" /><rect x=\"62\" y=\"52\" width=\"12\" height=\"23\" rx=\"3\" fill=\"#d9dcdd\"/><text x=\"104\" y=\"45\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">UNO</text>","nano":"<rect x=\"46\" y=\"33\" width=\"90\" height=\"47\" rx=\"6\" fill=\"#9bbbd6\"/><circle cx=\"53\" cy=\"40\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"129\" cy=\"73\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"48\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"57\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"66\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"75\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"84\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"93\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"102\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"111\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"120\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"129\" y=\"21\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"48\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"57\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"66\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"75\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"84\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"93\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"102\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"111\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"120\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"129\" y=\"80\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"37\" y=\"44\" width=\"22\" height=\"23\" rx=\"3\" fill=\"#d9dcdd\"/><rect x=\"84\" y=\"45\" width=\"20\" height=\"23\" rx=\"2\" fill=\"#69625f\"/><path d=\"M80 49L84 49\" /><path d=\"M104 49L108 49\" /><path d=\"M80 52.75L84 52.75\" /><path d=\"M104 52.75L108 52.75\" /><path d=\"M80 56.5L84 56.5\" /><path d=\"M104 56.5L108 56.5\" /><path d=\"M80 60.25L84 60.25\" /><path d=\"M104 60.25L108 60.25\" /><path d=\"M80 64L84 64\" /><path d=\"M104 64L108 64\" /><circle cx=\"119\" cy=\"52\" r=\"3\" fill=\"#f0b8b8\"/><text x=\"74\" y=\"72\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">NANO</text>","dht":"<rect x=\"56\" y=\"13\" width=\"68\" height=\"84\" rx=\"6\" fill=\"#a2cdbd\"/><circle cx=\"63\" cy=\"20\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"117\" cy=\"90\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"67\" y=\"22\" width=\"46\" height=\"55\" rx=\"5\" fill=\"#9bbbd6\"/><rect x=\"73\" y=\"29\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"83\" y=\"29\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"93\" y=\"29\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"103\" y=\"29\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"73\" y=\"38\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"83\" y=\"38\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"93\" y=\"38\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"103\" y=\"38\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"73\" y=\"47\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"83\" y=\"47\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"93\" y=\"47\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"103\" y=\"47\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"73\" y=\"56\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"83\" y=\"56\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"93\" y=\"56\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"103\" y=\"56\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"73\" y=\"65\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"83\" y=\"65\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"93\" y=\"65\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"103\" y=\"65\" width=\"5\" height=\"5\" rx=\"1\" fill=\"#637d94\"/><rect x=\"78\" y=\"96\" width=\"4\" height=\"14\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"88\" y=\"96\" width=\"4\" height=\"14\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"98\" y=\"96\" width=\"4\" height=\"14\" rx=\"1\" fill=\"#d8c69e\"/>","ldr":"<rect x=\"47\" y=\"24\" width=\"86\" height=\"67\" rx=\"6\" fill=\"#a2cdbd\"/><circle cx=\"54\" cy=\"31\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"126\" cy=\"84\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"77\" cy=\"51\" r=\"19\" fill=\"#f6e6b8\"/><path d=\"M66 39h5v23h5V39h5v23h5V39h4\" fill=\"none\" stroke=\"#b97b64\" stroke-width=\"2.6\"/><rect x=\"104\" y=\"40\" width=\"15\" height=\"16\" rx=\"2\" fill=\"#9bbbd6\"/><rect x=\"92\" y=\"90\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"102\" y=\"90\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"112\" y=\"90\" width=\"4\" height=\"12\" rx=\"1\" fill=\"#d8c69e\"/>","ultra":"<rect x=\"24\" y=\"31\" width=\"132\" height=\"60\" rx=\"6\" fill=\"#9bbbd6\"/><circle cx=\"31\" cy=\"38\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"149\" cy=\"84\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"54\" cy=\"58\" r=\"23\" fill=\"#d9dcdd\"/><circle cx=\"54\" cy=\"58\" r=\"16\" fill=\"#69625f\"/><circle cx=\"54\" cy=\"58\" r=\"11\" fill=\"#ada9a7\"/><circle cx=\"126\" cy=\"58\" r=\"23\" fill=\"#d9dcdd\"/><circle cx=\"126\" cy=\"58\" r=\"16\" fill=\"#69625f\"/><circle cx=\"126\" cy=\"58\" r=\"11\" fill=\"#ada9a7\"/><rect x=\"75\" y=\"90\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"85\" y=\"90\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"95\" y=\"90\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"105\" y=\"90\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><text x=\"90\" y=\"85\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">HC-SR04</text>","ir":"<rect x=\"48\" y=\"22\" width=\"84\" height=\"70\" rx=\"6\" fill=\"#9bbbd6\"/><circle cx=\"55\" cy=\"29\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"125\" cy=\"85\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"57\" y=\"29\" width=\"23\" height=\"29\" rx=\"3\" fill=\"#69625f\"/><rect x=\"94\" y=\"29\" width=\"23\" height=\"29\" rx=\"3\" fill=\"#f6e9d4\"/><rect x=\"100\" y=\"66\" width=\"19\" height=\"15\" rx=\"2\" fill=\"#a2cdbd\"/><rect x=\"65\" y=\"91\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"75\" y=\"91\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"85\" y=\"91\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/>","pir":"<rect x=\"48\" y=\"30\" width=\"84\" height=\"57\" rx=\"6\" fill=\"#a2cdbd\"/><circle cx=\"55\" cy=\"37\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"125\" cy=\"80\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"90\" cy=\"56\" r=\"32\" fill=\"#fff9ea\"/><path d=\"M66 37Q90 49 114 37 M60 53Q90 65 120 53 M64 70Q90 79 116 70 M78 29Q67 56 78 82 M102 29Q113 56 102 82\" fill=\"none\" stroke=\"#c7bfb0\" stroke-width=\"1.2\"/><rect x=\"77\" y=\"88\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"87\" y=\"88\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"97\" y=\"88\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/>","soil":"<rect x=\"57\" y=\"15\" width=\"66\" height=\"33\" rx=\"4\" fill=\"#9bbbd6\"/><path d=\"M66 47H82V95L74 106 66 95Z M98 47H114V95L106 106 98 95Z\" fill=\"#d9b97c\" /><rect x=\"78\" y=\"22\" width=\"24\" height=\"13\" rx=\"2\" fill=\"#69625f\"/><rect x=\"78\" y=\"4\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"88\" y=\"4\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"98\" y=\"4\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/>","button":"<rect x=\"56\" y=\"33\" width=\"68\" height=\"53\" rx=\"5\" fill=\"#69625f\"/><rect x=\"64\" y=\"39\" width=\"52\" height=\"41\" rx=\"4\" fill=\"#d9dcdd\"/><circle cx=\"90\" cy=\"59\" r=\"16\" fill=\"#f0b8b8\"/><path d=\"M59 33L59 20\" /><path d=\"M59 86L59 99\" /><path d=\"M121 33L121 20\" /><path d=\"M121 86L121 99\" />","pot":"<rect x=\"61\" y=\"47\" width=\"58\" height=\"44\" rx=\"5\" fill=\"#9bbbd6\"/><circle cx=\"90\" cy=\"43\" r=\"25\" fill=\"#d9dcdd\"/><rect x=\"84\" y=\"17\" width=\"12\" height=\"38\" rx=\"3\" fill=\"#f6e6b8\"/><path d=\"M84 25L96 25\" /><rect x=\"77\" y=\"91\" width=\"4\" height=\"14\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"88\" y=\"91\" width=\"4\" height=\"14\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"99\" y=\"91\" width=\"4\" height=\"14\" rx=\"1\" fill=\"#d8c69e\"/>","led":"<path d=\"M68 61 V45 A22 22 0 0 1 112 45 V61 Z\" fill=\"#f0b8b8\" /><rect x=\"64\" y=\"59\" width=\"52\" height=\"9\" rx=\"3\" fill=\"#e99aa7\"/><path d=\"M75 42 Q78 30 88 29\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M78 68L78 91\" /><path d=\"M102 68L102 102\" />","rgb":"<path d=\"M68 61 V45 A22 22 0 0 1 112 45 V61 Z\" fill=\"#e1d6f0\" /><rect x=\"64\" y=\"59\" width=\"52\" height=\"9\" rx=\"3\" fill=\"#d1c2e7\"/><path d=\"M75 42 Q78 30 88 29\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M73 68L73 88\" /><path d=\"M84 68L84 100\" /><path d=\"M95 68L95 88\" /><path d=\"M106 68L106 88\" /><circle cx=\"82\" cy=\"48\" r=\"4\" fill=\"#dc8897\"/><circle cx=\"90\" cy=\"48\" r=\"4\" fill=\"#91c9a2\"/><circle cx=\"98\" cy=\"48\" r=\"4\" fill=\"#8eb7d9\"/>","buzz":"<rect x=\"56\" y=\"24\" width=\"68\" height=\"67\" rx=\"6\" fill=\"#a2cdbd\"/><circle cx=\"63\" cy=\"31\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"117\" cy=\"84\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"90\" cy=\"52\" r=\"28\" fill=\"#69625f\"/><circle cx=\"90\" cy=\"52\" r=\"6\" fill=\"#b5aeaa\"/><text x=\"79\" y=\"76\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">+</text><rect x=\"77\" y=\"91\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"87\" y=\"91\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"97\" y=\"91\" width=\"4\" height=\"13\" rx=\"1\" fill=\"#d8c69e\"/>","servo":"<rect x=\"43\" y=\"45\" width=\"83\" height=\"44\" rx=\"6\" fill=\"#9bbbd6\"/><rect x=\"27\" y=\"57\" width=\"16\" height=\"17\" rx=\"3\" fill=\"#9bbbd6\"/><rect x=\"126\" y=\"57\" width=\"16\" height=\"17\" rx=\"3\" fill=\"#9bbbd6\"/><circle cx=\"35\" cy=\"65\" r=\"3\" fill=\"#fffaf4\"/><circle cx=\"134\" cy=\"65\" r=\"3\" fill=\"#fffaf4\"/><circle cx=\"65\" cy=\"44\" r=\"16\" fill=\"#fffaf4\"/><rect x=\"40\" y=\"25\" width=\"52\" height=\"11\" rx=\"5\" fill=\"#fffaf4\"/><circle cx=\"49\" cy=\"30\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"30\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"30\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"30\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"30\" r=\"1.6\" fill=\"#83776b\"/><path d=\"M119 82 Q155 91 155 62\" fill=\"none\" stroke=\"#c75f71\" stroke-width=\"3\"/><path d=\"M119 86 Q163 100 163 62\" fill=\"none\" stroke=\"#d6b16f\" stroke-width=\"3\"/><text x=\"85\" y=\"72\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">SG90</text>","motor":"<rect x=\"56\" y=\"30\" width=\"68\" height=\"48\" rx=\"10\" fill=\"#d9dcdd\"/><rect x=\"49\" y=\"39\" width=\"10\" height=\"30\" rx=\"3\" fill=\"#f6e6b8\"/><rect x=\"124\" y=\"48\" width=\"25\" height=\"11\" rx=\"2\" fill=\"#d9dcdd\"/><rect x=\"77\" y=\"30\" width=\"7\" height=\"48\" rx=\"0\" fill=\"#b7bdbd\"/><path d=\"M49 44L32 37\" /><path d=\"M49 64L32 73\" /><path d=\"M32 37 Q22 28 16 39\" fill=\"none\" stroke=\"#c75f71\"/><path d=\"M32 73 Q22 85 16 76\" fill=\"none\" />","fan":"<rect x=\"40\" y=\"10\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#69625f\"/><circle cx=\"90\" cy=\"60\" r=\"43\" fill=\"#f2eee9\"/><path d=\"M90 58 Q61 47 78 24 Q108 25 102 52 Z\" fill=\"#9ebeb4\" transform=\"rotate(0 90 60)\"/><path d=\"M90 58 Q61 47 78 24 Q108 25 102 52 Z\" fill=\"#9ebeb4\" transform=\"rotate(72 90 60)\"/><path d=\"M90 58 Q61 47 78 24 Q108 25 102 52 Z\" fill=\"#9ebeb4\" transform=\"rotate(144 90 60)\"/><path d=\"M90 58 Q61 47 78 24 Q108 25 102 52 Z\" fill=\"#9ebeb4\" transform=\"rotate(216 90 60)\"/><path d=\"M90 58 Q61 47 78 24 Q108 25 102 52 Z\" fill=\"#9ebeb4\" transform=\"rotate(288 90 60)\"/><circle cx=\"90\" cy=\"60\" r=\"12\" fill=\"#69625f\"/><circle cx=\"47\" cy=\"17\" r=\"3\" fill=\"#fffaf4\"/><circle cx=\"47\" cy=\"103\" r=\"3\" fill=\"#fffaf4\"/><circle cx=\"133\" cy=\"17\" r=\"3\" fill=\"#fffaf4\"/><circle cx=\"133\" cy=\"103\" r=\"3\" fill=\"#fffaf4\"/>","lcd":"<rect x=\"19\" y=\"28\" width=\"142\" height=\"64\" rx=\"6\" fill=\"#a2cdbd\"/><circle cx=\"26\" cy=\"35\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"154\" cy=\"85\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"30\" y=\"36\" width=\"120\" height=\"44\" rx=\"3\" fill=\"#69625f\"/><rect x=\"38\" y=\"42\" width=\"104\" height=\"30\" rx=\"2\" fill=\"#cce0a6\"/><text x=\"90\" y=\"54\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">BuildMate</text><text x=\"90\" y=\"67\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">TEMP  24 C</text><rect x=\"34\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"43\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"52\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"61\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"70\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"79\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"88\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"97\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"106\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"115\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"124\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"133\" y=\"91\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/>","oled":"<rect x=\"49\" y=\"18\" width=\"82\" height=\"84\" rx=\"6\" fill=\"#9bbbd6\"/><circle cx=\"56\" cy=\"25\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"124\" cy=\"95\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"57\" y=\"28\" width=\"66\" height=\"57\" rx=\"3\" fill=\"#69625f\"/><text x=\"90\" y=\"55\" text-anchor=\"middle\" fill=\"#d5f4f7\" stroke=\"none\" font-size=\"14\" font-weight=\"bold\">24.0</text><path d=\"M66 71l8-7 8 4 9-8 10 3 13-10\" fill=\"none\" stroke=\"#b3dcd3\"/><rect x=\"73\" y=\"7\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"83\" y=\"7\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"93\" y=\"7\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"103\" y=\"7\" width=\"4\" height=\"11\" rx=\"1\" fill=\"#d8c69e\"/>","board":"<rect x=\"23\" y=\"22\" width=\"134\" height=\"76\" rx=\"7\" fill=\"#fffaf4\"/><path d=\"M29 33L151 33\" stroke=\"#d58995\"/><path d=\"M29 87L151 87\" stroke=\"#86b7d1\"/><rect x=\"28\" y=\"58\" width=\"124\" height=\"5\" rx=\"1\" fill=\"#e8e0d6\"/><circle cx=\"33\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"39\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"66\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"43\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"70\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"47\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"74\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"51\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"78\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"55\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"33\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"41\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"49\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"57\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"65\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"73\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"81\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"89\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"97\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"105\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"113\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"121\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"129\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"137\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/><circle cx=\"145\" cy=\"82\" r=\"1.6\" fill=\"#83776b\"/>","wire":"<path d=\"M28 84 C18 9 150 9 145 84\" fill=\"none\" stroke=\"#f0b8b8\" stroke-width=\"6\"/><rect x=\"24\" y=\"82\" width=\"8\" height=\"13\" rx=\"1\" fill=\"#69625f\"/><rect x=\"141\" y=\"82\" width=\"8\" height=\"13\" rx=\"1\" fill=\"#69625f\"/><path d=\"M36 79 C24 16 144 16 139 79\" fill=\"none\" stroke=\"#a2cdbd\" stroke-width=\"6\"/><rect x=\"32\" y=\"77\" width=\"8\" height=\"13\" rx=\"1\" fill=\"#69625f\"/><rect x=\"135\" y=\"77\" width=\"8\" height=\"13\" rx=\"1\" fill=\"#69625f\"/><path d=\"M44 74 C30 23 138 23 133 74\" fill=\"none\" stroke=\"#9bbbd6\" stroke-width=\"6\"/><rect x=\"40\" y=\"72\" width=\"8\" height=\"13\" rx=\"1\" fill=\"#69625f\"/><rect x=\"129\" y=\"72\" width=\"8\" height=\"13\" rx=\"1\" fill=\"#69625f\"/>","res":"<path d=\"M12 60L53 60\" /><path d=\"M127 60L168 60\" /><rect x=\"48\" y=\"43\" width=\"84\" height=\"34\" rx=\"14\" fill=\"#f6e6b8\"/><rect x=\"66\" y=\"44\" width=\"7\" height=\"32\" rx=\"0\" fill=\"#c75f71\"/><rect x=\"79\" y=\"44\" width=\"7\" height=\"32\" rx=\"0\" fill=\"#c75f71\"/><rect x=\"94\" y=\"44\" width=\"7\" height=\"32\" rx=\"0\" fill=\"#9b674d\"/><rect x=\"115\" y=\"44\" width=\"7\" height=\"32\" rx=\"0\" fill=\"#d8b550\"/>","driver":"<rect x=\"35\" y=\"23\" width=\"110\" height=\"76\" rx=\"6\" fill=\"#f0b8b8\"/><circle cx=\"42\" cy=\"30\" r=\"2\" fill=\"#fffaf4\"/><circle cx=\"138\" cy=\"92\" r=\"2\" fill=\"#fffaf4\"/><rect x=\"71\" y=\"35\" width=\"40\" height=\"42\" rx=\"3\" fill=\"#69625f\"/><path d=\"M78 36L78 76\" stroke=\"#a9a4a0\"/><path d=\"M86 36L86 76\" stroke=\"#a9a4a0\"/><path d=\"M94 36L94 76\" stroke=\"#a9a4a0\"/><path d=\"M102 36L102 76\" stroke=\"#a9a4a0\"/><rect x=\"42\" y=\"36\" width=\"20\" height=\"30\" rx=\"2\" fill=\"#9bbbd6\"/><rect x=\"118\" y=\"36\" width=\"20\" height=\"30\" rx=\"2\" fill=\"#9bbbd6\"/><circle cx=\"49\" cy=\"43\" r=\"3\" fill=\"#d9dcdd\"/><circle cx=\"49\" cy=\"57\" r=\"3\" fill=\"#d9dcdd\"/><circle cx=\"125\" cy=\"43\" r=\"3\" fill=\"#d9dcdd\"/><circle cx=\"125\" cy=\"57\" r=\"3\" fill=\"#d9dcdd\"/><rect x=\"63\" y=\"98\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"72\" y=\"98\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"81\" y=\"98\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"90\" y=\"98\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"99\" y=\"98\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/><rect x=\"108\" y=\"98\" width=\"4\" height=\"9\" rx=\"1\" fill=\"#d8c69e\"/>","power":"<rect x=\"39\" y=\"25\" width=\"92\" height=\"71\" rx=\"7\" fill=\"#69625f\"/><rect x=\"52\" y=\"32\" width=\"27\" height=\"57\" rx=\"6\" fill=\"#f6e6b8\"/><rect x=\"60\" y=\"27\" width=\"11\" height=\"5\" rx=\"1\" fill=\"#d9dcdd\"/><text x=\"65\" y=\"65\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">+</text><rect x=\"91\" y=\"32\" width=\"27\" height=\"57\" rx=\"6\" fill=\"#f6e6b8\"/><rect x=\"99\" y=\"27\" width=\"11\" height=\"5\" rx=\"1\" fill=\"#d9dcdd\"/><text x=\"104\" y=\"65\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#54463a\" stroke=\"none\">+</text><path d=\"M131 44 Q155 34 158 15\" fill=\"none\" stroke=\"#c75f71\" stroke-width=\"3\"/><path d=\"M131 77Q163 84 167 105\" fill=\"none\" stroke=\"#69625f\" stroke-width=\"3\"/>","usb":"<path d=\"M33 47 C19 108 151 111 147 59\" fill=\"none\" stroke=\"#a2cdbd\" stroke-width=\"7\"/><rect x=\"22\" y=\"28\" width=\"22\" height=\"24\" rx=\"3\" fill=\"#69625f\"/><rect x=\"25\" y=\"10\" width=\"16\" height=\"18\" rx=\"2\" fill=\"#d9dcdd\"/><rect x=\"29\" y=\"14\" width=\"3\" height=\"5\" rx=\"0\" fill=\"#69625f\"/><rect x=\"35\" y=\"14\" width=\"3\" height=\"5\" rx=\"0\" fill=\"#69625f\"/><rect x=\"136\" y=\"39\" width=\"22\" height=\"23\" rx=\"3\" fill=\"#69625f\"/><rect x=\"139\" y=\"26\" width=\"16\" height=\"13\" rx=\"2\" fill=\"#d9dcdd\"/>","diode":"<path d=\"M12 60L54 60\" /><path d=\"M126 60L168 60\" /><rect x=\"51\" y=\"46\" width=\"78\" height=\"28\" rx=\"10\" fill=\"#69625f\"/><rect x=\"112\" y=\"47\" width=\"8\" height=\"26\" rx=\"0\" fill=\"#d9dcdd\"/>"};
function partArt(p){return '<div class="part-art" data-part="'+esc(p.id)+'"><svg viewBox="0 0 180 120" role="img" aria-label="'+esc(p.name)+' 형태 예시" xmlns="http://www.w3.org/2000/svg"><g stroke="#54463a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none">'+partDrawings[p.id]+'</g></svg></div>';}
function catalogCards(){
  const ps = parts.filter(p => (cat==='전체' || p.cat===cat) && (!onlyFav || state.favorites.includes(p.id)) && ((p.name + ' ' + p.desc).toLowerCase().includes(query.toLowerCase())));
  return ps.length ? ps.map(p=>`
    <article class="card project-card part-card">
      <div class="row spread"><span class="tag">${p.cat}</span><button class="secondary" aria-label="즐겨찾기" onclick="favorite('${p.id}')">${state.favorites.includes(p.id)?'★':'☆'}</button></div>
      ${partArt(p)}
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <small>가상 단가 ${money(p.price)}</small><br>
      <button style="margin-top:12px" onclick="showPart('${p.id}')">상세 보기</button>
      <span class="card-deco"></span>
    </article>`).join('') : '<p>검색 결과가 없습니다.</p>';
}

function catalogUpdate(){
  const el = document.getElementById('catalogResults');
  if(el) el.innerHTML = catalogCards();
}

function projectDetail(p){
  if(p.kind==='science')return scienceWorkspace(p);
  const checks = ['부품 준비','배선 및 전원 확인','예시 코드 검토 및 업로드','입력값 측정','동작 검증 및 개선'];
  return `${analysis(p.req)}
  <div class="card"><h2>제작 체크리스트</h2>
    ${checks.map((c,i)=>`<label class="check"><input type="checkbox" ${p.checks.includes(i)?'checked':''} onchange="checkProject(${i})">${c}</label>`).join('')}
    <p class="muted">${p.checks.length}/5 완료</p><button onclick="go('guide')">제작 가이드 보기</button>
  </div>`;
}

const views = {
  home: () => heading('안녕하세요, 메이커!', '작은 아이디어에서 시작하는 나만의 공학 프로젝트.') + heroSlider() + `<button class="science-feature-banner" onclick="browseScience()"><span class="card-ico">${icons.book}</span><span style="flex:1">교과서 연계 과학 탐구<small>과학탐구실험 1·2의 탐구 활동 9개가 추가되었어요.</small></span><span class="card-arrow">템플릿 보기 ${icons.arrow}</span></button>` + homeStats() + quickCards() + `<div class="section-space row"><button class="secondary" onclick="loadSample()">샘플 부품 데이터 불러오기</button><button class="danger" onclick="resetAll()">전체 초기화</button></div><p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`,
  design: () => heading('프로젝트 설계실', '공학·과학 탐구 템플릿을 고르거나 기능을 직접 조합하세요.') + `
    <div class="row"><button onclick="mode='template';render()">템플릿 설계</button><button onclick="mode='free';render()">자유 설계</button></div><br>
    ${mode==='science'&&scienceDraft ? scienceWorkspace(scienceDraft,true) : mode==='template' ? unifiedTemplateGrid() : `
      <div class="card">
        <h2>나만의 프로젝트</h2>
        <input placeholder="프로젝트 이름" value="${esc(projectName)}" oninput="projectName=this.value">
        <h3 style="margin-top:20px">입력 기능</h3>
        <div class="grid">${features.slice(0,6).map((f,i)=>featureBox(f,i)).join('')}</div>
        <h3 style="margin-top:20px">출력 기능</h3>
        <div class="grid">${features.slice(6).map((f,i)=>featureBox(f,i+6)).join('')}</div>
        <div class="notice">추천 목록은 시작용 추정 수량입니다. 전원 사양, 핀 충돌, 실제 배선은 별도로 확인하세요.</div>
        <button onclick="createProject()">프로젝트 저장</button>
      </div>
      ${selected.length ? analysis(recommend(selected)) : '<p>기능을 선택하면 추천 결과가 표시됩니다.</p>'}`}
      <p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`,
  catalog: () => heading('전자부품 백과사전', '부품의 역할과 기초 원리를 알아보세요.') + `
    <div class="row"><input id="search" placeholder="부품 검색" value="${esc(query)}" oninput="query=this.value;catalogUpdate()"><select onchange="cat=this.value;catalogUpdate()">${['전체','제어 보드','입력 장치','출력 장치','보조 부품'].map(c=>`<option ${cat===c?'selected':''}>${c}</option>`).join('')}</select><label><input type="checkbox" ${onlyFav?'checked':''} onchange="onlyFav=this.checked;catalogUpdate()"> 즐겨찾기만</label></div><br>
    <div class="grid" id="catalogResults">${catalogCards()}</div>
    <p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`,
  inventory: () => heading('나의 부품함', '보유 수량을 등록하거나 수정하세요. 0은 미보유 상태입니다.') + `
    <div class="card tablewrap"><table><tr><th>부품명</th><th>분류</th><th>보유 수량</th></tr>${parts.map(p=>`<tr><td>${p.name}</td><td>${p.cat}</td><td><input aria-label="${p.name} 보유 수량" type="number" min="0" max="999" value="${state.owned[p.id]||0}" onchange="editCount('owned','${p.id}',this.value)"></td></tr>`).join('')}</table></div>
    <p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`,
  share: () => heading('교내 부품 공유소', '가상 재고를 직접 수정하여 매칭 결과를 비교하세요.') + `
    <div class="notice">시연 전용입니다. 실제 학교 재고가 아니며 대여 신청 기능은 없습니다.</div>
    <label><input type="checkbox" ${onlyMissing?'checked':''} onchange="onlyMissing=this.checked;render()"> 현재 프로젝트의 부족 부품만 표시</label><br><br>
    <div class="card tablewrap"><table><tr><th>부품</th><th>보관 장소 (가상)</th><th>재고</th></tr>${parts.filter(p=>!onlyMissing || (current() && Math.max((current().req[p.id]||0) - (state.owned[p.id]||0),0)>0)).map(p=>`<tr><td>${p.name}</td><td>${p.cat==='입력 장치'?'과학실':'코딩 동아리'}</td><td><input aria-label="${p.name} 교내 재고" type="number" min="0" max="999" value="${state.stock[p.id]||0}" onchange="editCount('stock','${p.id}',this.value)"></td></tr>`).join('')}</table></div>
    ${current()?(Object.keys(current().req).length?analysis(current().req):'<p>현재 탐구는 일반 실험 기구를 사용합니다. 나의 프로젝트에서 준비물 체크리스트를 확인하세요.</p>'):'<p>프로젝트를 먼저 저장하면 매칭 결과가 표시됩니다.</p>'}
    <p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`,
  guide: () => heading('제작 가이드', '4가지 기본 프로젝트의 연결 개념과 아두이노 예시 코드.') + `
    <div class="notice">교육용 저전압 모형 예시입니다. 전원을 끈 상태에서 배선하고 실제 부품 데이터시트와 선생님의 지도를 확인하세요. 코드는 실제 장비에서 검증되지 않았습니다.</div>
    ${templates.map((t,i)=>`<div class="card"><h2>${t.name}</h2><p>${t.guide}</p><p><b>제작 순서</b>　부품 준비 → 전원 및 신호선 확인 → 코드 업로드 → 입력값 측정 및 기준값 조정 → 동작 확인</p><pre>${esc(t.code)}</pre><button onclick="copyCode(${i})">코드 복사</button></div>`).join('')}
    <p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`,
  projects: () => heading('나의 프로젝트', '저장한 설계와 제작 준비 현황을 관리하세요.') + `${state.projects.length ? `<div class="grid">${state.projects.map(p=>`<div class="card project-card"><span class="card-ico">${icons.tool}</span><h3 id="project-name-${p.id}">${esc(p.name)}</h3><p class="muted">${p.kind==='science'?scienceLabel(scientific(p.templateId))+' · 준비물 '+p.toolChecks.filter(Boolean).length+'/'+p.toolChecks.length+' 완료':'부품 '+Object.keys(p.req).length+'종 · 보유·대여 후보 준비율 '+metrics(p.req).ready+'%'}</p><div class="row"><button onclick="state.current=${p.id};save();render()">열기</button><button class="secondary" onclick="editProject(${p.id})">수정</button><button class="danger" onclick="deleteProject(${p.id})">삭제</button></div><span class="card-deco"></span></div>`).join('')}</div>` : `<div class="card">저장된 프로젝트가 없습니다. <button onclick="go('design')">설계 시작</button></div>`}
    ${current()?projectDetail(current()):''}
    <p class="footer">BuildMate · 교육용 프로토타입 / 가격과 교내 재고는 가상 데이터이며 실제 대여나 구매를 연결하지 않습니다.</p>`
};

const navItems = [
  ['home','홈',icons.home],['design','설계실',icons.design],['catalog','부품 사전',icons.catalog],['inventory','부품함',icons.inventory],['share','공유소',icons.share],['guide','제작 가이드',icons.guide],['projects','프로젝트',icons.projects]
];

function renderNav(){
  document.getElementById('nav').innerHTML = navItems.map(([id,label,icon])=>`<button class="nav-btn ${page===id?'active':''}" onclick="go('${id}')"><span class="nav-ico">${icon}</span><span>${label}</span></button>`).join('');
}

function render(){
  renderNav();
  document.getElementById('main').innerHTML = views[page]();
  if(page==='home') startSlider(); else stopSlider();
}

function go(id){ page=id; render(); window.scrollTo(0,0); }

function showPart(id){
  const p = by(id);
  document.getElementById('detail').innerHTML = `
    <div class="row spread"><h2>${p.name}</h2><button onclick="document.getElementById('detail').close()">닫기</button></div>
    ${partArt(p)}<p class="part-note">부품의 대표적인 형태를 단순화한 그림입니다. 실제 모델에 따라 모양과 핀 배치가 다를 수 있습니다.</p>
    <p>${p.desc}</p>
    <p>분류: ${p.cat} · 가상 단가 ${money(p.price)}</p>
    <p>${partHints[id] || '정확한 핀과 전원 정격은 부품 모델의 데이터시트를 확인하세요.'}</p>
    <button onclick="document.getElementById('detail').close();go('guide')">프로젝트 예시 코드 및 연결 가이드</button>`;
  document.getElementById('detail').showModal();
}

function editProject(id){
  const p = state.projects.find(x=>x.id===id);
  const n = prompt('프로젝트 이름 수정', p.name);
  if(n && n.trim()){ p.name = n.trim(); save(); render(); }
}

function deleteProject(id){
  if(confirm('이 프로젝트를 삭제할까요?')){
    state.projects = state.projects.filter(p=>p.id!==id);
    if(state.current===id) state.current = state.projects[0]?.id || null;
    save(); render();
  }
}

function checkProject(i){
  const p = current();
  p.checks = p.checks.includes(i) ? p.checks.filter(x=>x!==i) : [...p.checks, i];
  save(); render();
}

async function copyCode(i){
  try{ await navigator.clipboard.writeText(templates[i].code); alert('복사했습니다.'); }
  catch(e){
    const a=document.createElement('textarea'); a.value=templates[i].code; document.body.append(a); a.select(); const ok=document.execCommand('copy'); a.remove();
    alert(ok?'복사했습니다.':'코드를 직접 선택해 복사해주세요.');
  }
}

function setSlide(i){
  slideIndex = (i + templates.length) % templates.length;
  if(page==='home') refreshSlide();
}
function changeSlide(step){
  slideIndex = (slideIndex + step + templates.length) % templates.length;
  if(page==='home') refreshSlide();
}
function refreshSlide(){const el=document.getElementById("homeSlider");if(el)el.outerHTML=heroSlider();}
function startSlider(){
  stopSlider();
  slideTimer = setInterval(()=>{
    if(document.hidden || document.getElementById("homeSlider")?.matches(":hover, :focus-within"))return;
    slideIndex = (slideIndex + 1) % templates.length;
    if(page==='home') refreshSlide();
  }, 5000);
}
function stopSlider(){ if(slideTimer){ clearInterval(slideTimer); slideTimer = null; } }

const partHints = {
  uno:'USB로 프로그램을 업로드합니다. 전원·GND·디지털·아날로그 핀을 구분하세요.', nano:'클래식 Nano 기준이며 다른 Nano 계열은 전압이 다를 수 있습니다.', dht:'모듈 DATA를 디지털 입력에 연결하고 전원 정격을 확인합니다. DHT 라이브러리가 필요합니다.', ldr:'AO를 A0에 연결하여 analogRead(A0)로 측정합니다.', ultra:'UNO에서 Trig D9, Echo D10, VCC 5V, GND 공통 연결 예시를 사용합니다.', ir:'모듈 출력 형식에 따라 디지털 또는 아날로그 입력에 연결합니다.', pir:'OUT을 디지털 입력에 연결하고 안정화 시간을 고려합니다.', soil:'AO를 아날로그 입력에 연결하고 건조·습윤 상태를 보정합니다.', button:'버튼을 D2와 GND에 연결하고 pinMode(2,INPUT_PULLUP)을 사용합니다.', pot:'양 끝을 전원/GND, 가운데 단자를 A0에 연결합니다.', led:'디지털 출력과 LED 사이에 전류 제한 저항을 직렬 연결합니다.', rgb:'각 색 채널에 별도 저항을 사용하고 공통 양극/음극 유형을 확인합니다.', buzz:'능동 부저 모듈 입력을 디지털 출력으로 제어합니다. 소비 전류를 확인하세요.', servo:'신호 핀을 D6에 연결하고 별도 정격 전원과 공통 GND를 사용합니다.', motor:'모터 드라이버를 통해 구동하며 보드 핀에 직접 연결하지 않습니다.', fan:'정격 전원과 적합한 구동 회로를 사용합니다.', lcd:'UNO의 SDA/SCL 핀을 사용하며 I2C 주소와 전압을 확인합니다.', oled:'모듈의 전원·논리 전압과 I2C 주소를 확인합니다.', board:'일반적으로 각 5개 홀은 연결되며 중앙 홈 양쪽은 분리됩니다. 전원 레일 단절 여부를 확인하세요.', wire:'전원을 끈 상태에서 연결하고 공통 GND를 확인하세요.', res:'LED와 직렬 연결하며 필요한 저항값은 전압과 목표 전류로 계산합니다.', driver:'모터 정격과 드라이버의 전류 한도 및 입력 방식을 확인합니다.', power:'부하의 정격 전압과 최대 전류에 맞추고 극성을 확인하세요.', usb:'보드 커넥터와 데이터 전송 지원 여부를 확인하세요.', diode:'유도성 부하에 적용할 경우 회로에 맞는 방향과 정격을 확인합니다.'
};

try{
  render();
}catch(e){
  document.getElementById('main').innerHTML = `<section class="card"><h1>실행 오류</h1><p>웹 브라우저에서 다시 실행해 주세요.</p><p>${esc(e.message)}</p></section>`;
  console.error(e);
}

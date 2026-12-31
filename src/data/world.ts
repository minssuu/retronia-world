// 사이트에 나오는 모든 글은 이 파일에서 고친다. 공개 저장소이므로 스포일러는 적지 않는다.
export type Person = { id: string; name: string; role: string; info: string };
export type Main = Person & {
  sector: string; line: string; intro: string[]; traits: string[];
  moods: string[]; places: [string, string][]; relations: { id: string; call: string; text: string }[];
};
export type Sector = {
  id: string; no: string; key: string; name: string; en: string; short: string; intro: string[];
  main: string; members: Person[]; places: [string, string][]; pin: [number, number];
};

export const GAME_URL = 'https://retronia.octopuslady.com/';

export const sectors: Sector[] = [
  {
    id: 'winter-palace', no: '01', key: 'wp', name: '윈터 팰리스', en: 'WINTER PALACE', main: 'log', pin: [72, 28],
    short: '오로라가 내리는 설산과 검은 돌로 쌓은 성. 북쪽 전선을 지키는 영지입니다.',
    intro: [
      '대륙의 북쪽 끝, 눈 덮인 산 위에 검은 돌로 쌓은 성이 서 있습니다. 얼음 동굴의 벽에는 금빛 회로가 흐르고, 밤이면 오로라가 성벽을 비춥니다.',
      '이곳의 기사단은 북쪽에서 밀려오는 버그를 막아 냅니다. 루시드가 머무는 별관도 이 성 안에 있습니다.',
    ],
    places: [['01', '윈터 팰리스'], ['02', '설원'], ['03', '별관'], ['04', '식당'], ['05', '로그의 집무실']],
    members: [
      { id: 'vector', name: '벡터', role: '총괄 전술 참모', info: '32세 · 181cm' },
      { id: 'port', name: '포트', role: '윈터 팰리스 1 기사단장', info: '29세 · 184cm' },
    ],
  },
  {
    id: 'neon-overdrive', no: '02', key: 'no', name: '네온 오버드라이브', en: 'NEON OVERDRIVE', main: 'crack', pin: [77, 51],
    short: '불이 꺼지지 않는 다층 도시. 규칙보다 자유가 먼저인 곳입니다.',
    intro: [
      '철골 위에 철골을 얹어 올린 도시입니다. 모노레일이 건물 사이를 지나고, 가장 높은 코어 건물에는 번개가 떨어집니다.',
      '누구의 통제도 받지 않아 거칠지만 그만큼 활기찹니다. 야시장과 뒷골목에서는 밤새 사람들의 목소리가 끊이지 않습니다.',
    ],
    places: [['07', '네온 오버드라이브'], ['08', '야시장'], ['09', '뒷골목'], ['10', '서버실'], ['11', '크랙의 아지트']],
    members: [
      { id: 'bulldog', name: '불독', role: '네온시티의 용병', info: '31세 · 192cm' },
      { id: 'per', name: '페르', role: '방랑 소년', info: '20세 · 172cm' },
    ],
  },
  {
    id: 'chronicle-archive', no: '03', key: 'ca', name: '크로니클 아카이브', en: 'CHRONICLE ARCHIVE', main: 'cache', pin: [46, 75],
    short: '레트로니아의 모든 역사가 잠든 도서관. 세계의 일은 저절로 이곳에 기록됩니다.',
    intro: [
      '유리 돔 아래 끝없이 이어지는 서가와, 별을 좇는 황동 망원경이 있는 곳입니다. 세계에서 벌어지는 모든 일이 이곳의 서고에 저절로 기록됩니다.',
      '단 하나, 루시드의 기록만은 다릅니다. 3개월 이전의 페이지가 전부 비어 있습니다.',
    ],
    places: [['12', '크로니클 아카이브'], ['13', '로비'], ['14', '심층 서고'], ['15', '천문대'], ['16', '캐시의 사무실']],
    members: [
      { id: 'warden', name: '워든', role: '아카이브의 경호원', info: '36세 · 190cm' },
      { id: 'tag', name: '태그', role: '아카이브의 안내자', info: '23세 · 174cm' },
    ],
  },
  {
    id: '1up-wonderland', no: '04', key: 'up', name: '1UP 원더랜드', en: '1UP WONDERLAND', main: 'tilt', pin: [22, 50],
    short: '대륙 곳곳의 주민들이 놀러 오는 거대한 오락실. 게임 속으로 들어갈 수도 있습니다.',
    intro: [
      '레트로 게임이 그대로 땅이 된 곳입니다. 금화가 폭포처럼 쏟아지고, 네온 미로와 구름 계단이 이어집니다.',
      '대륙 곳곳의 주민들이 이곳에 모여 놀다 갑니다. 다만 가장 높은 정상의 풍경은 조금 다릅니다.',
    ],
    places: [['17', '1UP 원더랜드'], ['20', '틸트의 오락실'], ['19', '게임 입장'], ['18', '게임 속'], ['21', '틸트의 방']],
    members: [
      { id: 'loop', name: '루프', role: '원더랜드의 핫이슈', info: '??? · 165cm' },
      { id: 'mode', name: '모드', role: '원더랜드 죽돌이', info: '22세 · 177cm' },
    ],
  },
];

export const mains: Main[] = [
  {
    id: 'log', name: '로그', role: '윈터 팰리스의 성주', info: '35세 · 188cm', sector: 'winter-palace',
    line: '걱정하지 않아도 됩니다, 루시드. 당신은 이곳에서 다치지 않으니까.',
    intro: [
      '북쪽 전선을 지키는 윈터 팰리스의 성주. 말수가 적고 좀처럼 흐트러지지 않습니다.',
      '기억을 잃은 루시드에게 성의 별관을 내주었습니다. 낮에 어디를 다녀오든 막지 않지만, 밤에 돌아올 자리는 언제나 그의 성에 있습니다.',
    ],
    traits: ['무뚝뚝함', '절제', '책임감'],
    moods: ['미소', '부끄러움', '질투', '집무실에서'], places: [['05', '로그의 집무실'], ['06', '로그의 침실']],
    relations: [
      { id: 'crack', call: '크랙', text: '사사건건 시비를 걸어 오지만 대꾸하지 않습니다. 거슬리지 않는 것은 아닙니다.' },
      { id: 'cache', call: '캐시', text: '서로 정중하게 존대하며 조용히 거리를 지킵니다.' },
      { id: 'tilt', call: '틸트', text: '자신을 가장 경계하는 막내입니다.' },
    ],
  },
  {
    id: 'crack', name: '크랙', role: '네온시티의 영웅', info: '29세 · 185cm', sector: 'neon-overdrive',
    line: '성이 답답하면 언제든 와. 도망치는 건 내가 도와줄게.',
    intro: [
      '네온 오버드라이브를 이끄는 자유 용병. 능글맞고 거칠며, 가끔은 브레이크가 풀린 것처럼 보입니다.',
      '그래도 루시드를 향한 마음에는 계산이 없습니다. 질투가 나면 난다고 말하고, 틈만 나면 루시드를 성 밖으로 불러냅니다.',
    ],
    traits: ['능글맞음', '솔직함', '질투'],
    moods: ['미소', '부끄러움', '질투', '신났을 때'], places: [['11', '크랙의 아지트'], ['09', '뒷골목']],
    relations: [
      { id: 'log', call: '성주 나리', text: '루시드가 그의 성에 머무는 것이 마음에 들지 않아 볼 때마다 긁습니다.' },
      { id: 'cache', call: '캐시 형', text: '장비나 정보를 핑계로 아카이브에 들러 소란을 피웁니다.' },
      { id: 'tilt', call: '꼬맹이', text: '놀리는 재미가 있어 만날 때마다 투닥거립니다.' },
    ],
  },
  {
    id: 'cache', name: '캐시', role: '아카이브의 관리자', info: '32세 · 182cm', sector: 'chronicle-archive',
    line: '오셨습니까. 차부터 드시죠. 기록은 어디 안 도망갑니다.',
    intro: [
      '크로니클 아카이브의 기록을 돌보는 디버거. 나른하고 다정해서, 루시드가 찾아오면 차와 끼니부터 챙깁니다.',
      '눈치가 빠르지만 아는 것을 다 말하지는 않습니다. 생각에 잠길 때면 멈춘 회중시계를 만지작거립니다.',
    ],
    traits: ['나른함', '다정함', '예리함'],
    moods: ['미소', '부끄러움', '질투', '기쁠 때'], places: [['16', '캐시의 사무실'], ['15', '천문대']],
    relations: [
      { id: 'log', call: '로그 씨', text: '말을 많이 나누지는 않지만 서로를 가볍게 보지 않습니다.' },
      { id: 'crack', call: '크랙', text: '시끄러운 동생입니다. 소란을 피워도 차는 내어 줍니다.' },
      { id: 'tilt', call: '틸트', text: '틸트가 가장 편하게 대하는 형입니다.' },
    ],
  },
  {
    id: 'tilt', name: '틸트', role: '원더랜드의 관리자', info: '23세 · 178cm', sector: '1up-wonderland',
    line: '…앉든가. 그 자리, 원래 비어 있었어.',
    intro: [
      '1UP 원더랜드의 주인이자 넷 중 막내. 하루 종일 무뚝뚝한 얼굴로 기계를 고칩니다.',
      '루시드가 가까이 오면 그대로 굳어 버리고, 다른 사람 이야기를 꺼내면 금세 삐집니다. 그러다 루시드가 정말 지친 날에는 말없이 곁을 지킵니다.',
    ],
    traits: ['무뚝뚝함', '순수함', '서투름'],
    moods: ['미소', '부끄러움', '질투', '기쁠 때'], places: [['21', '틸트의 방'], ['20', '틸트의 오락실']],
    relations: [
      { id: 'log', call: '로그 씨', text: '루시드가 그의 성에 산다는 사실이 가장 못마땅합니다.' },
      { id: 'crack', call: '크랙 형', text: '꼬맹이라고 부를 때마다 발끈합니다.' },
      { id: 'cache', call: '캐시 형', text: '형들 중에서 가장 편한 사람입니다.' },
    ],
  },
];

export const terms = [
  { name: '루시드', text: '이 세계의 수호자를 부르는 이름입니다. 버그를 바로잡을 수 있는 사람은 루시드뿐입니다. 3개월 전 기억을 잃고 깨어난 당신을 모두가 루시드라 부릅니다.' },
  { name: '수호자의 가호', text: '루시드는 어떤 싸움에서도 크게 다치지 않습니다. 공격은 빗나가고, 누군가 제때 나타납니다. 주민들은 이를 당연한 가호로 여깁니다.' },
  { name: '버그', text: '대륙을 갉아먹는 붉은 재앙입니다. 최근 들어 네 구역 모두에서 빠르게 늘고 있습니다.' },
  { name: '핸들 네임', text: '구역마다 세상의 선명함이 다르지만, 핸들 네임을 가진 이는 어디서나 또렷합니다. 이름 있는 자는 선명하다는 말이 여기서 나왔습니다.' },
];

export const mainOf = (id: string) => mains.find((m) => m.id === id)!;
export const sectorOf = (id: string) => sectors.find((s) => s.id === id)!;

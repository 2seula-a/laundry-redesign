import areaNames from './areaNames.json' with { type: 'json' };

// https://www.getwashswat.com/map (2025.10). 평택의 비전동·죽백동 중복은 제거.
const listed = new Set('서울특별시 인천광역시 성남시 하남시 과천시 안양시 의왕시 수원시 고양시 부천시 군포시 남양주시 의정부시 구리시 안산시 시흥시 대전광역시 천안시 청주시'.split(' '));
const districts = {
  용인시: '수지구 기흥구',
  대전광역시: '서구 유성구 중구 대덕구 동구',
  천안시: '동남구 서북구',
  청주시: '상당구 서원구 청원구 흥덕구',
};
const limited = {
  파주시: '운정신도시 아동동 금촌동',
  양주시: '회천1동 회천2동 회천3동 회천4동 양주1동 양주2동 덕정동 덕계동',
  김포시: '고촌읍 사우동 풍무동 김포본동 운양동 장기동 장기본동',
  화성시: '기배동 화산동 진앙동 반월동 동탄동',
  세종특별자치시: '고운동 아름동 중촌동 도담동 어진동 다정동 새롬동 한솔동 나성동 대평동 보람동 소담동 반공동 진현리 조치원읍',
  아산시: '권곡동 기산동 남동 도고면 둔포면 득산동 모종동 방축동 배미동 배방읍 법곡동 선장면 송악면 신창면 실옥동 염치읍 영인면 온천동 용화동 음봉면 읍내동 인주면 장존동 초사동 탕정면 풍기동',
  평택시: '독곡동 송북동 송탄동 지산동 서정동 중앙동 신장동 신장1동 고덕동 지제동 세교동 신대동 동삭동 청룡동 비전동 죽백동 비전1동 비전2동 용이동 신평동 통복동 원평동',
  안성시: '공도읍 대덕면 안성1동 안성2동 안성3동 신소현동',
};
const excluded = {
  강서구: '과해동 공항동 오곡동 오쇠동',
  하남시: '미사동',
  고양시: '사리현동 문봉동 지영동 성석동 설문동 효자동',
  부천시: '대장동',
  남양주시: '수동면 조안면',
};

// 행정동 이름은 동명 판별용으로만 사용. 서비스 범위는 위의 공식 목록으로 판단한다.
// https://github.com/vuski/admdongkor/tree/master/ver20251001 (adm_nm)
const paths = new Map();
function register(parts) {
  paths.set(parts.join(' '), parts);
}
for (const [parent, names] of Object.entries(areaNames)) {
  const parts = parent.split(' ');
  for (let i = 1; i <= parts.length; i++) register(parts.slice(0, i));
  for (const name of names.split(' ')) {
    register([...parts, name]);
    // 화곡1동처럼 번호가 붙은 행정동은 공통 이름으로도 찾는다.
    if (/^[가-힣]+\d+동$/.test(name)) register([...parts, name.replace(/\d+동$/, '동')]);
  }
}

// 행정동과 다른 법정동, 신도시, 공식 안내의 표기도 함께 검색한다.
const additions = {
  '서울특별시 강서구': excluded.강서구,
  '경기도 하남시': excluded.하남시,
  '경기도 고양시 일산동구': '사리현동 문봉동 지영동 성석동 설문동',
  '경기도 고양시 덕양구': '효자동',
  '경기도 부천시 오정구': excluded.부천시,
  '경기도 성남시 분당구': '대장동',
  '서울특별시 종로구': '효자동',
  '서울특별시 관악구': '봉천동',
  '세종특별자치시': '집현동',
};
for (const [city, names] of Object.entries(limited)) {
  const parent = [...paths.values()].find(parts => parts.at(-1) === city);
  for (const name of names.split(' ')) register([...parent, name]);
}
for (const [parent, names] of Object.entries(additions)) {
  for (const name of names.split(' ')) register([...parent.split(' '), name]);
}

const aliases = {
  충청남도: ['충남'], 충청북도: ['충북'], 오창읍: ['오창'], 운정신도시: ['운정'],
};
function variants(name) {
  const short = name === '운정신도시' ? name : name.replace(/(특별자치시|특별시|광역시|도|시)$/, '');
  const names = [name, ...(aliases[name] || [])];
  if (short !== name) names.push(short);
  if (/특별시|광역시|특별자치시/.test(name)) names.push(short + '시');
  return names;
}

// 하위 명칭은 반드시 일치해야 하며, 생략한 상위 행정구역만 건너뛴다.
function matches(parts, term) {
  let rest = term;
  for (let i = parts.length - 1; i >= 0 && rest; i--) {
    const suffix = variants(parts[i]).find(name => rest.endsWith(name));
    if (suffix) rest = rest.slice(0, -suffix.length);
    else if (i === parts.length - 1) return false;
  }
  return !rest;
}

function classify(parts) {
  const [province, second] = parts;
  const city = province.endsWith('도') ? second : province;
  const leaf = parts.at(-1);
  if (!city) return ['경기도', '충청남도', '충청북도'].includes(province) ? 'partial' : 'unknown';
  const exception = province === '서울특별시' && second === '강서구' ? '강서구' : city;
  if (excluded[exception]?.split(' ').includes(leaf)) return 'excluded';
  if (limited[city]) {
    if (['진앙동', '반공동', '진현리', '중촌동'].includes(leaf)) return 'partial';
    return limited[city].split(' ').includes(leaf) ? 'listed' : 'partial';
  }
  if (districts[city] && leaf !== city) {
    return districts[city].split(' ').some(d => parts.includes(d)) ? 'listed' : 'partial';
  }
  if (city === '용인시') return 'partial';
  if (!listed.has(city)) return 'unknown';
  if (excluded[exception] || leaf === '서울특별시') return 'partial';
  return 'listed';
}

const messages = {
  listed: '공개 서비스 지역에 포함돼 있어요.',
  partial: '일부 지역만 지원하거나 상세 확인이 필요해요.',
  excluded: '공식 안내에서 제외 지역으로 표시돼 있어요.',
  unknown: '공개 목록에서 해당 지역을 확인하지 못했어요.',
};

export function searchArea(query) {
  const term = query.normalize('NFKC').replace(/\s+/g, '');
  if (!term) return { status: 'empty', message: '지역명을 입력해 주세요.' };
  const found = [...paths.values()].filter(parts => matches(parts, term));
  if (found.length > 1) {
    return { status: 'ambiguous', message: '같은 이름의 지역이 여러 곳이에요. 시·도나 시·군·구를 함께 입력해 주세요.' };
  }
  const status = found.length ? classify(found[0]) : 'unknown';
  return { status, name: found[0]?.join(' '), message: messages[status] };
}

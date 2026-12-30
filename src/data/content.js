// 문구·이미지·메뉴·가격 데이터는 여기에서 관리합니다.
export const storeIcons = {
  apple: `${import.meta.env.BASE_URL}images/Apple_logo.svg`,
  google: `${import.meta.env.BASE_URL}images/google-playstore_logo.svg`,
};

export const image = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;

export const links = {
  official: 'https://www.getwashswat.com/',
  price: 'https://www.getwashswat.com/price',
  apple: 'https://apps.apple.com/kr/app/id1049236217',
  google: 'https://play.google.com/store/apps/details?id=com.washswat.android&hl=ko',
};

export const navigation = [
  { label: '서비스', id: 'services' },
  { label: '이용 방법', id: 'how' },
  { label: '세탁 요금', id: 'price' },
  { label: '이용 지역', id: 'area' },
  { label: 'FAQ', id: 'faq' },
];

export const categories = ['전체', '의류·생활', '침구·리빙', '신발'];
export const services = [
  { title: '생활빨래', description: '수건부터 매일 입는 옷까지', type: '의류·생활', image: 'daily', alt: '깨끗하게 접힌 흰색과 파란색 셔츠', priceGroup: '생활빨래' },
  { title: '의류 세탁', description: '소중한 옷을 섬세하게', type: '의류·생활', image: 'clothing', alt: '옷걸이에 걸린 깨끗한 베이지 코트', priceGroup: '의류' },
  { title: '침구 세탁', description: '큰 이불도 산뜻하게', type: '침구·리빙', image: 'bedding', alt: '겹겹이 접힌 하얀 이불과 베개', priceGroup: '침구' },
  { title: '신발 세탁', description: '더 깨끗하고 가볍게', type: '신발', image: 'shoes', alt: '깨끗한 흰색 운동화 한 켤레', priceGroup: '신발' },
  { title: '리빙 케어', description: '집 안 곳곳까지 쾌적하게', type: '침구·리빙', image: 'living', alt: '밝은 커튼과 베이지색 소파 쿠션', priceGroup: '리빙' },
];

export const steps = [
  { title: '앱에서 신청', text: '세탁 품목과 수거 정보를 선택해요.', icon: 'phone' },
  { title: '문 앞에 두기', text: '준비한 세탁물을 문 앞에 놓아 주세요.', icon: 'bag' },
  { title: '전문가 세탁', text: '소재와 상태에 맞춰 세심하게 관리해요.', icon: 'shirt' },
  { title: '깨끗한 배송', text: '깨끗해진 세탁물을 다시 받아 보세요.', icon: 'truck' },
];

// 세탁특공대 공식 일반 세탁 가격표의 일부를 2026-12-24 기준으로 발췌해 재구성한 예시입니다.
// 실제 결제 금액, 추가 케어, 수거·배송 조건은 공식 서비스에서 재확인하세요.
export const prices = {
  '의류': [
    { name: '셔츠', regular: 2400, pass: 2040 },
    { name: '티셔츠·맨투맨', regular: 4500, pass: 3825 },
    { name: '니트·스웨터', regular: 5900, pass: 5010 },
    { name: '코트', regular: 14600, pass: 12410 },
  ],
  '생활빨래': [
    { name: '0~3kg', regular: 9600, pass: 8160 },
    { name: '3kg 초과 500g당', regular: 800, pass: 680, extra: true },
  ],
  '침구': [
    { name: '이불패드', regular: 9800, pass: 8330 },
    { name: '일반 이불', regular: 13500, pass: 11475 },
    { name: '극세사 이불', regular: 17800, pass: 15130 },
    { name: '솜베개', regular: 10000, pass: 8500 },
  ],
  '신발': [
    { name: '운동화', regular: 6900, pass: 5865 },
    { name: '구두·로퍼', regular: 7000, pass: 5950 },
    { name: '스포츠화', regular: 9000, pass: 7650 },
    { name: '부츠', regular: 15000, pass: 12750 },
  ],
  '리빙': [
    { name: '러그', regular: 17000, pass: null },
    { name: '커튼', regular: 17000, pass: 14450 },
    { name: '무릎담요', regular: 7000, pass: 5950 },
    { name: '소파 커버', regular: 15000, pass: 12750 },
  ],
};

export const faqs = [
  { q: '세탁물을 어떻게 맡기나요?', a: '공식 앱에서 수거를 신청한 뒤 안내에 따라 세탁물을 문 앞에 두면 비대면으로 수거해요. 수거 가능 시간과 준비 방법은 앱에서 확인할 수 있어요.' },
  { q: '세탁 비용을 미리 알 수 있나요?', a: '가격 안내 영역에서 일반 세탁과 세특패스 적용 요금을 비교할 수 있습니다. 실제 요금은 공식 앱에서 확인해 주세요.' },
  { q: '세탁이 잘 진행되고 있는지 확인할 수 있나요?', a: '공식 앱을 통해 수거부터 세탁, 배송까지의 진행 상황을 확인할 수 있어요.' },
  { q: '소중한 옷이나 특수 소재도 맡길 수 있나요?', a: '전문가 케어 서비스를 제공하며, 소재와 손상 상태에 따라 세탁 여부나 방법이 달라질 수 있습니다. 맡기기 전에 앱으로 품목과 서비스 조건을 확인해 주세요.' },
  { q: '우리 집에서도 서비스를 이용할 수 있나요?', a: '서비스 지역 검색을 통해 공개된 서비스 지역을 확인할 수 있습니다. 정확한 수거 가능 여부는 공식 앱에서 확인해 주세요.' },
];

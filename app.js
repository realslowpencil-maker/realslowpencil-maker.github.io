/* ============================================================
   SlowPencil × Daelongtoon — interactions
   - KO / EN language switch
   - daily mini nonogram (5×5) & mini sudoku (4×4)
   - book category filter
   - mobile menu, sticky header, reveal on scroll
   ============================================================ */

const PUZZLES = {"nonograms":[{"name":"heart","rows":[14,31,31,14,4],"rowClues":[[3],[5],[5],[3],[1]],"colClues":[[2],[4],[5],[4],[2]]},{"name":"arrow","rows":[4,14,31,4,4],"rowClues":[[1],[3],[5],[1],[1]],"colClues":[[1],[2],[5],[2],[1]]},{"name":"cat","rows":[17,31,21,31,10],"rowClues":[[1,1],[5],[1,1,1],[5],[1,1]],"colClues":[[4],[1,2],[3],[1,2],[4]]},{"name":"diamond","rows":[4,14,31,14,4],"rowClues":[[1],[3],[5],[3],[1]],"colClues":[[1],[3],[5],[3],[1]]},{"name":"smile","rows":[27,27,0,17,14],"rowClues":[[2,2],[2,2],[],[1,1],[3]],"colClues":[[2,1],[2,1],[1],[2,1],[2,1]]},{"name":"fish","rows":[12,30,31,30,12],"rowClues":[[2],[4],[5],[4],[2]],"colClues":[[3],[5],[5],[3],[1]]},{"name":"cross","rows":[4,4,31,4,4],"rowClues":[[1],[1],[5],[1],[1]],"colClues":[[1],[1],[5],[1],[1]]},{"name":"cup","rows":[31,17,17,14,4],"rowClues":[[5],[1,1],[1,1],[3],[1]],"colClues":[[3],[1,1],[1,2],[1,1],[3]]},{"name":"key","rows":[28,20,28,8,8],"rowClues":[[3],[1,1],[3],[1],[1]],"colClues":[[3],[1,3],[3],[],[]]},{"name":"star","rows":[4,21,14,21,4],"rowClues":[[1],[1,1,1],[3],[1,1,1],[1]],"colClues":[[1,1],[1],[5],[1],[1,1]]}],"sudokus":[{"givens":[[0,0,2,0],[0,0,4,1],[1,4,3,0],[3,2,1,4]],"solution":[[4,1,2,3],[2,3,4,1],[1,4,3,2],[3,2,1,4]]},{"givens":[[0,4,1,3],[0,1,0,2],[4,0,3,0],[1,3,0,4]],"solution":[[2,4,1,3],[3,1,4,2],[4,2,3,1],[1,3,2,4]]},{"givens":[[1,0,3,2],[2,0,4,0],[4,0,0,3],[3,2,0,4]],"solution":[[1,4,3,2],[2,3,4,1],[4,1,2,3],[3,2,1,4]]},{"givens":[[4,3,0,2],[2,1,0,0],[0,4,0,1],[1,2,0,3]],"solution":[[4,3,1,2],[2,1,3,4],[3,4,2,1],[1,2,4,3]]},{"givens":[[4,2,1,0],[1,3,0,0],[0,4,3,0],[0,1,2,4]],"solution":[[4,2,1,3],[1,3,4,2],[2,4,3,1],[3,1,2,4]]},{"givens":[[1,2,0,0],[3,0,2,1],[0,1,3,0],[4,0,1,2]],"solution":[[1,2,4,3],[3,4,2,1],[2,1,3,4],[4,3,1,2]]},{"givens":[[3,4,0,2],[0,1,0,3],[1,2,0,4],[4,3,0,0]],"solution":[[3,4,1,2],[2,1,4,3],[1,2,3,4],[4,3,2,1]]},{"givens":[[3,0,0,2],[2,0,4,3],[4,0,2,1],[0,2,0,4]],"solution":[[3,4,1,2],[2,1,4,3],[4,3,2,1],[1,2,3,4]]}]};

const I18N = {
  ko: {
    "nav.play": "오늘의 퍼즐",
    "nav.books": "책장",
    "nav.goods": "굿즈",
    "nav.cafe": "온라인 카페",
    "nav.news": "소식",
    "nav.comments": "한마디",
    "nav.cta": "책 보기",

    "cafe.eyebrow": "ONLINE CAFE · 3D",
    "cafe.title": "느린연필 온라인 카페, 문을 열었습니다.",
    "cafe.body": "닉네임만 적고 들어가면 3D 카페 홀·테라스·2층 발코니를 걸어 다닐 수 있습니다. 주문하고, 자리에 앉아 BGM을 들어 보세요.",
    "cafe.cta": "카페 들어가기",

    "hero.eyebrow": "SLOWPENCIL × DAELONGTOON",
    "hero.title1": "느리게 그려도,",
    "hero.title2": "오래 남는 생각",
    "hero.lede": "퍼즐로 머리를 깨우는 느린연필, 이야기로 마음을 그리는 대롱툰. 오늘 한 문제, 내일 한 장면.",
    "hero.ctaPlay": "오늘의 퍼즐",
    "hero.ctaBooks": "책 둘러보기",
    "hero.note": "매일 바뀌는 5×5 노노그램과 4×4 스도쿠 — 설치 없이 바로.",

    "about.eyebrow": "THE STUDIO",
    "about.title": "두 개의 손, 하나의 작업실",
    "about.lede": "한 사람이 퍼즐을 만들고, 한 사람이 그림을 그립니다. 속도를 내기보다 오래 쓰이는 것을 만듭니다.",
    "about.sp.tag": "퍼즐 · 두뇌운동",
    "about.sp.desc": "큰 글자, 넉넉한 여백, 검수한 정답. 어르신과 처음 시작하는 사람도 부담 없이 하루 한 세트.",
    "about.sp.li1": "9가지 퍼즐 · 하루 한 세트",
    "about.sp.li2": "4×4부터 9×9까지, 단계별 스도쿠",
    "about.sp.li3": "모든 정답 직접 검수",
    "about.dt.tag": "그림책 · 캐릭터",
    "about.dt.desc": "느림보 가족과 공룡을 좋아하는 아이, 흰 고양이 유미. 손그림의 온도를 담은 그림책과 컬러링.",
    "about.dt.li1": "엄마 아빠도 공룡박사 되기 1~11",
    "about.dt.li2": "Cozy Korea 컬러링 5종",
    "about.dt.li3": "대롱툰 · 유미 디지털 스티커",

    "reband.eyebrow": "NOTICE",
    "reband.title": "『브레인 풀악셀』, 『브레인 프린시펄』로.",
    "reband.body": "교보문고 퍼플에서는 한글판 『브레인 풀악셀 1·2』를 그대로 구매할 수 있으며, 부크크와 새 유통은 『브레인 프린시펄』로 이어집니다.",
    "reband.link": "교보문고에서 『브레인 풀악셀』 보기",

    "play.eyebrow": "DAILY PUZZLE",
    "play.title": "오늘의 퍼즐",
    "play.lede": "매일 바뀌는 두 가지 미니 퍼즐. 오늘의 문제를 풀고, 마음에 들면 책으로 이어가세요.",
    "play.today": "오늘의 문제",

    "ad.label": "AD SPACE",
    "ad.title": "광고 공간은 여기입니다",
    "ad.desc": "퍼즐과 공략 사이, 방해되지 않는 자리에 브랜드를 소개할 수 있어요.",
    "ad.cta": "광고 문의하기 (realslowpencil@gmail.com)",

    "nono.title": "미니 노노그램",
    "nono.desc": "숫자는 그 줄에 이어지는 검은 칸의 길이입니다. 순서대로 채워 보세요.",
    "nono.hint": "채우기: 클릭 · 제외 표시: 우클릭 또는 길게 누르기",
    "nono.ctaLabel": "이 퍼즐이 재미있었다면",
    "nono.cta": "『브레인 프린시펄 1』 보기 →",
    "sudoku.title": "미니 스도쿠",
    "sudoku.desc": "가로·세로·2×2 칸에 1부터 4까지 한 번씩.",
    "sudoku.hint": "칸을 고르고 숫자를 누르세요. 키보드 1–4, 지우기는 0.",
    "sudoku.erase": "지우기",
    "sudoku.ctaLabel": "이 퍼즐이 재미있었다면",
    "sudoku.cta": "『큰글자 스도쿠』 보기 →",
    "game.check": "정답 확인",
    "game.reset": "초기화",

    "nono.result.empty": "아직 비어 있어요. 숫자만큼 칸을 채워 보세요.",
    "nono.result.wrong": "조금 달라요. 칠한 칸을 힌트와 다시 맞춰 보세요.",
    "nono.result.clear": "정답입니다. 오늘의 노노그램 클리어.",
    "sudoku.result.empty": "빈칸이 남아 있어요.",
    "sudoku.result.wrong": "겹치거나 틀린 숫자가 있어요.",
    "sudoku.result.clear": "정답입니다. 오늘의 스도쿠 클리어.",

    "books.eyebrow": "THE SHELF",
    "books.title": "오래 두고 보는 책",
    "books.lede": "퍼즐, 그림책, 컬러링, 달력. 한 권씩 천천히 골라 보세요.",
    "books.empty": "이 분류의 책은 준비 중입니다.",
    "filter.all": "전체",
    "filter.puzzle": "퍼즐·스도쿠",
    "filter.dino": "공룡박사",
    "filter.color": "컬러링·영문",
    "filter.coming": "출간 예정",
    "tag.puzzle": "퍼즐",
    "tag.dino": "공룡박사",
    "tag.color": "컬러링",
    "tag.en": "영문",
    "tag.calendar": "달력",
    "tag.soon": "출간 예정",

    "b1.title": "브레인 프린시펄 1",
    "b1.sub": "Brain Principle Vol. 1",
    "b1.desc": "9가지 퍼즐로 하루 한 세트. 50일 동안 이어가는 두뇌 운동.",
    "b1.note": "교보문고 퍼플 판본 제목: 『브레인 풀악셀 1』",
    "b2.title": "브레인 프린시펄 2",
    "b2.sub": "Brain Principle Vol. 2",
    "b2.desc": "Day 51–100. 같은 리듬으로 이어가는 두 번째 50일.",
    "b2.note": "교보문고 퍼플 판본 제목: 『브레인 풀악셀 2』",
    "b3.title": "큰글자 스도쿠",
    "b3.sub": "Large Print Sudoku",
    "b3.desc": "4×4부터 9×9까지 90문제. 큰 글자와 넉넉한 여백.",
    "b3.note": "교보문고 퍼플 입점 검수 중",
    "b4.title": "고양이 스도쿠",
    "b4.sub": "Cat Sudoku",
    "b4.desc": "색 구역마다 고양이 한 마리. 6×6부터 10×10까지 50문제.",
    "b4.note": "교보문고 퍼플 입점 검수 중",
    "b5.title": "엄마 아빠도 공룡박사 되기 1",
    "b5.sub": "티라노사우루스 & 트리케라톱스",
    "b5.desc": "아이와 함께 읽는 공룡 그림책. 오늘의 주인공은 티라노사우루스와 트리케라톱스.",
    "b6.title": "엄마 아빠도 공룡박사 되기 2",
    "b6.sub": "브라키오사우루스 & 프테라노돈",
    "b6.desc": "긴 목의 브라키오사우루스와 하늘의 프테라노돈을 만나는 두 번째 권.",
    "b7.title": "엄마 아빠도 공룡박사 되기 3",
    "b7.sub": "파키케팔로사우루스 & 안킬로사우루스",
    "b7.desc": "단단한 머리와 곤봉 꼬리. 무기를 가진 공룡들의 이야기.",
    "b8.title": "Cozy Seoul",
    "b8.sub": "Bold & Easy Coloring Book",
    "b8.desc": "서울의 골목과 일상을 담은 굵고 쉬운 컬러링북.",
    "b9.title": "Cozy Gangwon",
    "b9.sub": "Bold & Easy Coloring Book",
    "b9.desc": "강원의 산과 바다, 호수를 담은 컬러링북.",
    "b10.title": "Cozy Jeonju",
    "b10.sub": "Bold & Easy Coloring Book",
    "b10.desc": "한옥과 음식, 느린 오후가 있는 전주.",
    "b11.title": "Cozy Jeju",
    "b11.sub": "Bold & Easy Coloring Book",
    "b11.desc": "섬의 장면들. 바다와 돌담, 느린 하루.",
    "b12.title": "Large Print Easy Sudoku",
    "b12.sub": "For Seniors",
    "b12.desc": "90 puzzles from 4×4 to 9×9, with large print for seniors.",
    "b13.title": "2027 대롱툰 가족 달력",
    "b13.sub": "Daelongtoon Family Calendar",
    "b13.desc": "가족의 12달을 담은 2027 달력. 인쇄용 A4와 GoodNotes용.",
    "b14.title": "Brain Full Accel Vol. 1",
    "b14.sub": "English edition · Days 1–50",
    "b14.desc": "9가지 퍼즐로 하루 한 세트, 50일. 영어판 두뇌 운동.",
    "b14.note": "영문판은 『Brain Full Accel』 제목으로 계속 판매합니다.",
    "b15.title": "Brain Full Accel Vol. 2",
    "b15.sub": "English edition · Days 51–100",
    "b15.desc": "두 번째 50일. 같은 리듬으로 이어가는 영어판 두뇌 운동.",
    "b15.note": "영문판은 『Brain Full Accel』 제목으로 계속 판매합니다.",
    "b16.title": "Cozy Busan",
    "b16.sub": "Bold & Easy Coloring Book",
    "b16.desc": "부산의 바다와 다리, 일상을 담은 굵고 쉬운 컬러링북.",

    "b17.title": "브레인 풀악셀 III",
    "b17.sub": "3D 공간도형문제 · Brain Full Accel III",
    "b17.desc": "공간의 한계를 돌파하는 3D 입체 퍼즐. 하루 한 세트, 입체도형과 공간 퍼즐 100문제.",
    "b17.wait": "교보문고 퍼플 검수 중",
    "b17.note": "검수를 마치면 교보문고 퍼플에서 만나실 수 있습니다.",
    "b18.title": "브레인 프린시펄 3",
    "b18.sub": "3D 입체·공간 퍼즐 · Brain Principle 3",
    "b18.desc": "한계를 돌파하는 퀴즈의 과학. 3D 입체도형과 공간 퍼즐 100문제를 한 권에.",
    "b18.wait": "부크크 12월 7일 등록 예정",
    "b18.note": "같은 내용을 부크크 판본 『브레인 프린시펄 3』로 이어서 냅니다.",
    "b19.title": "엄마 아빠도 공룡박사 되기 4",
    "b19.sub": "스테고사우루스 & 스피노사우루스",
    "b19.desc": "등 판과 돛. 초식 거인 스테고사우루스와 강가의 사냥꾼 스피노사우루스를 함께 만납니다.",
    "b19.note": "예스24를 비롯한 외부 서점으로도 유통 중입니다.",
    "b20.title": "엄마 아빠도 공룡박사 되기 5",
    "b20.sub": "벨로키랍토르 & 테리지노사우루스",
    "b20.desc": "사냥할 때만 펴는 발톱과 나뭇가지를 당기던 긴 손톱. 속도와 힘의 두 공룡.",
    "b20.note": "예스24를 비롯한 외부 서점으로도 유통 중입니다.",
    "b21.title": "엄마 아빠도 공룡박사 되기 6",
    "b21.sub": "파라사우롤로푸스 & 딜로포사우루스",
    "b21.desc": "긴 관과 두 개의 볏. 소리로 무리를 이끌던 공룡들의 이야기.",
    "b21.note": "예스24를 비롯한 외부 서점으로도 유통 중입니다.",
    "b22.title": "엄마 아빠도 공룡박사 되기 7",
    "b22.sub": "이구아노돈 & 모사사우루스",
    "b22.desc": "엄지 가시와 바다의 왕. 육지와 바다를 오가는 두 공룡을 만납니다.",
    "b22.wait": "부크크 심사 중",
    "b22.note": "입점을 마치면 부크크 전자책으로 판매합니다.",
    "b23.title": "엄마 아빠도 공룡박사 되기 8",
    "b23.sub": "아파토사우루스 & 카르노타우루스",
    "b23.desc": "긴 목의 거인과 뿔 달린 사냥꾼. 넓은 들판의 두 주인공.",
    "b23.wait": "부크크 출간 예정",
    "b23.note": "7권 심사 뒤 순서대로 입점합니다.",
    "b24.title": "엄마 아빠도 공룡박사 되기 9",
    "b24.sub": "알로사우루스 & 오비랍토르",
    "b24.desc": "쥐라기의 사냥꾼과 알을 훔쳤다는 오해를 받은 작은 공룡.",
    "b24.wait": "부크크 출간 예정",
    "b24.note": "7권 심사 뒤 순서대로 입점합니다.",
    "b25.title": "엄마 아빠도 공룡박사 되기 10",
    "b25.sub": "마이아사우라 & 디플로도쿠스",
    "b25.desc": "새끼를 돌본 어미 공룡과 긴 목의 거인. 가족과 무리의 이야기.",
    "b25.wait": "부크크 출간 예정",
    "b25.note": "7권 심사 뒤 순서대로 입점합니다.",
    "b26.title": "엄마 아빠도 공룡박사 되기 11",
    "b26.sub": "플레시오사우루스 & 메갈로사우루스",
    "b26.desc": "긴 목의 바다 파충류와 강가의 대형 육식공룡. 열한 권 시리즈를 마무리합니다.",
    "b26.wait": "부크크 출간 예정",
    "b26.note": "7권 심사 뒤 순서대로 입점합니다.",
    "b27.title": "무지개 비가 내려요",
    "b27.sub": "네 가지 비 이야기 · 컬러링북",
    "b27.desc": "아빠와 아이가 네 가지 비를 따라 걷는 이야기. 이야기마다 장면 열 컷씩, 모두 40장을 색칠합니다.",
    "b27.wait": "교보·부크크 심사 중",
    "b27.note": "부크크는 13,900원으로 함께 심사 중입니다. PDF는 지금 Gumroad에서 바로 받습니다.",
    "b28.title": "똑! 대롱이의 나무집 수리 대소동",
    "b28.sub": "말 없이 그림으로 읽는 36컷",
    "b28.desc": "나무집에 비가 새자 세 친구가 테이프와 풍선을 들고 고치러 나섭니다. 글자 없이 36컷으로 이어지는 이야기.",
    "b28.wait": "교보·부크크 심사 중",
    "b28.note": "부크크는 8,900원으로 함께 심사 중입니다. PDF는 지금 Gumroad에서 바로 받습니다.",
    "b29.title": "호호! 대롱이의 산타 대소동",
    "b29.sub": "무언극 컬러링북 · 36컷",
    "b29.desc": "산타가 감기에 걸린 크리스마스 이브, 대롱이와 유미, 티노가 썰매를 이어받아 밤하늘로 나섭니다. 글자 없이 36컷으로 이어지는 이야기.",
    "b29.wait": "교보 검수 중 · 부크크 12/9 제출",
    "b29.note": "교보 퍼플 신청을 마쳤고 부크크는 12월 9일 제출합니다. PDF는 지금 Gumroad에서 바로 받습니다.",

    "goods.eyebrow": "DAELONGTOON GOODS",
    "goods.title": "책 밖으로 나온 대롱툰",
    "goods.lede": "느림보 가족과 유미를 스티커, 머그, 티셔츠로. 해외 샵에서 주문을 받고 있습니다.",
    "goods.spreadshop": "글로벌 · 디자인 등록 중",
    "goods.zazzle": "글로벌 · 티셔츠·머그·스티커 11종",
    "goods.gumroad": "디지털 · 스티커 22종 + 아트프린트 4종",
    "goods.soon": "준비 중",
    "goods.open": "열림",
    "goods.note": "실물 굿즈는 주문 후 제작되는 POD 방식이고, 디지털 상품은 결제 후 바로 내려받습니다. 배송과 교환은 각 샵의 정책을 따릅니다.",
    "goods.shelf.title": "지금 주문할 수 있는 굿즈",
    "goods.shelf.note": "Zazzle에서 바로 받습니다. 주문 후 제작되어 배송됩니다.",
    "goods.c1.name": "번개치는 유미",
    "goods.c2.name": "라면 먹고 갈래",
    "goods.c3.name": "대박 고양이",
    "goods.c4.name": "멍~ 고양이",
    "goods.c5.name": "크리스마스 유미",
    "goods.c6.name": "공룡 슬로스 여울이",

    "news.eyebrow": "NEWS & LINKS",
    "news.title": "소식",
    "news.n1.title": "『브레인 프린시펄』 새 표지 공개",
    "news.n1.desc": "동명 도서와의 혼동을 피하기 위해 제목과 표지를 새로 준비했습니다. 교보문고 퍼플의 기존 판본은 『브레인 풀악셀』로 계속 판매합니다.",
    "news.n2.title": "2027 대롱툰 가족 달력",
    "news.n2.desc": "가족의 12달을 담은 2027 달력이 나왔습니다. 인쇄용 A4와 GoodNotes용 PDF로 만나보세요.",
    "news.n3.title": "공룡박사 3권, 부크크 입점",
    "news.n3.desc": "파키케팔로사우루스와 안킬로사우루스 편이 부크크 전자책으로 서점에 올랐습니다.",
    "news.n4.title": "『브레인 풀악셀 1』, 교보문고 주간베스트 POD 7위",
    "news.n4.desc": "교보문고 주간베스트에서 POD 7위, 취미·실용·스포츠 분야 1위에 올랐습니다. 꾸준히 찾아 주신 덕분입니다.",
    "news.n5.title": "3D 공간퍼즐 신간 2종, 곧 출간",
    "news.n5.desc": "『브레인 풀악셀 III : 3D 공간도형문제』는 교보문고 퍼플 검수 중이고, 『브레인 프린시펄 3』은 12월 7일 부크크에 등록합니다. 책장에 미리 올려 두었습니다.",
    "news.n6.title": "공룡박사 4·5·6권, 부크크 입점",
    "news.n6.desc": "스테고·벨로키랍토르·파라사우롤로푸스 편이 부크크 전자책으로 서점에 올랐고, 예스24로도 유통됩니다. 7~11권은 순서대로 이어집니다.",
    "news.n7.title": "컬러링북 두 권, 책장에 올랐습니다",
    "news.n7.desc": "『무지개 비가 내려요 : 네 가지 비 이야기』와 『똑! 대롱이의 나무집 수리 대소동』을 교보문고 퍼플과 부크크에 신청했습니다. 종이책 심사를 기다리는 동안 PDF판은 Gumroad에서 바로 받으실 수 있습니다.",
    "news.n8.title": "『호호! 대롱이의 산타 대소동』, 책장에 올랐습니다",
    "news.n8.desc": "산타가 감기에 걸린 크리스마스 이브, 대롱이·유미·티노가 썰매를 이어받는 36컷 무언극 컬러링북입니다. 교보문고 퍼플 신청을 마쳤고 부크크는 12월 9일 제출합니다. PDF판은 Gumroad에서 바로 받으실 수 있습니다.",
    "news.read": "자세히 읽기",
    "channel.eyebrow": "CONTACT",
    "channel.title": "작품 문의와 협업",
    "channel.desc": "원서·번역·굿즈 협업, 인터뷰, 도서 관련 문의를 받습니다.",

    "nav.guides": "퍼즐 공략",

    "guides.eyebrow": "PUZZLE GUIDES",
    "guides.title": "<b>막</b>혔을 때 <b>펴</b> <b>보</b>는 <b>공</b>략",
    "guides.lede": "노노그램과 스도쿠, 그리고 처음 잡는 2×2·3×3 큐브까지. 순서대로 따라 하면 다음 수가 보이는 다섯 편의 글입니다.",
    "guides.cta": "퍼즐 요청하기",
    "guides.toc": "목차",
    "guides.tocPuzzle": "퍼즐",
    "guides.tocCube": "큐브",
    "guides.tocNote": "글은 위에서부터 읽어도 되고, 막힌 단계만 펼쳐 봐도 됩니다.",
    "g1.toc": "노노그램 기초: 겹치는 칸 3단계",
    "g1.tocMeta": "노노그램 · 5분",
    "g1.tag": "노노그램",
    "g1.level": "입문",
    "g1.title": "노노그램(네모로직) 기초 공략: 겹치는 칸부터 확정하는 3단계",
    "g1.meta1": "읽는 시간 5분",
    "g1.meta2": "5×5 예제",
    "g2.toc": "스도쿠 실전: 히든 싱글과 페어",
    "g2.tocMeta": "스도쿠 · 6분",
    "g2.tag": "스도쿠",
    "g2.level": "중급",
    "g2.title": "스도쿠 막혔을 때 바로 쓰는 실전 테크닉: 히든 싱글과 페어 찾기",
    "g2.meta1": "읽는 시간 6분",
    "g2.meta2": "후보 표기 예시",
    "g3.toc": "아이·시니어와 함께 풀기",
    "g3.tocMeta": "함께 풀기 · 5분",
    "g3.tag": "함께 풀기",
    "g3.level": "입문",
    "g3.title": "아이·시니어와 함께 즐기는 스도쿠: 난이도 고르는 법과 두뇌 워밍업 팁",
    "g3.meta1": "읽는 시간 5분",
    "g3.meta2": "난이도 기준",
    "gc2.toc": "2×2로 감 잡기",
    "gc2.tocMeta": "큐브 입문 · 12분",
    "gc2.tag": "큐브",
    "gc2.level": "왕초보",
    "gc2.title": "2×2 큐브로 감 잡기: 트위스트 하나로 첫 큐브 완성",
    "gc2.meta1": "읽는 시간 12분",
    "gc2.meta2": "공식 1개",
    "gc3.toc": "3×3 초급 완주",
    "gc3.tocMeta": "큐브 초급 · 20분",
    "gc3.tag": "큐브",
    "gc3.level": "초급",
    "gc3.title": "3×3 큐브 초급 완주: 2×2에서 익힌 트위스트로 7단계",
    "gc3.meta1": "읽는 시간 20분",
    "gc3.meta2": "공식 7개",

    "rq.eyebrow": "PUZZLE REQUEST",
    "rq.title": "다음 퍼즐은 무엇이면 좋을까요",
    "rq.lede": "지금 이 사이트에는 노노그램과 미니 스도쿠가 있습니다. 그 밖에 좋아하는 퍼즐이 있다면 알려 주세요. 스도쿠나 노노그램이 아니어도 됩니다. 카쿠로, 슬리더링크, 다리잇기(하시), 시카쿠처럼 아직 없는 퍼즐도 이름만 적어 주시면 찾아보고 다음 책이나 오늘의 퍼즐로 만들어 보겠습니다.",
    "rq.step1": "원하는 퍼즐을 고르거나, 새 퍼즐 이름을 직접 적어 주세요. 여러 개도 좋습니다.",
    "rq.step2": "난이도와 함께 풀 사람을 알려 주시면 문제를 고르기 쉽습니다.",
    "rq.step3": "규칙을 몰라도 괜찮습니다. 본 적 있는 이름이나 참고 링크만 있어도 됩니다.",
    "rq.mailLead": "메일로도 받습니다.",

    "form.name": "이름 또는 닉네임",
    "form.optional": "선택",
    "form.optional2": "선택 · 직접 입력",
    "form.namePh": "예: 여울 아빠",
    "form.types": "어떤 퍼즐을 원하시나요?",
    "form.multi": "복수 선택",
    "form.typesHelp": "목록에 없어도 괜찮습니다. 아래에 이름을 적어 주세요.",
    "form.newName": "새 퍼즐 이름",
    "form.newNamePh": "예: 별잇기, 숫자 미로, 회사에서 본 퍼즐",
    "form.rules": "규칙이나 원하는 점",
    "form.rulesPh": "규칙을 몰라도 괜찮습니다. 어떤 퍼즐인지, 어디서 봤는지, 어떤 점이 재미있었는지 적어 주세요.",
    "form.difficulty": "난이도",
    "form.audience": "함께 풀 사람",
    "form.link": "참고 링크",
    "form.linkPh": "https://",
    "form.comment": "하고 싶은 말",
    "form.commentPh": "예: 큰 글자로 만들어 주세요.",
    "form.submit": "메일로 요청 보내기",
    "form.note": "버튼을 누르면 메일 앱이 열리고 내용이 채워집니다. 확인한 뒤 보내 주세요.",
    "form.noteMail": "메일 앱이 없다면",
    "form.noteMail2": "으로 직접 보내 주세요.",
    "form.type.sudoku": "스도쿠",
    "form.type.nonogram": "노노그램",
    "form.type.maze": "미로",
    "form.type.word": "단어찾기",
    "form.type.kakuro": "카쿠로",
    "form.type.slitherlink": "슬리더링크",
    "form.type.hashi": "다리잇기",
    "form.type.shikaku": "시카쿠",
    "form.type.new": "새 퍼즐 제안",
    "form.diff.any": "상관없음",
    "form.diff.intro": "입문 (4×4·5×5)",
    "form.diff.easy": "쉬움",
    "form.diff.normal": "보통",
    "form.diff.hard": "어려움",
    "form.aud.any": "상관없음",
    "form.aud.me": "나 혼자",
    "form.aud.child": "아이와 함께",
    "form.aud.senior": "부모님·어르신과",
    "form.aud.group": "수업·단체",
    "form.error": "퍼즐 종류를 하나 골라 주시거나, 새 퍼즐 이름·규칙을 적어 주세요.",
    "form.errorNew": "새 퍼즐을 제안하시려면 이름이나 규칙을 함께 적어 주세요.",
    "form.opening": "메일 앱을 엽니다. 내용을 확인하고 보내 주세요.",
    "form.subject": "퍼즐 요청",
    "form.mail.name": "보낸 사람",
    "form.mail.types": "원하는 퍼즐",
    "form.mail.newName": "새 퍼즐 이름",
    "form.mail.rules": "규칙·요청",
    "form.mail.difficulty": "난이도",
    "form.mail.audience": "함께 풀 사람",
    "form.mail.link": "참고 링크",
    "form.mail.comment": "하고 싶은 말",

    "channel.request": "퍼즐 요청하기 →",

    "cm.eyebrow": "READERS' NOTE",
    "cm.title": "독자 한마디",
    "cm.lede": "닉네임만 적으면 로그인 없이 남길 수 있습니다. 책 이야기, 퍼즐 후기, 오탈자 제보 모두 환영합니다.",
    "cm.listTitle": "남겨 주신 한마디",
    "cm.nick": "닉네임",
    "cm.nickOpt": "선택 · 비우면 익명 독자",
    "cm.nickPh": "예: 여울 아빠",
    "cm.body": "한마디",
    "cm.bodyOpt": "필수",
    "cm.bodyPh": "책이나 퍼즐 이야기를 남겨 주세요. 오탈자 제보도 고맙습니다.",
    "cm.help": "한 사람이 15초에 한 번까지 남길 수 있습니다.",
    "cm.submit": "한마디 남기기",
    "cm.privacy": "닉네임과 내용만 저장하고 그 밖의 개인정보는 받지 않습니다. 광고나 비방 글은 미리 알리지 않고 지울 수 있습니다.",

    "footer.note": "퍼즐과 그림을 천천히, 오래. 댓글에는 닉네임과 내용만 저장하고, 그 밖의 개인정보는 수집하지 않습니다.",
    "meta.title": "느린연필 · 대롱툰 — SlowPencil & Daelongtoon",
    "meta.desc": "퍼즐북과 그림책을 만드는 느린연필, 캐릭터와 이야기를 그리는 대롱툰. 오늘의 미니 퍼즐과 책, 굿즈를 만나보세요.",
    "aria.nono": "5 × 5 노노그램",
    "aria.sudoku": "4 × 4 스도쿠",
    "aria.menu": "메뉴 열기",
    "aria.lang": "언어 선택"
  },

  en: {
    "nav.play": "Today's puzzle",
    "nav.books": "Books",
    "nav.goods": "Goods",
    "nav.cafe": "Online cafe",
    "nav.news": "News",
    "nav.comments": "Notes",
    "nav.cta": "Browse books",

    "cafe.eyebrow": "ONLINE CAFE · 3D",
    "cafe.title": "The SlowPencil online cafe is open.",
    "cafe.body": "Type a nickname and walk into the 3D hall, terrace and upstairs balcony. Order a drink, take a seat and listen to the BGM.",
    "cafe.cta": "Enter the cafe",

    "hero.eyebrow": "SLOWPENCIL × DAELONGTOON",
    "hero.title1": "Drawn slowly,",
    "hero.title2": "kept for years",
    "hero.lede": "SlowPencil wakes up the mind with puzzles; Daelongtoon draws the heart with stories. One puzzle today, one scene tomorrow.",
    "hero.ctaPlay": "Play today's puzzle",
    "hero.ctaBooks": "Browse the books",
    "hero.note": "A new 5×5 nonogram and 4×4 sudoku every day — no install, just click.",

    "about.eyebrow": "THE STUDIO",
    "about.title": "Two hands, one workshop",
    "about.lede": "One makes the puzzles; the other draws the pictures. We would rather make something that lasts than something fast.",
    "about.sp.tag": "Puzzles · Brain workout",
    "about.sp.desc": "Large type, generous margins, verified answers. A calm daily set for grandparents and first-timers.",
    "about.sp.li1": "Nine puzzle types · one set a day",
    "about.sp.li2": "Sudoku from 4×4 to 9×9",
    "about.sp.li3": "Every answer checked by hand",
    "about.dt.tag": "Picture books · Characters",
    "about.dt.desc": "A slow-moving family, a dinosaur-obsessed kid, and a white cat named Yumi. Picture books and coloring with the warmth of hand-drawn lines.",
    "about.dt.li1": "How to Become a Dinosaur Expert 1–11",
    "about.dt.li2": "Cozy Korea coloring, five cities",
    "about.dt.li3": "Daelongtoon & Yumi digital stickers",

    "reband.eyebrow": "NOTICE",
    "reband.title": "Brain Full Accel becomes Brain Principle.",
    "reband.body": "The Korean edition of Brain Full Accel (Vol. 1–2) remains available on Kyobo Book Centre Purple, while Bookk and new channels carry Brain Principle.",
    "reband.link": "Buy Brain Full Accel on Kyobo",

    "play.eyebrow": "DAILY PUZZLE",
    "play.title": "Today's puzzle",
    "play.lede": "Two small puzzles that change every day. Solve today's, and follow it into a book if you like.",
    "play.today": "Today's puzzle",

    "ad.label": "AD SPACE",
    "ad.title": "Your ad goes right here",
    "ad.desc": "A quiet, reader-friendly spot between our daily puzzles and guides.",
    "ad.cta": "Inquire (realslowpencil@gmail.com)",

    "nono.title": "Mini nonogram",
    "nono.desc": "Each number is the length of a run of filled squares in that row or column. Fill them in order.",
    "nono.hint": "Click to fill · right-click or long-press to mark empty",
    "nono.ctaLabel": "Enjoyed this one?",
    "nono.cta": "See Brain Principle 1 →",
    "sudoku.title": "Mini sudoku",
    "sudoku.desc": "Each row, column, and 2×2 box holds 1 to 4 exactly once.",
    "sudoku.hint": "Pick a cell, then a number. Keys 1–4 work; 0 erases.",
    "sudoku.erase": "Erase",
    "sudoku.ctaLabel": "Enjoyed this one?",
    "sudoku.cta": "See Large Print Sudoku →",
    "game.check": "Check answer",
    "game.reset": "Reset",

    "nono.result.empty": "Nothing filled in yet. Match the numbers in each row and column.",
    "nono.result.wrong": "Not quite. Check the filled squares against the clues again.",
    "nono.result.clear": "Correct. Today's nonogram is clear.",
    "sudoku.result.empty": "Some cells are still empty.",
    "sudoku.result.wrong": "There is a duplicate or a wrong number.",
    "sudoku.result.clear": "Correct. Today's sudoku is clear.",

    "books.eyebrow": "THE SHELF",
    "books.title": "Books to keep",
    "books.lede": "Puzzles, picture books, coloring, and a calendar. Take your time.",
    "books.empty": "Books for this shelf are on the way.",
    "filter.all": "All",
    "filter.puzzle": "Puzzles & Sudoku",
    "filter.dino": "Dinosaur",
    "filter.color": "Coloring & English",
    "filter.coming": "Coming soon",
    "tag.puzzle": "Puzzle",
    "tag.dino": "Dinosaurs",
    "tag.color": "Coloring",
    "tag.en": "English",
    "tag.calendar": "Calendar",
    "tag.soon": "Coming soon",

    "b1.title": "Brain Principle 1",
    "b1.sub": "Brain Principle Vol. 1",
    "b1.desc": "Nine puzzle types, one set a day, fifty days.",
    "b1.note": "Sold on Kyobo Book Centre Purple as Brain Full Accel 1.",
    "b2.title": "Brain Principle 2",
    "b2.sub": "Brain Principle Vol. 2",
    "b2.desc": "Days 51–100. The second fifty days, same rhythm.",
    "b2.note": "Sold on Kyobo Book Centre Purple as Brain Full Accel 2.",
    "b3.title": "Large Print Sudoku",
    "b3.sub": "90 puzzles · 4×4 to 9×9",
    "b3.desc": "90 puzzles from 4×4 to 9×9, with large type and room to write.",
    "b3.note": "Under review for Kyobo Book Centre Purple",
    "b4.title": "Cat Sudoku",
    "b4.sub": "50 puzzles · 6×6 to 10×10",
    "b4.desc": "A cat in every color region. 50 puzzles from 6×6 to 10×10.",
    "b4.note": "Under review for Kyobo Book Centre Purple",
    "b5.title": "How to Become a Dinosaur Expert 1",
    "b5.sub": "Tyrannosaurus & Triceratops",
    "b5.desc": "A dinosaur picture book to read together. This volume stars Tyrannosaurus and Triceratops.",
    "b6.title": "How to Become a Dinosaur Expert 2",
    "b6.sub": "Brachiosaurus & Pteranodon",
    "b6.desc": "The long-necked Brachiosaurus and the flying Pteranodon, in the second volume.",
    "b7.title": "How to Become a Dinosaur Expert 3",
    "b7.sub": "Pachycephalosaurus & Ankylosaurus",
    "b7.desc": "A hard head and a club tail: the dinosaurs that carried their own armor.",
    "b8.title": "Cozy Seoul",
    "b8.sub": "Bold & Easy Coloring Book",
    "b8.desc": "Seoul's alleys and everyday life in bold, easy lines.",
    "b9.title": "Cozy Gangwon",
    "b9.sub": "Bold & Easy Coloring Book",
    "b9.desc": "The mountains, seas, and lakes of Gangwon.",
    "b10.title": "Cozy Jeonju",
    "b10.sub": "Bold & Easy Coloring Book",
    "b10.desc": "Hanok, food, and a slow afternoon in Jeonju.",
    "b11.title": "Cozy Jeju",
    "b11.sub": "Bold & Easy Coloring Book",
    "b11.desc": "Scenes from the island: sea, stone walls, and a slow day.",
    "b12.title": "Large Print Easy Sudoku",
    "b12.sub": "For Seniors",
    "b12.desc": "90 puzzles from 4×4 to 9×9, with large print for seniors.",
    "b13.title": "2027 Daelongtoon Family Calendar",
    "b13.sub": "Daelongtoon Family Calendar",
    "b13.desc": "Twelve months with the family. A4 print and GoodNotes editions.",
    "b14.title": "Brain Full Accel Vol. 1",
    "b14.sub": "English edition · Days 1–50",
    "b14.desc": "The English edition of the daily puzzle workout: nine puzzle types, one set a day, fifty days.",
    "b14.note": "The English edition keeps the Brain Full Accel title.",
    "b15.title": "Brain Full Accel Vol. 2",
    "b15.sub": "English edition · Days 51–100",
    "b15.desc": "The second fifty days of the English edition, in the same rhythm.",
    "b15.note": "The English edition keeps the Brain Full Accel title.",
    "b16.title": "Cozy Busan",
    "b16.sub": "Bold & Easy Coloring Book",
    "b16.desc": "Busan's coast, bridges, and everyday life in bold, easy lines.",

    "b17.title": "Brain Full Accel III",
    "b17.sub": "3D Geometric & Spatial Problems",
    "b17.desc": "3D puzzles that push past the limits of space. One set a day, 100 solid-geometry and spatial puzzles.",
    "b17.wait": "Under review at Kyobo Purple",
    "b17.note": "Coming to Kyobo Book Centre Purple once the review is complete.",
    "b18.title": "Brain Principle 3",
    "b18.sub": "3D solid & spatial puzzles",
    "b18.desc": "The science of puzzles that breaks limits: 100 solid-geometry and spatial puzzles in one book.",
    "b18.wait": "Bookk listing on 7 December",
    "b18.note": "The same book continues on Bookk as Brain Principle 3.",
    "b19.title": "How to Become a Dinosaur Expert 4",
    "b19.sub": "Stegosaurus & Spinosaurus",
    "b19.desc": "Back plates and a sail: the plant-eating giant Stegosaurus and the riverside hunter Spinosaurus.",
    "b19.note": "Also distributed to Yes24 and other outside bookstores.",
    "b20.title": "How to Become a Dinosaur Expert 5",
    "b20.sub": "Velociraptor & Therizinosaurus",
    "b20.desc": "A claw that only unfolds to hunt, and long fingers that pulled down branches: speed and strength.",
    "b20.note": "Also distributed to Yes24 and other outside bookstores.",
    "b21.title": "How to Become a Dinosaur Expert 6",
    "b21.sub": "Parasaurolophus & Dilophosaurus",
    "b21.desc": "A long tube and two crests: the dinosaurs that led their herds with sound.",
    "b21.note": "Also distributed to Yes24 and other outside bookstores.",
    "b22.title": "How to Become a Dinosaur Expert 7",
    "b22.sub": "Iguanodon & Mosasaurus",
    "b22.desc": "A thumb spike and the king of the sea: a dinosaur of the land and a reptile of the water.",
    "b22.wait": "In review at Bookk",
    "b22.note": "Will be sold as a Bookk e-book once it is listed.",
    "b23.title": "How to Become a Dinosaur Expert 8",
    "b23.sub": "Apatosaurus & Carnotaurus",
    "b23.desc": "The long-necked giant and the horned hunter: two masters of the open plain.",
    "b23.wait": "Coming to Bookk",
    "b23.note": "Listed in order after volume 7 clears review.",
    "b24.title": "How to Become a Dinosaur Expert 9",
    "b24.sub": "Allosaurus & Oviraptor",
    "b24.desc": "The Jurassic hunter and the small dinosaur wrongly accused of stealing eggs.",
    "b24.wait": "Coming to Bookk",
    "b24.note": "Listed in order after volume 7 clears review.",
    "b25.title": "How to Become a Dinosaur Expert 10",
    "b25.sub": "Maiasaura & Diplodocus",
    "b25.desc": "The mother dinosaur that raised her young and the long-necked giant: family and herd.",
    "b25.wait": "Coming to Bookk",
    "b25.note": "Listed in order after volume 7 clears review.",
    "b26.title": "How to Become a Dinosaur Expert 11",
    "b26.sub": "Plesiosaurus & Megalosaurus",
    "b26.desc": "The long-necked sea reptile and the great riverside predator close the eleven-volume series.",
    "b26.wait": "Coming to Bookk",
    "b26.note": "Listed in order after volume 7 clears review.",
    "b27.title": "Rainbow Rain",
    "b27.sub": "Four rain stories · Coloring book",
    "b27.desc": "A father and his child follow four rains, one story at a time. Forty full-page line drawings to color, ten for each story.",
    "b27.wait": "Kyobo · Bookk review",
    "b27.note": "The Bookk edition is 13,900 won and also under review. The printable PDF is on Gumroad now.",
    "b28.title": "Ttok! Daelong's Treehouse Repair Chaos",
    "b28.sub": "A 36-panel wordless story",
    "b28.desc": "When the treehouse springs a leak, three friends set out with tape, balloons and increasingly bold ideas. Thirty-six panels tell the story without a word.",
    "b28.wait": "Kyobo · Bookk review",
    "b28.note": "The Bookk edition is 8,900 won and also under review. The printable PDF is on Gumroad now.",
    "b29.title": "Ho Ho! Daelong's Santa Chaos",
    "b29.sub": "A wordless Christmas coloring book · 36 panels",
    "b29.desc": "Santa has caught a cold on Christmas Eve, so Daelong, Yumi and Tino take over the sleigh and head into the night sky. Thirty-six panels tell the story without a word.",
    "b29.wait": "Kyobo in review · Bookk 12/9",
    "b29.note": "The Kyobo Purple edition is submitted and the Bookk edition follows on December 9. The printable PDF is on Gumroad now.",

    "goods.eyebrow": "DAELONGTOON GOODS",
    "goods.title": "Daelongtoon, out of the book",
    "goods.lede": "The slow family and Yumi on stickers, mugs, and shirts, printed to order.",
    "goods.spreadshop": "Global · designs being added",
    "goods.zazzle": "Global · 11 tees, mugs and stickers",
    "goods.gumroad": "Digital · 22 stickers + 4 art prints",
    "goods.soon": "Soon",
    "goods.open": "Open",
    "goods.note": "Physical goods are made to order (POD); digital items download instantly. Shipping and returns follow each shop's policy.",
    "goods.shelf.title": "Shop the goods",
    "goods.shelf.note": "Order straight from Zazzle. Every piece is printed to order.",
    "goods.c1.name": "Yumi the Thunder Goddess",
    "goods.c2.name": "Ramyeon & Chill",
    "goods.c3.name": "Daebak Cat",
    "goods.c4.name": "Meong Cat",
    "goods.c5.name": "Meowy Christmas Yumi",
    "goods.c6.name": "Dino Sloth Yeoul",

    "news.eyebrow": "NEWS & LINKS",
    "news.title": "News",
    "news.n1.title": "A new cover for Brain Principle",
    "news.n1.desc": "We prepared a new title and cover to avoid confusion with a similarly titled book. The existing Kyobo Book Centre Purple edition continues as Brain Full Accel.",
    "news.n2.title": "2027 Daelongtoon family calendar",
    "news.n2.desc": "A 2027 calendar with twelve months of the family. Available as an A4 print and a GoodNotes file.",
    "news.n3.title": "Dinosaur Expert 3 arrives on Bookk",
    "news.n3.desc": "The Pachycephalosaurus and Ankylosaurus volume is now on Bookk as an e-book.",
    "news.n4.title": "Brain Full Accel 1 reaches No. 7 on the Kyobo weekly POD chart",
    "news.n4.desc": "It reached No. 7 in the Kyobo Book Centre weekly bestsellers for print-on-demand titles and No. 1 in Hobbies, Practical and Sports. Thank you for finding it.",
    "news.n5.title": "Two new 3D spatial puzzle books on the way",
    "news.n5.desc": "Brain Full Accel III is under review at Kyobo Book Centre Purple, and Brain Principle 3 is listed on Bookk on 7 December. Both are already on the shelf.",
    "news.n6.title": "Dinosaur Expert 4, 5 and 6 arrive on Bookk",
    "news.n6.desc": "The Stegosaurus, Velociraptor and Parasaurolophus volumes are on Bookk as e-books and are also distributed to Yes24. Volumes 7 to 11 follow in order.",
    "news.n7.title": "Two coloring books join the shelf",
    "news.n7.desc": "Rainbow Rain and Ttok! Daelong's Treehouse Repair Chaos have been submitted to Kyobo Book Centre Purple and Bookk. While the paper editions wait for review, the printable PDFs are available on Gumroad.",
    "news.n8.title": "Ho Ho! Daelong's Santa Chaos joins the shelf",
    "news.n8.desc": "A 36-panel wordless coloring book in which Daelong, Yumi and Tino take over Santa's sleigh on Christmas Eve. The Kyobo Purple edition is submitted, Bookk follows on December 9, and the PDF is on Gumroad now.",
    "news.read": "Read more",
    "channel.eyebrow": "CONTACT",
    "channel.title": "Work enquiries & collaborations",
    "channel.desc": "Rights, translation, goods collaborations, interviews, and book enquiries.",
    "nav.guides": "Guides",

    "guides.eyebrow": "PUZZLE GUIDES",
    "guides.title": "Guides for when you're <b>stuck</b>",
    "guides.lede": "Nonograms, sudoku, and a first 2×2 and 3×3 cube. Five walk-throughs that show the next move.",
    "guides.cta": "Request a puzzle",
    "guides.toc": "Contents",
    "guides.tocPuzzle": "Puzzles",
    "guides.tocCube": "Cube",
    "guides.tocNote": "Read from the top, or open only the step you are stuck on.",
    "g1.toc": "Nonogram basics: three overlap steps",
    "g1.tocMeta": "Nonogram · 5 min",
    "g1.tag": "Nonogram",
    "g1.level": "Beginner",
    "g1.title": "Nonogram basics: fix the overlapping cells in three steps",
    "g1.meta1": "5 min read",
    "g1.meta2": "5×5 example",
    "g2.toc": "Sudoku: hidden singles and pairs",
    "g2.tocMeta": "Sudoku · 6 min",
    "g2.tag": "Sudoku",
    "g2.level": "Intermediate",
    "g2.title": "Stuck in sudoku? Hidden singles and pairs you can use right away",
    "g2.meta1": "6 min read",
    "g2.meta2": "Candidate example",
    "g3.toc": "Solving with children and seniors",
    "g3.tocMeta": "Together · 5 min",
    "g3.tag": "Together",
    "g3.level": "Beginner",
    "g3.title": "Sudoku with children and older adults: choosing a level and a five-minute warm-up",
    "g3.meta1": "5 min read",
    "g3.meta2": "Level guide",
    "gc2.toc": "Start with the 2×2",
    "gc2.tocMeta": "Cube intro · 12 min",
    "gc2.tag": "Cube",
    "gc2.level": "First cube",
    "gc2.title": "Start with the 2×2: your first cube with one trigger",
    "gc2.meta1": "12 min read",
    "gc2.meta2": "One algorithm",
    "gc3.toc": "Finish the 3×3",
    "gc3.tocMeta": "Cube beginner · 20 min",
    "gc3.tag": "Cube",
    "gc3.level": "Beginner",
    "gc3.title": "Finish the 3×3 in seven steps, using the 2×2 trigger",
    "gc3.meta1": "20 min read",
    "gc3.meta2": "Seven algorithms",

    "rq.eyebrow": "PUZZLE REQUEST",
    "rq.title": "What should the next puzzle be?",
    "rq.lede": "The site has nonograms and a mini sudoku. If there is a puzzle you like that is not here, tell us. It does not have to be sudoku or a nonogram: kakuro, slitherlink, hashi, shikaku, or something we have never made. A name is enough for us to look it up and try it in the next book or daily puzzle.",
    "rq.step1": "Choose a puzzle, or write the name of a new one yourself. Several are fine.",
    "rq.step2": "Telling us the level and who will solve it helps us pick a puzzle.",
    "rq.step3": "You do not need the rules. A name you have seen, or a link, is enough.",
    "rq.mailLead": "You can also write to",

    "form.name": "Name or nickname",
    "form.optional": "optional",
    "form.optional2": "optional · your own words",
    "form.namePh": "e.g. Yeoul's dad",
    "form.types": "Which puzzles would you like?",
    "form.multi": "choose any",
    "form.typesHelp": "Not on the list? Write its name below.",
    "form.newName": "New puzzle name",
    "form.newNamePh": "e.g. star link, number maze, a puzzle from work",
    "form.rules": "Rules or what you would like",
    "form.rulesPh": "You do not need the rules. Tell us what the puzzle is, where you saw it, and what was fun about it.",
    "form.difficulty": "Level",
    "form.audience": "Who will solve it",
    "form.link": "Reference link",
    "form.linkPh": "https://",
    "form.comment": "Anything else",
    "form.commentPh": "e.g. please use large print.",
    "form.submit": "Send the request by email",
    "form.note": "The button opens your mail app with the message filled in. Check it, then send.",
    "form.noteMail": "No mail app? Write to",
    "form.noteMail2": "directly.",
    "form.type.sudoku": "Sudoku",
    "form.type.nonogram": "Nonogram",
    "form.type.maze": "Maze",
    "form.type.word": "Word search",
    "form.type.kakuro": "Kakuro",
    "form.type.slitherlink": "Slitherlink",
    "form.type.hashi": "Hashi",
    "form.type.shikaku": "Shikaku",
    "form.type.new": "Suggest a new puzzle",
    "form.diff.any": "Any",
    "form.diff.intro": "Intro (4×4·5×5)",
    "form.diff.easy": "Easy",
    "form.diff.normal": "Normal",
    "form.diff.hard": "Hard",
    "form.aud.any": "Any",
    "form.aud.me": "Just me",
    "form.aud.child": "With a child",
    "form.aud.senior": "With a parent",
    "form.aud.group": "Class or group",
    "form.error": "Choose at least one puzzle, or write a name or rules for a new one.",
    "form.errorNew": "To suggest a new puzzle, add its name or rules.",
    "form.opening": "Opening your mail app. Check the message and send it.",
    "form.subject": "Puzzle request",
    "form.mail.name": "From",
    "form.mail.types": "Puzzles",
    "form.mail.newName": "New puzzle name",
    "form.mail.rules": "Rules / request",
    "form.mail.difficulty": "Level",
    "form.mail.audience": "Who will solve it",
    "form.mail.link": "Reference link",
    "form.mail.comment": "Anything else",

    "channel.request": "Request a puzzle →",

    "cm.eyebrow": "READERS' NOTE",
    "cm.title": "Readers' notes",
    "cm.lede": "Leave a note with just a nickname, no sign-in needed. Book talk, puzzle feedback, and typo reports are all welcome.",
    "cm.listTitle": "Notes from readers",
    "cm.nick": "Nickname",
    "cm.nickOpt": "Optional · blank leaves you anonymous",
    "cm.nickPh": "e.g. Yewool's dad",
    "cm.body": "Your note",
    "cm.bodyOpt": "Required",
    "cm.bodyPh": "Tell us about a book or puzzle. Typo reports are welcome too.",
    "cm.help": "One note per person every 15 seconds.",
    "cm.submit": "Post your note",
    "cm.privacy": "Only the nickname and the note are stored; no other personal information is collected. Adverts and abusive notes may be removed without notice.",

    "footer.note": "Puzzles and pictures, slowly and for a long time. Comments store only a nickname and the message; no other personal information is collected.",
    "meta.title": "SlowPencil & Daelongtoon — 느린연필 · 대롱툰",
    "meta.desc": "SlowPencil makes puzzle books; Daelongtoon draws characters and stories. Play today's mini puzzle and browse the books.",
    "aria.nono": "5 × 5 nonogram",
    "aria.sudoku": "4 × 4 sudoku",
    "aria.menu": "Open menu",
    "aria.lang": "Language"
  }
};

/* ---------- language ---------- */

const LANG_KEY = "rsp-lang";
let lang = "ko";
try { lang = localStorage.getItem(LANG_KEY) || "ko"; } catch (e) { lang = "ko"; }
if (!I18N[lang]) lang = "ko";

const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
const playDateEl = document.getElementById("playDate");
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

function formatKrw(value) {
  const n = Number(value);
  return lang === "ko"
    ? new Intl.NumberFormat("ko-KR").format(n) + "원"
    : "₩" + new Intl.NumberFormat("en-US").format(n);
}

function todayLabel() {
  const d = new Date();
  const locale = lang === "ko" ? "ko-KR" : "en-US";
  return new Intl.DateTimeFormat(locale, { month: "long", day: "numeric", weekday: "long" }).format(d);
}

function applyLanguage(next) {
  lang = I18N[next] ? next : "ko";
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  i18nNodes.forEach((el) => {
    const key = el.dataset.i18n;
    const value = I18N[lang][key];
    if (typeof value === "string") el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const value = I18N[lang][el.dataset.i18nHtml];
    if (typeof value === "string") el.innerHTML = value;
  });

  document.querySelectorAll("[data-krw]").forEach((el) => {
    el.textContent = formatKrw(el.dataset.krw);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  document.title = I18N[lang]["meta.title"];
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", I18N[lang]["meta.desc"]);

  document.getElementById("nonoGrid").setAttribute("aria-label", I18N[lang]["aria.nono"]);
  document.getElementById("sudokuGrid").setAttribute("aria-label", I18N[lang]["aria.sudoku"]);
  document.querySelector(".lang-switch").setAttribute("aria-label", I18N[lang]["aria.lang"]);
  menuToggle.setAttribute("aria-label", I18N[lang]["aria.menu"]);

  document.querySelectorAll("[data-i18n-result]").forEach((el) => {
    el.textContent = I18N[lang][el.dataset.i18nResult] || "";
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const value = I18N[lang][el.dataset.i18nPlaceholder];
    if (typeof value === "string") el.setAttribute("placeholder", value);
  });

  const requestStatus = document.getElementById("rqStatus");
  if (requestStatus && requestStatus.dataset.msg) {
    requestStatus.textContent = I18N[lang][requestStatus.dataset.msg] || "";
  }

  updatePlayDate();
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

  renderNonoLabels();
  renderSudokuLabels();
}

function updatePlayDate() {
  if (!playDateEl) return;
  const n = PUZZLES.nonograms.length ? (dayIndex() % PUZZLES.nonograms.length) + 1 : 1;
  playDateEl.textContent =
    lang === "ko"
      ? `${todayLabel()} · 퍼즐 #${String(n).padStart(2, "0")}`
      : `${todayLabel()} · puzzle #${String(n).padStart(2, "0")}`;
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
});

/* ---------- header, menu, reveal ---------- */

const header = document.getElementById("siteHeader");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

menuToggle.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
});
primaryNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

const revealEls = document.querySelectorAll(
  ".section-head, .about-card, .game, .book-card, .goods-visual, .goods-copy, .news-item, .channel-card, .reband-inner"
);
revealEls.forEach((el) => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- daily puzzle selection ---------- */

function dayIndex() {
  const now = new Date();
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

const nonoPuzzle = PUZZLES.nonograms.length
  ? PUZZLES.nonograms[dayIndex() % PUZZLES.nonograms.length]
  : null;
const sudokuPuzzle = PUZZLES.sudokus.length
  ? PUZZLES.sudokus[dayIndex() % PUZZLES.sudokus.length]
  : null;

const nonoNoEl = document.getElementById("nonoNo");
const sudokuNoEl = document.getElementById("sudokuNo");
if (nonoPuzzle) nonoNoEl.textContent = "#" + String((dayIndex() % PUZZLES.nonograms.length) + 1).padStart(2, "0");
if (sudokuPuzzle) sudokuNoEl.textContent = "#" + String((dayIndex() % PUZZLES.sudokus.length) + 1).padStart(2, "0");

/* ---------- nonogram ---------- */

const nonoGrid = document.getElementById("nonoGrid");
const nonoColClues = document.getElementById("nonoColClues");
const nonoRows = document.getElementById("nonoRows");
const nonoResult = document.getElementById("nonoResult");
const nonoCta = document.getElementById("nonoCta");
const N = 5;

const nonoState = {
  filled: new Set(),
  marked: new Set(),
  solved: false,
};
let suppressClick = false;

function keyOf(r, c) { return r + "," + c; }

function buildNonogram() {
  if (!nonoPuzzle) return;
  nonoColClues.innerHTML = nonoPuzzle.colClues
    .map((cl) => `<div class="nono-col-clue">${(cl.length ? cl : [0]).map((n) => `<span>${n}</span>`).join("")}</div>`)
    .join("");

  nonoRows.innerHTML = nonoPuzzle.rows
    .map((_, r) => {
      const clue = nonoPuzzle.rowClues[r];
      const clueHtml = (clue.length ? clue : [0]).map((n) => `<span>${n}</span>`).join("");
      const cells = Array.from({ length: N }, (_, c) => {
        return `<button type="button" class="nono-cell" data-r="${r}" data-c="${c}" aria-label=""></button>`;
      }).join("");
      return `<div class="nono-row"><div class="nono-clue">${clueHtml}</div>${cells}</div>`;
    })
    .join("");
  renderNonoLabels();
}

function renderNonoLabels() {
  if (!nonoGrid) return;
  nonoGrid.querySelectorAll(".nono-cell").forEach((cell) => {
    const r = Number(cell.dataset.r) + 1;
    const c = Number(cell.dataset.c) + 1;
    cell.setAttribute(
      "aria-label",
      lang === "ko" ? `${r}행 ${c}열` : `Row ${r}, column ${c}`
    );
  });
}

function paintNonoCell(cell) {
  const k = cell.dataset.r + "," + cell.dataset.c;
  cell.classList.toggle("is-on", nonoState.filled.has(k));
  cell.classList.toggle("is-x", nonoState.marked.has(k));
}

function toggleNonoFill(cell) {
  if (nonoState.solved) return;
  const k = cell.dataset.r + "," + cell.dataset.c;
  if (nonoState.filled.has(k)) {
    nonoState.filled.delete(k);
  } else {
    nonoState.marked.delete(k);
    nonoState.filled.add(k);
  }
  clearNonoResult();
  paintNonoCell(cell);
}

function toggleNonoMark(cell) {
  if (nonoState.solved) return;
  const k = cell.dataset.r + "," + cell.dataset.c;
  if (nonoState.marked.has(k)) {
    nonoState.marked.delete(k);
  } else {
    nonoState.filled.delete(k);
    nonoState.marked.add(k);
  }
  clearNonoResult();
  paintNonoCell(cell);
}

function clearNonoResult() {
  nonoResult.textContent = "";
  nonoResult.className = "game-result";
  delete nonoResult.dataset.i18nResult;
}

nonoGrid.addEventListener("click", (e) => {
  const cell = e.target.closest(".nono-cell");
  if (!cell) return;
  if (suppressClick) {
    suppressClick = false;
    return;
  }
  toggleNonoFill(cell);
});

nonoGrid.addEventListener("contextmenu", (e) => {
  const cell = e.target.closest(".nono-cell");
  if (!cell) return;
  e.preventDefault();
  toggleNonoMark(cell);
});

nonoGrid.addEventListener("keydown", (e) => {
  const cell = e.target.closest(".nono-cell");
  if (!cell) return;
  if (e.key === "x" || e.key === "X") {
    e.preventDefault();
    toggleNonoMark(cell);
  }
});

let pressTimer = null;
let pressCell = null;
nonoGrid.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") return;
  const cell = e.target.closest(".nono-cell");
  if (!cell) return;
  pressCell = cell;
  pressTimer = window.setTimeout(() => {
    suppressClick = true;
    toggleNonoMark(cell);
    pressTimer = null;
  }, 480);
});
["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
  nonoGrid.addEventListener(evt, () => {
    if (pressTimer) {
      window.clearTimeout(pressTimer);
      pressTimer = null;
    }
    pressCell = null;
  });
});
nonoGrid.addEventListener("pointermove", (e) => {
  if (!pressCell) return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  if (!el || !el.closest(".nono-cell")) {
    if (pressTimer) {
      window.clearTimeout(pressTimer);
      pressTimer = null;
    }
    pressCell = null;
  }
});

function nonoSolution() {
  const set = new Set();
  if (!nonoPuzzle) return set;
  nonoPuzzle.rows.forEach((mask, r) => {
    for (let c = 0; c < N; c++) {
      if (mask & (1 << (N - 1 - c))) set.add(keyOf(r, c));
    }
  });
  return set;
}

function checkNonogram() {
  if (!nonoPuzzle) return;
  if (!nonoState.filled.size) {
    setNonoResult("nono.result.empty", "bad");
    return;
  }
  const solution = nonoSolution();
  let wrong = 0;
  nonoGrid.querySelectorAll(".nono-cell").forEach((cell) => cell.classList.remove("is-wrong"));
  nonoState.filled.forEach((k) => {
    if (!solution.has(k)) {
      wrong++;
      const [r, c] = k.split(",");
      const cell = nonoGrid.querySelector(`.nono-cell[data-r="${r}"][data-c="${c}"]`);
      if (cell) cell.classList.add("is-wrong");
    }
  });

  if (wrong > 0 || nonoState.filled.size !== solution.size) {
    setNonoResult("nono.result.wrong", "bad");
    window.setTimeout(() => {
      nonoGrid.querySelectorAll(".nono-cell.is-wrong").forEach((cell) => cell.classList.remove("is-wrong"));
    }, 1400);
    return;
  }

  nonoState.solved = true;
  nonoGrid.classList.add("is-solved");
  setNonoResult("nono.result.clear", "good");
  nonoCta.hidden = false;
}

function setNonoResult(key, tone) {
  nonoResult.dataset.i18nResult = key;
  nonoResult.textContent = I18N[lang][key] || "";
  nonoResult.className = "game-result" + (tone ? " is-" + tone : "");
}

function resetNonogram() {
  nonoState.filled.clear();
  nonoState.marked.clear();
  nonoState.solved = false;
  nonoGrid.classList.remove("is-solved");
  nonoGrid.querySelectorAll(".nono-cell").forEach((cell) => {
    cell.classList.remove("is-on", "is-x", "is-wrong");
  });
  nonoCta.hidden = true;
  clearNonoResult();
}

document.getElementById("nonoCheck").addEventListener("click", checkNonogram);
document.getElementById("nonoReset").addEventListener("click", resetNonogram);

/* ---------- sudoku ---------- */

const sudokuGrid = document.getElementById("sudokuGrid");
const sudokuResult = document.getElementById("sudokuResult");
const sudokuCta = document.getElementById("sudokuCta");
const numpad = document.getElementById("numpad");

let sudokuValues = [];
let sudokuSelected = null;
let sudokuSolved = false;

function initSudoku() {
  if (!sudokuPuzzle) return;
  sudokuValues = sudokuPuzzle.givens.map((row) => row.slice());
  sudokuSelected = null;
  sudokuSolved = false;
  sudokuGrid.classList.remove("is-solved");

  let html = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const given = sudokuValues[r][c] !== 0;
      const classes = [
        "sudoku-cell",
        given ? "is-given" : "",
        c === 1 ? "box-r" : "",
        r === 1 ? "box-b" : "",
      ].filter(Boolean).join(" ");
      html += `<button type="button" class="${classes}" data-r="${r}" data-c="${c}" ${given ? 'aria-readonly="true"' : ""}></button>`;
    }
  }
  sudokuGrid.innerHTML = html;
  renderSudokuValues();
  clearSudokuResult();
  sudokuCta.hidden = true;
}

function renderSudokuValues() {
  sudokuGrid.querySelectorAll(".sudoku-cell").forEach((cell) => {
    const r = Number(cell.dataset.r);
    const c = Number(cell.dataset.c);
    const v = sudokuValues[r][c];
    cell.textContent = v ? String(v) : "";
    cell.classList.toggle("is-given", v !== 0 && sudokuPuzzle.givens[r][c] !== 0);
    cell.classList.toggle("is-selected", !!sudokuSelected && sudokuSelected.r === r && sudokuSelected.c === c);
  });
  markConflicts();
}

function renderSudokuLabels() {
  sudokuGrid.querySelectorAll(".sudoku-cell").forEach((cell) => {
    const r = Number(cell.dataset.r) + 1;
    const c = Number(cell.dataset.c) + 1;
    const v = sudokuValues[Number(cell.dataset.r)] ? sudokuValues[Number(cell.dataset.r)][Number(cell.dataset.c)] : 0;
    const base = lang === "ko" ? `${r}행 ${c}열` : `Row ${r}, column ${c}`;
    cell.setAttribute("aria-label", v ? `${base}, ${v}` : base);
  });
}

function selectSudoku(r, c) {
  sudokuSelected = { r, c };
  renderSudokuValues();
  renderSudokuLabels();
}

function setSudokuValue(value) {
  if (!sudokuSelected || sudokuSolved) return;
  const { r, c } = sudokuSelected;
  if (sudokuPuzzle.givens[r][c] !== 0) return;
  sudokuValues[r][c] = value;
  sudokuGrid.classList.remove("is-solved");
  sudokuCta.hidden = true;
  clearSudokuResult();
  renderSudokuValues();
  renderSudokuLabels();
}

function markConflicts() {
  sudokuGrid.querySelectorAll(".sudoku-cell").forEach((cell) => cell.classList.remove("is-conflict", "is-wrong-cell"));
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const v = sudokuValues[r][c];
      if (!v) continue;
      let conflict = false;
      for (let i = 0; i < 4; i++) {
        if (i !== c && sudokuValues[r][i] === v) conflict = true;
        if (i !== r && sudokuValues[i][c] === v) conflict = true;
      }
      const br = Math.floor(r / 2) * 2;
      const bc = Math.floor(c / 2) * 2;
      for (let i = br; i < br + 2; i++) {
        for (let j = bc; j < bc + 2; j++) {
          if ((i !== r || j !== c) && sudokuValues[i][j] === v) conflict = true;
        }
      }
      if (conflict) {
        const cell = sudokuGrid.querySelector(`.sudoku-cell[data-r="${r}"][data-c="${c}"]`);
        if (cell) cell.classList.add("is-conflict");
      }
    }
  }
}

function checkSudoku() {
  if (!sudokuPuzzle) return;
  let empty = 0;
  let wrong = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (!sudokuValues[r][c]) empty++;
      else if (sudokuValues[r][c] !== sudokuPuzzle.solution[r][c]) wrong++;
    }
  }
  if (empty) {
    setSudokuResult("sudoku.result.empty", "bad");
    return;
  }
  if (wrong) {
    setSudokuResult("sudoku.result.wrong", "bad");
    markConflicts();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (sudokuValues[r][c] && sudokuValues[r][c] !== sudokuPuzzle.solution[r][c]) {
          const cell = sudokuGrid.querySelector(`.sudoku-cell[data-r="${r}"][data-c="${c}"]`);
          if (cell) cell.classList.add("is-wrong-cell");
        }
      }
    }
    return;
  }
  sudokuSolved = true;
  sudokuGrid.classList.add("is-solved");
  setSudokuResult("sudoku.result.clear", "good");
  sudokuCta.hidden = false;
}

function setSudokuResult(key, tone) {
  sudokuResult.dataset.i18nResult = key;
  sudokuResult.textContent = I18N[lang][key] || "";
  sudokuResult.className = "game-result" + (tone ? " is-" + tone : "");
}

function clearSudokuResult() {
  sudokuResult.textContent = "";
  sudokuResult.className = "game-result";
  delete sudokuResult.dataset.i18nResult;
}

sudokuGrid.addEventListener("click", (e) => {
  const cell = e.target.closest(".sudoku-cell");
  if (!cell) return;
  selectSudoku(Number(cell.dataset.r), Number(cell.dataset.c));
});

sudokuGrid.addEventListener("keydown", (e) => {
  const cell = e.target.closest(".sudoku-cell");
  if (!cell) return;
  const r = Number(cell.dataset.r);
  const c = Number(cell.dataset.c);
  const moves = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
  if (moves[e.key]) {
    e.preventDefault();
    const [dr, dc] = moves[e.key];
    const nr = (r + dr + 4) % 4;
    const nc = (c + dc + 4) % 4;
    selectSudoku(nr, nc);
    const next = sudokuGrid.querySelector(`.sudoku-cell[data-r="${nr}"][data-c="${nc}"]`);
    if (next) next.focus();
    return;
  }
  if (/^[1-4]$/.test(e.key)) {
    e.preventDefault();
    selectSudoku(r, c);
    setSudokuValue(Number(e.key));
    return;
  }
  if (e.key === "0" || e.key === "Backspace" || e.key === "Delete") {
    e.preventDefault();
    selectSudoku(r, c);
    setSudokuValue(0);
  }
});

numpad.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-num]");
  if (!btn) return;
  setSudokuValue(Number(btn.dataset.num));
});

document.getElementById("sudokuCheck").addEventListener("click", checkSudoku);
document.getElementById("sudokuReset").addEventListener("click", initSudoku);

/* ---------- books filter ---------- */

const filterButtons = Array.from(document.querySelectorAll(".filter"));
const bookCards = Array.from(document.querySelectorAll(".book-card"));
const filterEmpty = document.getElementById("filterEmpty");
let activeFilter = "all";

function applyFilter(filter) {
  activeFilter = filter || "all";
  let shown = 0;
  bookCards.forEach((card) => {
    const show =
      activeFilter === "all" ||
      (activeFilter === "coming"
        ? card.dataset.coming === "true"
        : card.dataset.category === activeFilter);
    card.classList.toggle("is-hidden", !show);
    if (show) shown++;
  });
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === activeFilter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  if (filterEmpty) filterEmpty.hidden = shown !== 0;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

document.querySelectorAll(".game-cta a").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) applyFilter(target.dataset.category || "all");
  });
});

/* ---------- puzzle request form ---------- */

const requestForm = document.getElementById("puzzleRequestForm");
if (requestForm) {
  const typeBoxes = Array.from(requestForm.querySelectorAll('input[name="puzzleType"]'));
  const newNameInput = document.getElementById("rqNewName");
  const statusEl = document.getElementById("rqStatus");

  typeBoxes.forEach((box) => {
    box.addEventListener("change", () => {
      const chip = box.closest(".chip");
      if (chip) chip.classList.toggle("is-checked", box.checked);
      if (box.checked && box.value === "new" && newNameInput) newNameInput.focus();
    });
  });

  const setStatus = (key, isError) => {
    if (!statusEl) return;
    statusEl.dataset.msg = key;
    statusEl.classList.toggle("is-error", !!isError);
    statusEl.textContent = I18N[lang][key] || "";
  };

  const fieldValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
  };

  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const checked = typeBoxes.filter((box) => box.checked);
    const types = checked.map((box) => I18N[lang][box.dataset.i18nLabel] || box.value);
    const wantsNew = checked.some((box) => box.value === "new");
    const newName = fieldValue("rqNewName");
    const rules = fieldValue("rqRules");
    const comment = fieldValue("rqComment");
    const link = fieldValue("rqLink");
    const name = fieldValue("rqName");

    if (!checked.length && !newName && !rules) {
      setStatus("form.error", true);
      if (newNameInput) newNameInput.focus();
      return;
    }
    if (wantsNew && !newName && !rules) {
      setStatus("form.errorNew", true);
      if (newNameInput) newNameInput.focus();
      return;
    }

    const difficulty = document.getElementById("rqDifficulty");
    const audience = document.getElementById("rqAudience");
    const t = (key) => I18N[lang][key] || "";
    const subjectParts = [];
    if (newName) subjectParts.push(newName);
    if (types.length) subjectParts.push(types.join(", "));
    const subject = "[" + t("form.subject") + "] " + (subjectParts.join(" · ") || "-");
    const lines = [
      "[" + t("form.subject") + "]",
      "",
      t("form.mail.name") + ": " + (name || "-"),
      t("form.mail.types") + ": " + (types.join(", ") || "-"),
      t("form.mail.newName") + ": " + (newName || "-"),
      t("form.mail.rules") + ":",
      rules || "-",
      "",
      t("form.mail.difficulty") + ": " + (difficulty ? difficulty.options[difficulty.selectedIndex].textContent : "-"),
      t("form.mail.audience") + ": " + (audience ? audience.options[audience.selectedIndex].textContent : "-"),
      t("form.mail.link") + ": " + (link || "-"),
      t("form.mail.comment") + ": " + (comment || "-"),
    ];
    const href = "mailto:realslowpencil@gmail.com"
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(lines.join("\r\n"));
    setStatus("form.opening", false);
    window.location.href = href;
  });
}

/* ---------- boot ---------- */

function paintHeroPreview() {
  const cells = Array.from(document.querySelectorAll(".mini-grid i"));
  if (!nonoPuzzle || cells.length !== 25) return;
  cells.forEach((el, i) => {
    const r = Math.floor(i / 5);
    const c = i % 5;
    el.classList.toggle("on", !!(nonoPuzzle.rows[r] & (1 << (4 - c))));
  });
}

buildNonogram();
initSudoku();
paintHeroPreview();
applyLanguage(lang);

const sites = [
  {
    id: "adidas",
    name: "아디다스",
    type: "Official Brand Store",
    url: "https://www.adidas.co.kr/",
    searchUrl: "https://www.adidas.co.kr/search?q={query}",
    status: "ok",
    products: [
      {
        name: "맨체스터 유나이티드 어웨이 저지 90",
        brand: "adidas",
        meta: "Men Performance · 공식 유니폼 저지 컬렉션",
        price: "139,000원",
        url: "https://www.adidas.co.kr/men-multicolour-performance-clothing",
        kit: "#d94b3d",
      },
      {
        name: "FC 바이에른 뮌헨 26/27 홈 저지",
        brand: "adidas",
        meta: "Men Performance · 축구 클럽 컬렉션",
        price: "129,000원",
        url: "https://www.adidas.co.kr/fc-%EB%B0%94%EC%9D%B4%EC%97%90%EB%A5%B8-%EB%AE%8C%ED%97%A8-26-27-%ED%99%88-%EC%A0%80%EC%A7%80/KQ6513.html",
        kit: "#b40f24",
      },
      {
        name: "인터 마이애미 CF 24/25 홈 저지",
        brand: "adidas",
        meta: "메시 이름과 번호 디테일 · 세일 상품",
        price: "74,500원",
        url: "https://www.adidas.co.kr/%EC%9D%B8%ED%84%B0-%EB%A7%88%EC%9D%B4%EC%95%A0%EB%AF%B8-cf-24-25-%ED%99%88-%EC%A0%80%EC%A7%80/JE9741.html",
        kit: "#f6a7bd",
      },
      {
        name: "레알 마드리드 25/26 TF 저지",
        brand: "adidas",
        meta: "주니어 · Football · Blue Bird",
        price: "69,300원",
        url: "https://www.adidas.co.kr/%EB%A0%88%EC%95%8C-%EB%A7%88%EB%93%9C%EB%A6%AC%EB%93%9C-25-26-tf-%EC%A0%80%EC%A7%80/JP3930.html",
        kit: "#2d7bc5",
      },
    ],
  },
  {
    id: "nike",
    name: "나이키",
    type: "Official Brand Store",
    url: "https://www.nike.com/kr/",
    searchUrl: "https://www.nike.com/kr/w?q={query}",
    status: "ok",
    products: [
      {
        name: "대한민국 2026 스타디움 홈",
        brand: "Nike",
        meta: "남성 나이키 드라이 핏 축구 레플리카 저지",
        price: "135,000원",
        url: "https://www.nike.com/kr/t/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD-2026-%EC%8A%A4%ED%83%80%EB%94%94%EC%9B%80-%ED%99%88-%EB%82%A8%EC%84%B1-%EB%93%9C%EB%9D%BC%EC%9D%B4-%ED%95%8F-%EC%B6%95%EA%B5%AC-%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4-%EC%A0%80%EC%A7%80-xkbOT39p/IB5328-679",
        kit: "#f1413c",
      },
      {
        name: "2026 대한민국 홈 유니폼",
        brand: "Nike",
        meta: "대한민국 국가대표팀 컬렉션",
        price: "상품 페이지 확인",
        url: "https://www.nike.com/kr/t/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD-2026-%EC%8A%A4%ED%83%80%EB%94%94%EC%9B%80-%ED%99%88-%EB%82%A8%EC%84%B1-%EB%93%9C%EB%9D%BC%EC%9D%B4-%ED%95%8F-%EC%B6%95%EA%B5%AC-%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4-%EC%A0%80%EC%A7%80-xkbOT39p/IB5328-679",
        kit: "#ef2a37",
      },
      {
        name: "2026 대한민국 원정 유니폼",
        brand: "Nike",
        meta: "대한민국 국가대표팀 컬렉션",
        price: "상품 페이지 확인",
        url: "https://www.nike.com/kr/t/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD-2026-%EC%8A%A4%ED%83%80%EB%94%94%EC%9B%80-%EC%96%B4%EC%9B%A8%EC%9D%B4-xkbOT39p/IB5386-567",
        kit: "#1d2533",
      },
      {
        name: "파리 생제르맹 아카데미 프로 나이트 에디션",
        brand: "Jordan x Nike",
        meta: "남성 조던 드라이 핏 축구 반팔 프리매치 탑",
        price: "89,000원",
        url: "https://www.nike.com/kr/t/%ED%8C%8C%EB%A6%AC-%EC%83%9D%EC%A0%9C%EB%A5%B4%EB%A7%B9-%EC%95%84%EC%B9%B4%EB%8D%B0%EB%AF%B8-%ED%94%84%EB%A1%9C-%EB%82%98%EC%9D%B4%ED%8A%B8-%EC%97%90%EB%94%94%EC%85%98-%EB%82%A8%EC%84%B1-%EC%A1%B0%EB%8D%98-%EB%93%9C%EB%9D%BC%EC%9D%B4-%ED%95%8F-%EC%B6%95%EA%B5%AC-%EB%B0%98%ED%8C%94-%ED%94%84%EB%A6%AC%EB%A7%A4%EC%B9%98-%ED%83%91-i7Z9vL1D/IB3809-058",
        kit: "#141414",
      },
    ],
  },
  {
    id: "puma",
    name: "푸마",
    type: "Official Brand Store",
    url: "https://kr.puma.com/",
    searchUrl: "https://kr.puma.com/kr/ko/search?q={query}",
    status: "ok",
    products: [
      {
        name: "ACM 3rd 저지 레플리카",
        brand: "PUMA",
        meta: "AC 밀란 · Sunny Yellow-Dark Myrtle",
        price: "90,300원",
        url: "https://kr.puma.com/kr/ko/pd/acm-3rd-jersey-replica/780329.html",
        kit: "#e4c93d",
      },
      {
        name: "ACM 어웨이 저지 레플리카",
        brand: "PUMA",
        meta: "AC 밀란 · PUMA White-For All Time Red",
        price: "90,300원",
        url: "https://kr.puma.com/kr/ko/pd/acm-away-jersey-replica/780328.html",
        kit: "#eeeeea",
      },
      {
        name: "ACM 홈 져지 레플리카 LS",
        brand: "PUMA",
        meta: "AC 밀란 · 공식 Home 레플리카 롱슬리브",
        price: "149,000원",
        url: "https://kr.puma.com/kr/ko/pd/acm-%ED%99%88-%EC%A0%80%EC%A7%80-%EB%A1%B1%EC%8A%AC%EB%A6%AC%EB%B8%8C-%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4-%3Cbr%3Eacm-home-jersey-replica-ls/779963.html",
        kit: "#b51e24",
      },
      {
        name: "MCFC 어웨이 저지 레플리카",
        brand: "PUMA",
        meta: "맨체스터 시티 · 클럽 컬렉션",
        price: "87,200원부터",
        url: "https://kr.puma.com/kr/ko/pd/mcfc-away-jersey-replica/780342.html",
        kit: "#151515",
      },
    ],
  },
  {
    id: "capo",
    name: "카포스토어",
    type: "Multi Brand Football Store",
    url: "https://www.capostore.co.kr/",
    searchUrl: "https://m.capostore.co.kr/goods/goods_search.php?keyword={query}",
    status: "ok",
    products: [
      {
        name: "나이키 드라이 토탈 90 에너지 저지 S/S",
        brand: "CAPO · Nike",
        meta: "IB4219100 · 남성용 · 구매불가 표시 확인",
        price: "80,700원",
        url: "https://m.capostore.co.kr/goods/goods_view.php?goodsNo=1000030524",
        kit: "#f5f0dc",
      },
      {
        name: "우먼스 AS 코리아 2025 나이키 드라이 스타디움 홈 저지 S/S",
        brand: "CAPO · Nike",
        meta: "FZ9143635 · 여성용",
        price: "108,000원",
        url: "https://m.capostore.co.kr/goods/goods_view.php?goodsNo=1000030055",
        kit: "#e23336",
      },
      {
        name: "맨체스터 시티 25-26 홈 저지 S/S",
        brand: "CAPO · PUMA",
        meta: "78033801 · 마킹 옵션 상품",
        price: "107,400원",
        url: "https://m.capostore.co.kr/goods/goods_view.php?goodsNo=1000030231",
        kit: "#8bc8ee",
      },
      {
        name: "바르셀로나 25-26 나이키 드라이 ADV 매치 3RD 저지 S/S",
        brand: "CAPO · Nike",
        meta: "HM3193855 · 상품 상세 페이지",
        price: "상품 페이지 확인",
        url: "https://m.capostore.co.kr/goods/goods_view.php?goodsNo=1000031134",
        kit: "#f26a31",
      },
    ],
  },
  {
    id: "ssaka",
    name: "싸카닷컴",
    type: "Multi Brand Football Store",
    url: "https://www.ssaka.com/",
    searchUrl: "https://ezwm.ssaka.com/search?keyword={query}",
    status: "ok",
    products: [
      {
        name: "푸마 PSV 아인트호벤 2025/26 홈 저지",
        brand: "SSAKA · PUMA",
        meta: "78042001 · 온라인 구매",
        price: "83,800원",
        url: "https://ezwm.ssaka.com/product/pro_view?id=85514",
        kit: "#f1f1ed",
      },
      {
        name: "FC 바르셀로나 2025/26 스타디움 홈 리틀 키즈 3피스 키트",
        brand: "SSAKA · Nike",
        meta: "축구 레플리카 3피스 키트",
        price: "상품 페이지 확인",
        url: "https://ezwm.ssaka.com/product/pro_view?id=85343",
        kit: "#1e3f91",
      },
      {
        name: "아틀레티코 마드리드 2025/26 원정 레플리카 저지",
        brand: "SSAKA · Nike",
        meta: "남성용 나이키 드라이핏 축구 레플리카 저지",
        price: "상품 페이지 확인",
        url: "https://ezwm.ssaka.com/product/pro_view?id=84965",
        kit: "#22335f",
      },
    ],
  },
  {
    id: "athentika",
    name: "Athentika",
    type: "Football Jersey Select Shop",
    url: "https://athentika.com/",
    searchUrl: "https://www.athentika.com/product/search.html?keyword={query}",
    status: "ok",
    products: [
      {
        name: "이탈리아 국가대표팀 2026 월드컵 홈 저지",
        brand: "ATHENTIKA",
        meta: "CONDITION : Brand New",
        price: "119,000원",
        url: "https://www.athentika.com/product/%EC%9D%B4%ED%83%88%EB%A6%AC%EC%95%84-%EA%B5%AD%EA%B0%80%EB%8C%80%ED%91%9C%ED%8C%80-2026-%EC%9B%94%EB%93%9C%EC%BB%B5-%ED%99%88-%EC%A0%80%EC%A7%80/1462/category/1/display/2/",
        kit: "#2a5caa",
      },
      {
        name: "아르헨티나 국가대표팀 2026 월드컵 홈 저지",
        brand: "ATHENTIKA",
        meta: "JM8396 · CONDITION : Brand New",
        price: "124,000원",
        url: "https://www.athentika.com/product/%EC%95%84%EB%A5%B4%ED%97%A8%ED%8B%B0%EB%82%98-%EA%B5%AD%EA%B0%80%EB%8C%80%ED%91%9C%ED%8C%80-2026-%EC%9B%94%EB%93%9C%EC%BB%B5-%ED%99%88-%EC%A0%80%EC%A7%80jm8396/1455/category/1/display/2/",
        kit: "#9bd2ef",
      },
      {
        name: "2025-26 FC바르셀로나 홈 저지",
        brand: "ATHENTIKA",
        meta: "CONDITION : Brand New · 인기 상품",
        price: "149,000원",
        url: "https://www.athentika.com/product/2025-26-fc%EB%B0%94%EB%A5%B4%EC%85%80%EB%A1%9C%EB%82%98-%ED%99%88-%EC%A0%80%EC%A7%80/1077/category/1/display/3/",
        kit: "#174293",
      },
      {
        name: "토트넘 25-26 어웨이 레플리카 저지",
        brand: "ATHENTIKA",
        meta: "HJ4609-011 · 품절 표시 확인",
        price: "135,000원",
        url: "https://www.athentika.com/product/%ED%86%A0%ED%8A%B8%EB%84%98%EC%9C%A0%EB%8B%88%ED%8F%BC-25-26-%EC%96%B4%EC%9B%A8%EC%9D%B4-%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4-%EC%A0%80%EC%A7%80%EB%A6%AC%EA%B7%B8%EB%B2%84%EC%A0%84-hj4609-011/1195/category/1/display/4/",
        kit: "#101010",
      },
    ],
  },
  {
    id: "superior",
    name: "슈퍼리얼",
    type: "Football Jersey Select Shop",
    url: "https://superior.kr/",
    searchUrl: "https://superior.kr/product/search.html?keyword={query}",
    status: "ok",
    products: [
      {
        name: "ADIDAS 독일 2006 홈 레트로 리이슈",
        brand: "SUPERIOR · adidas",
        meta: "Official Licensed Product · KD3998",
        price: "179,000원",
        url: "https://superior.kr/product/adidas-%EB%8F%85%EC%9D%BC-2006-%ED%99%88-%EB%A0%88%ED%8A%B8%EB%A1%9C-%EB%A6%AC%EC%9D%B4%EC%8A%88-m3xl/5663/category/1/display/9/?icid=MAIN.product_listmain_8",
      },
      {
        name: "PUMA 맨체스터 시티 26/27 HOME KIT",
        brand: "SUPERIOR · PUMA",
        meta: "Official Licensed Product · 프리미어리그",
        price: "149,000원",
        url: "https://superior.kr/product/puma-%EB%A7%A8%EC%B2%B4%EC%8A%A4%ED%84%B0-%EC%8B%9C%ED%8B%B0-2627-home-kit-%ED%94%84%EB%A6%AC%EB%AF%B8%EC%96%B4%EB%A6%AC%EA%B7%B8/5643/category/1/display/9/?icid=MAIN.product_listmain_8",
        image: "https://superior.kr/web/product/big/202605/a393f713951849998885583825099eb1.jpg",
      },
      {
        name: "PUMA 맨체스터 시티 26/27 AUTHENTIC HOME KIT",
        brand: "SUPERIOR · PUMA",
        meta: "Official Licensed Product · 프리미어리그",
        price: "239,000원",
        url: "https://superior.kr/product/puma-%EB%A7%A8%EC%B2%B4%EC%8A%A4%ED%84%B0-%EC%8B%9C%ED%8B%B0-2627-authentic-home-kit-%ED%94%84%EB%A6%AC%EB%AF%B8%EC%96%B4%EB%A6%AC%EA%B7%B8/5642/category/1/display/9/?icid=MAIN.product_listmain_8",
        image: "https://superior.kr/web/product/big/202605/b67ea992b1f20b126aedc37feec5c4e2.jpg",
      },
      {
        name: "NIKE 인터밀란 25/26 THIRD KIT",
        brand: "SUPERIOR · Nike",
        meta: "Official Licensed Product · 세리에 A/챔피언스리그",
        price: "149,000원",
        url: "https://superior.kr/product/nike-%EC%9D%B8%ED%84%B0%EB%B0%80%EB%9E%80-2526-third-kit-%EC%84%B8%EB%A6%AC%EC%97%90-a%EC%B1%94%ED%94%BC%EC%96%B8%EC%8A%A4%EB%A6%AC%EA%B7%B8/5573/category/1/display/9/?icid=MAIN.product_listmain_8",
      },
      {
        name: "NIKE 파리 셍제르망 25/26 STADIUM 5TH L/S KIT",
        brand: "SUPERIOR · Nike",
        meta: "Official Licensed Product · 챔피언스리그",
        price: "169,000원",
        url: "https://superior.kr/product/nike-%ED%8C%8C%EB%A6%AC-%EC%85%8D%EC%A0%9C%EB%A5%B4%EB%A7%9D-psg-2526-stadium-5th-ls-kit-%EC%B1%94%ED%94%BC%EC%96%B8%EC%8A%A4%EB%A6%AC%EA%B7%B8/5502/category/1/display/9/?icid=MAIN.product_listmain_8",
      },
      {
        name: "NIKE 맨유 10/11 HOME 레플리카 #13 J.S. PARK",
        brand: "SUPERIOR · Nike",
        meta: "condition : 9/10 · 레트로 저지",
        price: "379,000원",
        url: "https://superior.kr/product/nike-%EB%A7%A8%EC%9C%A0-1011-home-%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4-13-js-park-2xl/5662/category/1/display/11/?icid=MAIN.product_listmain_10",
        image: "https://superior.kr/web/product/extra/big/202605/d82aacad409b3faedea5cdd63646cc0b.jpg",
      },
    ],
  },
  {
    id: "otp",
    name: "오버더피치",
    type: "Culture & Football Store",
    url: "https://overthepitch.com/intro/adult_i.html?returnUrl=%2Findex.html",
    searchUrl: "https://overthepitch.com/product/search.html?keyword={query}",
    status: "maintenance",
    products: [
      {
        name: "P X SONY for JBFC JERSEY + INZONE H9",
        brand: "OVER THE PITCH",
        meta: "품절 표시 확인 · 협업 저지 패키지",
        price: "37,900원",
        url: "https://overthepitch.com/product/p-x-sony-for-jbfc-jersey-inzone-h9/1507",
        kit: "#111b2e",
      },
    ],
  },
];

const IMAGE_BY_NAME = {
  "맨체스터 유나이티드 어웨이 저지 90":
    "https://assets.adidas.com/images/w_600,f_auto,q_auto/8ecc0d815bd14287b6540c336f658323_9366/90_Multicolour_JM5495_01_laydown.jpg",
  "FC 바이에른 뮌헨 26/27 홈 저지":
    "https://assets.adidas.com/images/w_600,f_auto,q_auto/8fb0cafb47dd4bb6ab416ca30249ca36_9366/FC_26-27_Red_KQ6513_01_laydown.jpg",
  "인터 마이애미 CF 24/25 홈 저지":
    "https://assets.adidas.com/images/w_600%2Cf_auto%2Cq_auto/cb5aa62fe3ac490eb46221986fc2ee30_9366/CF_24-25_Pink_JE9741_01_laydown.jpg",
  "레알 마드리드 25/26 TF 저지":
    "https://assets.adidas.com/images/w_600,f_auto,q_auto/4d3717208fbf4bdca433375987ced58c_9366/25-26_TF_Blue_JP3930_01_laydown.jpg",
  "대한민국 2026 스타디움 홈":
    "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d%2Cc_scale%2Cfl_relative%2Cw_1.0%2Ch_1.0%2Cfl_layer_apply/4127e294-4498-4aa0-a16a-946a9d642ea0/AS%2BKOR%2BM%2BNK%2BDF%2BJSY%2BSS%2BSTAD%2BHM.png",
  "2026 대한민국 홈 유니폼":
    "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d%2Cc_scale%2Cfl_relative%2Cw_1.0%2Ch_1.0%2Cfl_layer_apply/4127e294-4498-4aa0-a16a-946a9d642ea0/AS%2BKOR%2BM%2BNK%2BDF%2BJSY%2BSS%2BSTAD%2BHM.png",
  "2026 대한민국 원정 유니폼":
    "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d%2Cc_scale%2Cfl_relative%2Cw_1.0%2Ch_1.0%2Cfl_layer_apply/bf59285b-ab4f-48c5-bb33-9d3fb252e7e4/AS%2BKOR%2BM%2BNK%2BDF%2BJSY%2BSS%2BSTAD%2BAW.png",
  "파리 생제르맹 아카데미 프로 나이트 에디션":
    "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/49c443fa-3068-45b2-99ea-846e5f69ce18/AS%2BPSG%2BM%2BNK%2BDFADV%2BJSY%2BSS%2BPRE.png",
  "ACM 3rd 저지 레플리카":
    "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/780329/03/fnd/KOR/fmt/png/ACM-3rd-Jersey-Replica",
  "ACM 어웨이 저지 레플리카":
    "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/780328/02/fnd/KOR/fmt/png/ACM-Away-Jersey-Replica",
  "ACM 홈 져지 레플리카 LS":
    "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/779963/01/fnd/KOR/fmt/png/ACM-Home-Jersey-Replica-LS",
  "MCFC 어웨이 저지 레플리카":
    "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/780342/02/fnd/KOR/fmt/png/MCFC-Away-Jersey-Replica-Jr",
  "나이키 드라이 토탈 90 에너지 저지 S/S":
    "https://capostoreimg.godohosting.com/store5/NKW/detail/NNKWIB4219100_01.jpg",
  "우먼스 AS 코리아 2025 나이키 드라이 스타디움 홈 저지 S/S":
    "https://capostoreimg.godohosting.com/store5/NKR/detail/NNKRFZ9143635_01.jpg",
  "맨체스터 시티 25-26 홈 저지 S/S":
    "https://capostoreimg.godohosting.com/store5/PMC/detail/PPMC78033801_01.jpg",
  "바르셀로나 25-26 나이키 드라이 ADV 매치 3RD 저지 S/S":
    "https://capostoreimg.godohosting.com/store5/NCB/zoom/NNKRHM3193855_04.jpg",
  "푸마 PSV 아인트호벤 2025/26 홈 저지":
    "https://img.ssaka.com/picture/20050610/pu.78042001-1000-0-1.png",
  "FC 바르셀로나 2025/26 스타디움 홈 리틀 키즈 3피스 키트":
    "https://img.ssaka.com/picture/20050610/NI_HJ5619456_1000-01.png",
  "아틀레티코 마드리드 2025/26 원정 레플리카 저지":
    "https://img.ssaka.com/picture/20050610/NI_HJ4600425_1000-01.png",
  "이탈리아 국가대표팀 2026 월드컵 홈 저지":
    "https://www.athentika.com/web/product/big/202511/e5e33bd962770bb81bc21872eb1640d7.png",
  "아르헨티나 국가대표팀 2026 월드컵 홈 저지":
    "https://www.athentika.com/web/product/big/202511/0b8f071860ebe1fe6af5aab2d37581d5.png",
  "2025-26 FC바르셀로나 홈 저지":
    "https://www.athentika.com/web/product/big/202511/17e758f1beff1052912a06682b01455e.png",
  "토트넘 25-26 어웨이 레플리카 저지":
    "https://www.athentika.com/web/product/big/202511/bb33b81928ed68de2881d9f4cc66ccb4.jpg",
  "P X SONY for JBFC JERSEY + INZONE H9":
    "https://overthepitch.com/web/upload/share-image-1-39fabedae0bf5678f7728561d83adf2b.png",
};

const STATUS_TEXT = {
  empty: "해당 사이트에서 상품을 찾을 수 없습니다",
  gone: "해당 사이트는 존재하지 않습니다",
  maintenance: "해당 사이트는 현재 보수중입니다",
};

const siteSections = document.querySelector("#siteSections");
const siteTemplate = document.querySelector("#siteTemplate");
const productTemplate = document.querySelector("#productTemplate");
const searchInput = document.querySelector("#searchInput");
const siteChips = document.querySelector("#siteChips");
const siteCount = document.querySelector("#siteCount");
const productCount = document.querySelector("#productCount");

let activeSite = "all";

function normalize(value) {
  return value.toLocaleLowerCase("ko-KR").replace(/\s+/g, "");
}

function productMatches(product, query) {
  if (!query) return true;
  const haystack = normalize(`${product.name} ${product.brand} ${product.meta} ${product.price}`);
  return haystack.includes(normalize(query));
}

function getVisibleSites() {
  const query = searchInput.value.trim();
  return sites
    .filter((site) => activeSite === "all" || site.id === activeSite)
    .map((site) => ({
      ...site,
      products: site.products.filter((product) => productMatches(product, query)),
    }));
}

function getSiteSearchUrl(site) {
  const query = searchInput.value.trim() || "축구 유니폼";
  return site.searchUrl.replace("{query}", encodeURIComponent(query));
}

function renderChips() {
  siteChips.innerHTML = "";
  const chipData = [{ id: "all", name: "전체" }, ...sites.map(({ id, name }) => ({ id, name }))];

  chipData.forEach((site) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = site.name;
    button.className = site.id === activeSite ? "active" : "";
    button.addEventListener("click", () => {
      activeSite = site.id;
      render();
    });
    siteChips.append(button);
  });
}

function renderProduct(product) {
  const card = productTemplate.content.firstElementChild.cloneNode(true);
  const imageWrap = card.querySelector(".product-image");
  const image = card.querySelector("img");
  const imageUrl = product.image || IMAGE_BY_NAME[product.name] || "";
  if (imageUrl) {
    image.src = imageUrl;
  } else {
    imageWrap.classList.add("failed");
  }
  image.alt = product.name;
  image.addEventListener("error", () => imageWrap.classList.add("failed"));
  card.querySelector(".brand").textContent = product.brand;
  card.querySelector("h3").textContent = product.name;
  card.querySelector(".meta").textContent = product.meta;
  card.querySelector(".price").textContent = product.price;
  card.querySelector("a").href = product.url;
  card.querySelector("a").setAttribute("aria-label", `${product.name} 상품 보기`);
  return card;
}

function renderSite(site) {
  const section = siteTemplate.content.firstElementChild.cloneNode(true);
  section.classList.toggle("empty", site.status === "empty");
  section.classList.toggle("gone", site.status === "gone");
  section.classList.toggle("maintenance", site.status === "maintenance");
  section.querySelector(".site-type").textContent = site.type;
  section.querySelector("h2").textContent = site.name;
  section.querySelector(".site-link").href = site.url;
  section.querySelector(".site-search-link").href = getSiteSearchUrl(site);

  const message = section.querySelector(".status-message");
  const grid = section.querySelector(".product-grid");

  if (site.status !== "ok") {
    message.textContent = STATUS_TEXT[site.status];
    grid.remove();
    return section;
  }

  if (site.products.length === 0) {
    section.classList.add("empty");
    message.textContent = STATUS_TEXT.empty;
    grid.remove();
    return section;
  }

  site.products.forEach((product) => grid.append(renderProduct(product)));
  return section;
}

function render() {
  renderChips();
  const visibleSites = getVisibleSites();
  const visibleProductCount = visibleSites
    .filter((site) => site.status === "ok")
    .reduce((sum, site) => sum + site.products.length, 0);

  siteCount.textContent = `${sites.length}개 사이트`;
  productCount.textContent = `${visibleProductCount}개 상품`;
  siteSections.innerHTML = "";

  if (visibleSites.length === 0) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.textContent = "검색 결과가 없습니다";
    siteSections.append(empty);
    return;
  }

  visibleSites.forEach((site) => siteSections.append(renderSite(site)));
}

searchInput.addEventListener("input", render);
render();

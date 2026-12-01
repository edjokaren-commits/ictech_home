# ICTech 제품 · 기술블로그 독립 페이지 관리 규칙

## 1. 제품 상세 페이지 아키텍처 (`src/app/products/`)

Next.js App Router는 **정적 세그먼트(`src/app/products/<slug>/page.tsx`)** 를 동적 세그먼트(`src/app/products/[slug]/page.tsx`)보다 항상 우선 라우팅합니다.

- **전용 커스텀 페이지**:
  - `src/app/products/tank-xm811/page.tsx` + `src/components/products/TankXm811Client.tsx`
  - `src/app/products/imba-r680/page.tsx` + `src/components/products/ImbaR680Client.tsx`
- **기존 등록 제품 독립 페이지 (공통 인터랙티브 UI + 실시간 데이터 연동)**:
  - `src/app/products/<slug>/page.tsx` (`getDedicatedProductData(SLUG)` + `ProductDetailInteractiveClient`)
  - 각 제품별 페이지가 독립 파일로 존재하므로, 특정 제품만 별도 레이아웃·도면·탭·주문표로 언제든 자유롭게 확장할 수 있습니다.
- **동적 폴백 (`src/app/products/[slug]/page.tsx`)**:
  - 관리자 모드(`/admin/products`)에서 방금 새로 등록한 제품도 즉시 `ProductDetailInteractiveClient` 기반 상세 페이지로 열립니다.

### 향후 새 제품 추가 및 전용 페이지 생성 규칙
1. **기본 정보 등록**: `/admin/products` 또는 `src/data/products.ts` / `data/products.json`에 모델명, 슬러그(`slug`), 이미지, 데이터시트, 기본 사양을 등록합니다.
2. **에셋 정리**: 전용 이미지·도면이 있는 경우 `public/images/products/<slug>/` 폴더에 정리합니다.
3. **독립 페이지 생성**:
   - 일반 인터랙티브 페이지: `src/app/products/<slug>/page.tsx`를 생성하고 `getDedicatedProductData("<slug>")` + `<ProductDetailInteractiveClient />`를 연결합니다.
   - 고급 커스텀 페이지(`tank-xm811`, `imba-r680` 수준): `src/components/products/<ModelName>Client.tsx`를 작성하고 `src/app/products/<slug>/page.tsx`에서 렌더링합니다.
4. **공통 요소 유지**: 상단 헤더·하단 푸터(`src/app/layout.tsx`)와 견적 문의(`/contact?product=<MODEL_CODE>`) 연결은 그대로 재사용합니다.

---

## 2. 기술블로그 독립 페이지 및 관리자 수정 규칙 (`src/app/tech-blog/`)

- **저장소**: `data/blogs.json` (`src/lib/blog-store.ts`, 기본 시드 `src/data/blog.ts`)
- **관리자 모드 (`/admin/blog`)**:
  - 제목, 요약, **대표 커버 이미지(`coverImageUrl`)**, **섹션별 이미지(`imageUrl`)**, 본문 단락, 체크리스트, 코드/핀맵 블록, 연관 추천 제품을 직접 추가·수정·삭제할 수 있습니다.
  - 저장 즉시 `revalidatePath`를 통해 `/`, `/tech-blog`, `/tech-blog/<slug>`에 실시간 반영됩니다.
- **독립 페이지 (`src/app/tech-blog/<slug>/page.tsx`) + 동적 폴백 (`src/app/tech-blog/[slug]/page.tsx`)**:
  - 모든 글별 독립 페이지가 `getDedicatedBlogData(SLUG)`로 최신 JSON 데이터를 읽어 `BlogDetailView`로 렌더링하므로, **독립 파일 구조의 커스텀 확장성**과 **관리자 모드 실시간 수정**을 동시에 지원합니다.

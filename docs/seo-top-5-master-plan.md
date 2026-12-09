# Ely Fruit SEO TOP 1–5 — master plan (2026-12-09)
Goal: qualified non-brand local organic visits and orders, not guaranteed rankings.
Baseline GSC 2026-11-09 to 2026-12-06: 9 clicks, 128 impressions, 7.03% CTR, 6.79 weighted average position. 7 visible branded clicks, 2 hidden. Imported fruit query position 34 (one impression). No reliable volume or local rank grid yet.

## Keyword mapping
| Priority | Intent | Canonical URL |
|---|---|---|
| P0 | Ely Fruit, shop trái cây Thủ Dầu Một | / |
| P0 | giỏ trái cây Thủ Dầu Một, Bình Dương, giỏ hoa quả giao tận nơi | /gio-trai-cay |
| P0 | trái cây nhập khẩu Thủ Dầu Một | /trai-cay |
| P1 | giỏ trái cây sinh nhật | /gio-trai-cay/sinh-nhat |
| P1 | giỏ trái cây khai trương | /gio-trai-cay/khai-truong |
| P1 | giỏ trái cây thăm bệnh | /gio-trai-cay/tham-hoi |
| P1 | giỏ trái cây 399K, 499K/500K, 599K | respective /gio-trai-cay price pages |
| P2 | quà doanh nghiệp, quà Tết, mâm lễ | existing dedicated routes |
| P2 | informational gift selection | /guide/ articles |

## Competitors
- ELSA: https://www.shopgiohoaqua.com/post/gio-hoa-qua-thu-dau-mot — localized selection and order information.
- Hello Fruits: https://hellofruits.vn/blogs/news/mua-gio-trai-cay-o-dau-binh-duong-khi-mon-qua-mang-y-nghia-nhieu-hon — buying guide.
- CAM: https://camflowerfruits.com/gio-trai-cay-thu-dau-mot-binh-duong — local occasion and delivery content.
- Thao Nhi: https://www.thaonhiflower.com/gio-trai-cay-nhap-khau
- Phuhoa: https://phuhoafresh.com/
Search discovery, not measured local SERP ranks or search volumes.

## Release plan
1. Review local metadata, headings, links and shared JSON-LD.
2. Run pnpm typecheck, pnpm test:routing, pnpm test:ingredients, pnpm build. Validate canonical HTML and JSON-LD across sitemap. Verify mobile/desktop navigation, filter, gallery, contact links without submitting orders. Verify empty category handling, stock claims and address with owner.
3. Verify live HTTP/HTTPS and www redirects, 404 status; change only after approval. Verify Rich Results Test.
4. After approved PR and production release, inspect canonical pages in GSC and monitor weekly. Verify GBP and GA4; measure qualified contact clicks and actual orders without sending PII to analytics.
5. Expand useful original product and delivery content, local citations and genuine reviews. No doorway pages or spam links. Google AI guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
6. Review every 28 days: nonbrand clicks, priority query positions and impressions, contact conversions. Target 10–20 relevant queries top 5 within six months as an aspiration, not forecast.
Production approval required. No merge or production deploy until approved. No claim of completed tests without results.

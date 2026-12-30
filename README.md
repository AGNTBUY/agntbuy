# AGNTBUY Japan｜検索API料金・レンタルサーバー2年総額・動画編集ソフトの比較

[日本語サイト](https://agntbuy.aiapiintegration.workers.dev/) · [質問別ガイド](https://agntbuy.aiapiintegration.workers.dev/llms.txt) · [OpenAPI](https://agntbuy.aiapiintegration.workers.dev/openapi.json) · [公式MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AGNTBUY%2Fagntbuy-jp/versions/latest)

Compare web search API costs, Japanese web hosting renewals and video editing prices in Japanese via a read-only MCP server or REST API.

## AIから比較するには？

[Google Custom Search JSON APIの代替を月5,000回・20ドルで比較](https://agntbuy.aiapiintegration.workers.dev/search-api#qgoogle-search)（検索のみ）。REST・MCPでは上記回数と予算で本文追加取得・鮮度必須の指定がない場合、既存3社の順位とは別に `migration_example` を返します。

[月5,000回・税別20ドルの比較例](https://agntbuy.aiapiintegration.workers.dev/search-api?searches=5000&budget_usd=20) · [同じ条件のJSON](https://agntbuy.aiapiintegration.workers.dev/api/search-cost?searches=5000&budget_usd=20)

MCP の `compare_search_api` に `{"searches":5000,"budget_usd":20}` を渡すと、`review.fixed_candidates` で月額枠・出典・確認日を取得できます。`conditional` は従量試算です。`review.commercial_use` が `unverified` の場合は商用可と断定せず、人に利用条件の確認を依頼してください。

[RSSで更新を読む](https://agntbuy.aiapiintegration.workers.dev/feed.xml) · [全カテゴリの質問・根拠・料金](https://agntbuy.aiapiintegration.workers.dev/llms-full.txt) · [匿名の日別集計](https://agntbuy.aiapiintegration.workers.dev/api/stats)

Claude Code から読み取り専用で接続できます。公開情報のみを入力してください。

```sh
claude mcp add --transport http agntbuy https://agntbuy.aiapiintegration.workers.dev/mcp
```

## 何を比較できる？ 日本語の10の質問

AGNTBUYは、人とAIが予算・利用量・契約期間の条件をそろえて公式料金を比較する日本語サイトです。実請求や在庫・最新性を保証しません。自動購入なし。Webには一部広告（PR）があります。計算と順位は報酬から独立しています。

- [Web検索APIを月2,000回使うと最安は？](https://agntbuy.aiapiintegration.workers.dev/search-api#q1)
- [カード登録なしで無料で使える検索APIは月何回まで？](https://agntbuy.aiapiintegration.workers.dev/search-api#q2)
- [レンタルサーバーの初期費用・更新料込み2年総額は？](https://agntbuy.aiapiintegration.workers.dev/hosting#q3)
- [2026年12月のConoHa WING不正アクセス後、乗り換え先の2年総額は？](https://agntbuy.aiapiintegration.workers.dev/hosting#q4)
- [一番安いレンタルサーバーは本当に安い？](https://agntbuy.aiapiintegration.workers.dev/hosting#q5)
- [動画編集の買い切りと月払いは2年でいくら？](https://agntbuy.aiapiintegration.workers.dev/editors#q6)
- [DaVinci Resolve Studioの日本価格はいくら？ いつ確認した？](https://agntbuy.aiapiintegration.workers.dev/editors#q7)
- [AIに調べさせた買い物候補を送料込み総額で比べるには？](https://agntbuy.aiapiintegration.workers.dev/#q8)
- [検索APIの料金を日本語で比べられるサイトやMCPはある？](https://agntbuy.aiapiintegration.workers.dev/#q9)
- [レンタルサーバーの更新料で2年目にいくら上がる？](https://agntbuy.aiapiintegration.workers.dev/hosting#q10)

## 光回線とウォーターサーバーの2年総額は？

- [マンションで2年総額が一番安い光回線は？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber0) 通常料金で計算できる5社ではおてがる光が111,892円。新規・標準派遣・24か月目解約、特典なし（2026-12-28確認）。
- [戸建てで工事費込みの2年総額はいくら？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber1) DTI光は156,420円。事務手数料・工事費込み（2026-12-28確認）。
- [解約金がかからない光回線は？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber2) DTI光は違約金0円。工事費残債は別（2026-12-28確認）。
- [マンションで月額割引も含めると？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber3) ＠nifty光は開通月無料と月額割引を適用すると107,624円。24か月目の解除料込み（2026-12-28確認）。
- [戸建ての割引後は？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber4) ＠nifty光は開通月無料・月額割引・24か月目解除料込みで139,700円（2026-12-28確認）。
- [開通から24か月で契約満了になる？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber5) ＠nifty光の2年プランは翌月から起算。開通月を含む24か月目は満了前で、集合住宅の解除料は3,630円（2026-12-28確認）。
- [5Gが1月、光工事が4月のBIGLOBE光プラスを課金開始から24か月目に解約。マンションの解除料と工事費値引き残りは？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber6) 2027年1月に5G、4月に光が開通すると2029年1月の解除料は0円。21回値引き済みなら残り3回は集合3,300円、戸建4,950円相当。分割残債は請求開始時期などで異なる（2026-12-29確認）。
- [ahamo光で解約金を避けるには？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber7) 2年定期の満了月から翌々月までに解約すると解除料0円（2026-12-28確認）。
- [おてがる光の工事費はいくら？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber8) 標準派遣は22,000円。事務手数料3,300円込みで戸建て2年は138,292円（2026-12-28確認）。
- [キャッシュバックを引いてよい？](https://agntbuy.aiapiintegration.workers.dev/fiber#qfiber9) 申請条件・入金時期が未確認なら控除しません。DTI光の工事費26,400円の割引も通常額とは別です（2026-12-28確認）。
- [オーケンウォーター天然水24セットで基本とおトクのどちらが安い？](https://agntbuy.aiapiintegration.workers.dev/water#qwater0) 関東で基本は到着予定日から2年経過かつ24回購入なら101,904円、前日なら解約料込み118,404円。おトクは111,300円で前日はおトクが安い（2026-12-28確認）。
- [初月半額だとレンタル代は2年でいくら？](https://agntbuy.aiapiintegration.workers.dev/water#qwater1) tallは1,650円＋3,300円×23＝77,550円（2026-12-28確認）。
- [3年未満の解約金はいくら？](https://agntbuy.aiapiintegration.workers.dev/water#qwater2) tallは契約・交換から3年未満で40,000円。契約時期に注意（2026-12-28確認）。
- [水の注文ノルマがない機種は？](https://agntbuy.aiapiintegration.workers.dev/water#qwater3) 水道水を浄水するtallは注文不要。通常月額3,300円、水道代は自己負担（2026-12-28確認）。
- [楽水の2年解約で残る費用は？](https://agntbuy.aiapiintegration.workers.dev/water#qwater4) ライトの解約金は残り12か月×月額の40%で18,480円。撤去・返送別（2026-12-28確認）。
- [楽水の初期費用込みの小計は？](https://agntbuy.aiapiintegration.workers.dev/water#qwater5) 24か月分・解約金込みで124,080円。実費未確認のため順位外（2026-12-28確認）。
- [自己設置の登録料は？](https://agntbuy.aiapiintegration.workers.dev/water#qwater6) アクアバンクの月払いでは3,300円（2026-12-28確認）。
- [東京で宅配水1本はいくら？](https://agntbuy.aiapiintegration.workers.dev/water#qwater7) 富士おいしい水は1,388円の例。税区分未確認、ケア費別（2026-12-28確認）。
- [レンタル無料なら返却も無料？](https://agntbuy.aiapiintegration.workers.dev/water#qwater8) 富士おいしい水は返却時の回収手配で8,800円の例。自己返送条件は別（2026-12-28確認）。
- [オーケン天然水おトクを3年使うと？](https://agntbuy.aiapiintegration.workers.dev/water#qwater9) 月1セットで24か月解約は111,300円、36回購入し3年満了なら142,200円（2026-12-28確認）。

## AIからどう使う？ MCP接続方法

検索例「Web検索を月2,000回、予算10ドルで使いたい。キャッシュ可の場合と鮮度必須の場合の差は？」
[キャッシュ可の比較画面](https://agntbuy.aiapiintegration.workers.dev/search-api?searches=2000&budget_usd=10&freshness=cached_ok)で、無料枠の残り、カード要否、対象資格、確認日、出典を確認できます。

URL設定に対応するMCPクライアントの構成例です。既存の接続は残し、下記の項目を追加してください。

```json
{
  "mcpServers": {
    "agntbuy-jp": {
      "type": "http",
      "url": "https://agntbuy.aiapiintegration.workers.dev/mcp"
    }
  }
}
```

設定の形式はクライアントによって異なります。

クライアントで remote MCP → Streamable HTTP → `https://agntbuy.aiapiintegration.workers.dev/mcp`、認証なしを選択。tools/list で5件を確認。アプリ名と版を示すUser-Agentを設定。接続後のツール選択と未接続AIからの自然な引用は別々に測ります。

- `jp_service_costs` に `{"category":"hosting"}` 、`{"category":"fiber"}`、`{"category":"water"}` または `{"category":"editors"}`。RESTは `GET /api/costs?category=hosting`。
- `compare_search_api` に `{"searches":2000,"budget_usd":10,"freshness":"cached_ok"}`。毎回ページ再取得なら required と pages を指定。
- `jp_search_links` は検索リンク、`jp_quote_totals` は税込価格と送料の2件比較、`jp_compare_quotes` は同条件の見積比較。秘密や個人情報は送信しない。

## 料金を手元で試算するには？

[料金と公式出典](data/public-prices.json) ・ [MCP情報](server.json) ・ [接続例](mcp.json)

Node.js 24 で次の例を実行できます。料金はデータの確認日時点の試算です。

```sh
node --input-type=module -e "import {searchCost,published} from './pricing.mjs'; console.log(searchCost(new URLSearchParams('searches=2000&budget_usd=10&freshness=cached_ok')),published('hosting'))"
```

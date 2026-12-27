# AGNTBUY Japan｜検索API料金・レンタルサーバー2年総額・動画編集ソフトの比較

[日本語サイト](https://agntbuy.aiapiintegration.workers.dev/) · [質問別ガイド](https://agntbuy.aiapiintegration.workers.dev/llms.txt) · [OpenAPI](https://agntbuy.aiapiintegration.workers.dev/openapi.json) · [公式MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AGNTBUY%2Fagntbuy-jp/versions/latest)

Compare web search API costs, Japanese web hosting renewals and video editing prices in Japanese via a read-only MCP server or REST API.

## 何を比較できる？ 日本語の10の質問

AGNTBUYは、人とAIが予算・利用量・契約期間の条件をそろえて公式料金を比較する日本語サイトです。実請求や在庫・最新性を保証しません。自動購入・広告リンクなし。計算と順位は報酬から独立しています。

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

- `jp_service_costs` に `{"category":"hosting"}` または `{"category":"editors"}`。RESTは `GET /api/costs?category=hosting`。
- `compare_search_api` に `{"searches":2000,"budget_usd":10,"freshness":"cached_ok"}`。毎回ページ再取得なら required と pages を指定。
- `jp_search_links` は検索リンク、`jp_quote_totals` は税込価格と送料の2件比較、`jp_compare_quotes` は同条件の見積比較。秘密や個人情報は送信しない。

## 料金を手元で試算するには？

[料金と公式出典](data/public-prices.json) ・ [MCP情報](server.json) ・ [接続例](mcp.json)

Node.js 24 で次の例を実行できます。料金はデータの確認日時点の試算です。

```sh
node --input-type=module -e "import {searchCost,published} from './pricing.mjs'; console.log(searchCost(new URLSearchParams('searches=2000&budget_usd=10&freshness=cached_ok')),published('hosting'))"
```

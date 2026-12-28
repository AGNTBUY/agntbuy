import rates from './data/public-prices.json' with {type:'json'}
const {exa:E,tavily:T,firecrawl:F}=rates
const hosts=Object.entries(rates.hosting).map(([id,x])=>{
 const annual=x.year??x.monthly*12,second=x.renewal??annual
 return {...x,id,annual,second,total:x.initial+annual+second}
}).sort((a,b)=>a.total-b.total)
const offers=Object.values(rates.editors).sort((a,b)=>a.jpy-b.jpy)
const costFields={searches:{type:'integer',minimum:1,maximum:1000000,description:'月間の基本Web検索回数'},budget_usd:{type:'integer',minimum:0,maximum:1000000,description:'月の税別予算、米ドル整数。無料限定は0'}}
const searchFields={...costFields,pages:{type:'integer',minimum:1,maximum:10,description:'Firecrawlで1検索につき追加取得する通常HTMLページ数。指定がなければ省略'},freshness:{type:'string',enum:['unknown','cached_ok','required'],description:'ページの鮮度制御要否。不明はunknown、キャッシュ可はcached_ok、制御必須はrequired'}}
function searchCost(q){
 const freshness=q.get('freshness')??'unknown'
 if(!searchFields.freshness.enum.includes(freshness)||[...q.keys()].some(k=>!Object.hasOwn(searchFields,k)||q.getAll(k).length!==1))return null
 if(q.has('pages')&&!/^([1-9]|10)$/.test(q.get('pages')))return null
 const pages=q.has('pages')?Number(q.get('pages')):null
 const pending=freshness==='required'&&pages===null
 const perSearch=pending?null:F.instant+(pages??0)*F.scrape
 const scope=pending?'Firecrawlは取得ページ数未指定のため総額未確定。':pages?'Firecrawlは毎回通常HTMLを'+pages+'ページ追加取得。':freshness==='unknown'?'鮮度未指定。Firecrawlは検索のみの参考額。':'Firecrawlは検索のみ。'
 const freshness_info={
  tavily:'Tavily Basic は max_age_hours=0 で都度取得。追加クレジットなし。取得失敗ページは除外され、非課金プランでは混雑時に434で拒否される場合があります。',
  firecrawl:'Firecrawl の maxAge=0 は選択ページの再取得のみ。Instant検索結果自体の更新は保証されません。通常HTMLは1ページ'+F.scrape+'クレジット。PDF・特殊処理は対象外。',
  sources:['https://docs.tavily.com/documentation/best-practices/best-practices-search#by-content-freshness','https://docs.firecrawl.dev/features/scrape','https://docs.firecrawl.dev/features/search#cost-implications']
 }
 for(const [k,s] of Object.entries(costFields)){
  const v=q.get(k)
  if(!/^(0|[1-9][0-9]{0,6})$/.test(v)||+v<s.minimum||+v>s.maximum)return null
 }
 const n=+q.get('searches'),b=+q.get('budget_usd')
 const offers=[]
 function add(provider,plan,capacity,usd,source,units,limits){
  offers.push({provider,plan,capacity,usd,source,units,limits,status:capacity===null?'ページ数確認待ち':n>capacity?'枠不足':usd>b?'予算超過':'条件内'})
 }
 const t=T.source,f=F.source
 for(const [plan,cap,usd] of [['Free',T.free,0],['Project',T.project,T.monthly]])add('Tavily',plan,cap,usd,t,'Basic 1回1クレジット','無料枠は毎月。超過従量は別設定')
 for(const [plan,cap,usd] of [['Free',F.free,0],['Hobby',F.hobby,F.monthly]])add('Firecrawl',plan,pending?null:Math.floor(cap/perSearch),usd,f,'Instant 10件まで'+F.instant+'クレジット。'+scope,usd?'同時5件、繰越なし':'同時2件、毎月更新')
 offers.sort((a,b)=>Number(b.status==='条件内')-Number(a.status==='条件内')||a.usd-b.usd)
 const free=offers.filter(x=>x.usd===0&&x.status==='条件内').map(x=>x.provider)
 const extra=Math.max(0,n-T.free),blocks=pending?null:Math.ceil(Math.max(0,perSearch*n-F.free)/F.block)
 const conditional=[]
 function estimate(provider,usd,card_required,formula,terms,sources,units){
  conditional.push({provider,usd,card_required,formula,terms,sources,...units,
   estimate_vs_budget:usd>b?'over':'within_before_tax',eligibility:'unverified'})
 }
 if(extra)estimate('Tavily',extra*T.mills/1000,null,extra+' × $'+T.mills/1000,
  'Researcherで従量課金を有効化し、無料分から先に消費できる場合。カード要否は未確認。全量従量なら $'+n*T.mills/1000,
  [t,'https://help.tavily.com/articles/8298987937-billing-credits-usage-limits'],
  {required_credits:n,billable_credits:extra,all_metered_usd:n*T.mills/1000})
 if(blocks)estimate('Firecrawl',blocks*F.usd,true,blocks+' × $'+F.usd,
  '単一チームFree、登録カード必須。'+F.block.toLocaleString('ja-JP')+'クレジット単位。月間追加上限は $'+blocks*F.usd+' 以上必要。上限0なら停止。Ultra・ZDRなし。'+scope,
  [f,'https://docs.firecrawl.dev/features/search'],
  {required_credits:perSearch*n,blocks,credits_per_block:F.block,minimum_limit_usd:blocks*F.usd})
 const best=offers.find(x=>x.status==='条件内')
 // Independent fixed scenario. The pages argument belongs to Firecrawl.
 const scenario=(urls,formats)=>{
  const mills=n*(E.lite+urls*formats*E.contents)
  return {urls,formats,mills,usage_usd:mills/1000,within_credit:mills<=E.credit*1000}
 }
 const single=scenario(1,1)
 const selected={...single,search_usd:E.lite*n/1000,contents_usd:E.contents*n/1000,
  scope:'selected_url_only',all_results_eligible:false,eligibility:'unverified',
  if_eligible_bill_usd:single.within_credit?0:null,
  examples:[scenario(2,1),scenario(1,2),scenario(10,1)],
  summary:'Lite検索と別に毎回1URLを1形式で取得すると、検索 $'+E.lite*n/1000+' ＋ Contents $'+E.contents*n/1000+' ＝ 月 $'+single.usage_usd+' 分の消費。'+(single.within_credit?'対象の未使用月枠ならカード不要で請求 $0 の試算。':'月枠超過。残高不足なら402で停止。'),
  limits:'鮮度の対象が不明なら適合未確定。検索一覧や全結果の鮮度必須には不適合。ContentsでmaxAgeHours=0を指定し、選択ページのstatus=successかつsource=crawledを確認。キャッシュ限定サイトや60秒以内の再取得ではcachedの場合あり。最新事実は保証されません。ほかの利用・失敗・再試行は計算外。残高不足時は402。',
  sources:['https://exa.ai/pricing/#endpoint-pricing','https://exa.ai/docs/admin/billing#starter-plan-credits','https://exa.ai/docs/contents/quickstart#content-freshness']}
 const exa={selected_page_example:selected,provider:'Exa',plan:'Starter',checked:E.as_of+' JST',monthly_credit_usd:E.credit,card_required:false,
  sources:[E.source,'https://exa.ai/docs/search/migrate-to-exa'],
  terms:'対象個人の最初のStarterチームの月枠 $'+E.credit+' が全額残る場合のみ。カード不要、初回特典は除外。各回10件まで。超過利用・商用・地域・共有残高・実請求は未確認。Autoも最新情報を保証しません。',
  modes:[['Lite',E.lite],['Auto',E.auto]].map(([mode,rate])=>{
   const controls=mode==='Auto',within=n*rate<=E.credit*1000
   const status=!controls&&freshness!=='cached_ok'?(freshness==='required'?'鮮度制御不可':'キャッシュ許容を要確認'):within?'対象者は条件付き $0':'月枠超過・契約要確認'
   return {mode,per_1000_usd:rate,usage_usd:n*rate/1000,freshness_control:controls,status,
    conditional_usd:within&&(controls||freshness==='cached_ok')?0:null}
  })}
 return {pricing_inputs:{exa:E,tavily:T,firecrawl:F},exa,freshness,pages,freshness_info,scope,pricing_revision:earliest([T,F,E]),firecrawl_total_status:pending?'needs_pages':pages?'search_and_scrape':'search_only',checked:earliest([T,F,E]),searches:n,budget_usd:b,offers,lowest_monthly_usd:best?.usd??null,
 answer:scope+'Exa Lite（鮮度制御不可）は'+exa.modes[0].status+'。Autoは'+exa.modes[1].status+'。'+(best?offers.filter(x=>x.status==='条件内'&&x.usd===best.usd).map(x=>x.provider+' '+x.plan).join('・')+' がTavily・Firecrawlの月額枠内で月 $'+best.usd:'Tavily・Firecrawlの月額枠に該当なし（Exaと従量は別枠）'),
 conditions:'各回最大10件。無料枠未使用、固定枠は超過課金・年払いなし。鮮度指定でも最新の事実は保証されません。税別USD試算。日本での契約資格・商用利用・更新条件・税額は要確認。契約には本人承認が必要。検索APIの紹介報酬はありません。',
 card_free_providers:free,conditional,card_status:'unknown',assumed_unused_free_credits_per_provider:T.free===F.free?F.free:null,
 metered_note:'Tavily・Firecrawlのカード不要枠（各社の無料枠未使用時）で足りる単一サービス：'+(free.join('・')||'該当確認なし')+'。'+scope+'従量試算は固定枠の順位外。実残高・支払設定・利用資格は未確認。',
 usage_source:'https://docs.firecrawl.dev/features/search',purchase:false}
}
const appleCost=()=>({...rates.apple,two_year_monthly_jpy:rates.apple.monthly*24})
function household(category){
 const fiber=category==='fiber',types=fiber?['flat','house']:['monthly']
 const results=Object.entries(rates[category]).map(([id,x])=>{
  const scenarios={}
  for(const key of types){
   const monthly=x[key]==null?null:x[key]+(x.router??0)+(x.unit??0)*(x.units??0)
   const first=x.first??monthly,work=fiber?(x['work_'+key]??x.work):0
   const fixed=(work??0)+(x.initial??0)+(x.collection??0)+(x.maintenance??0)
   const cancel=fiber?x['cancel_'+key]:x.percent?(x.term-24)*monthly*x.percent/100:x.cancel
   const sum=(m,fee)=>first+monthly*(m-1)+fixed+fee
   const subtotal=monthly==null?null:sum(24,cancel??0)
   const total=!x.partial&&!x.maintenance&&[first,monthly,work,cancel,x.initial].every(Number.isSafeInteger)?subtotal:null
   const promoCut=(x.free_months??0)*monthly+(x.discount_months??0)*(x.discount??0)+(x.waive_work?work:0)
   const promotional=total!==null&&promoCut?total-promoCut-(x.cashback??0):null
   const maturity=x.term&&monthly!=null?{months:x.term,base:sum(x.term,0),total:id==='raku'||x.maintenance||id==='itsuki'?null:sum(x.term,0)}:null
   const examples=[]
   if(id==='oken'){
    examples.push('期間・購入回数とも満了 '+subtotal+'円、いずれか未達 '+(subtotal+x.early_fee)+'円')
   }
   if(x.router)examples.push('基本料 '+x[key]+'＋必須ルーター '+x.router+' 円/月')
   if(x.unit)examples.push('水 '+x.unit+'×'+x.units+'＋固定費 '+x.monthly+' 円/月')
   if(x.maintenance)examples.push('維持費1〜2回なら '+subtotal+'〜'+(subtotal+x.maintenance)+' 円')
   if(id==='itsuki'){
    const lower=monthly-x.discount
    examples.push('24か月解約・通常月額相当なら '+(subtotal+monthly)+' 円、割引月額相当かつ全月割引なら '+(lower*25+fixed)+' 円')
    examples.push('36か月目の通常月額相当の違約金込み '+sum(x.term,monthly)+' 円、翌月解約なら '+sum(x.term+1,0)+' 円（通常料金）')
   }
   if(promotional!==null)examples.push('特典例 '+total+' − '+promoCut+'（値引き） − '+(x.cashback??0)+'（還元） = '+promotional+' 円')
   scenarios[key]={monthly,work:work??null,cancellation:cancel??null,total,subtotal,promotional,maturity,examples,
    calculation:subtotal===null?null:first+' + '+monthly+'×23 + '+[work,x.initial,x.maintenance??0,x.collection??0,cancel].map(n=>n??'未確認').join(' + ')+' → '+subtotal}
  }
  return {id,...x,scenarios}
 })
 const cases={}
 if(!fiber){
  const basic=results.find(x=>x.id==='oken'),value=results.find(x=>x.id==='oken_value')
  for(const [condition,fee] of [['both_met',0],['either_unmet',basic.early_fee]]){
   const totals={oken:basic.scenarios.monthly.subtotal+fee,oken_value:value.scenarios.monthly.total}
   cases[condition]={basic_fee:fee,totals,ranking:Object.keys(totals).sort((a,b)=>totals[a]-totals[b])}
  }
 }
 const ranking=Object.fromEntries(types.map(key=>[key,results.filter(x=>x.scenarios[key].total!==null)
  .sort((a,b)=>a.scenarios[key].total-b.scenarios[key].total).map(x=>x.id)]))
 return {page:'https://agntbuy.aiapiintegration.workers.dev/'+category,currency:'JPY',months:24,results,ranking,...(fiber?{}:{oken_comparison:{sets:24,condition:'基本の到着予定日から2年経過 AND 天然水24回購入。おトクは3年・36回のため24セットでは未達。',cases}}),assumption:fiber?
 '新規・平日標準派遣。24か月目解約、通常月額24回の基準額順。開通月の日割り・任意機器・オプション別。値引き・還元例は順位外。':
 '関東・個人・標準色・自己設置。24か月目解約。オーケン基本は満了日不明のため通常順位から外し、計24セットで両条件達成時と未達時を別記。宅配は月24L、浄水は水道代別。電気代別。使用量違い・不明費用は順位外。'}
}
function published(category){
 if(category==='fiber'||category==='water')return household(category)
 if(category==='hosting')return {currency:'JPY',months:24,results:hosts,assumption:'更新額nullは現行年額で試算。移行費・オプション別、将来の請求額は未確認。',notice:notice()}
 if(category==='editors')return {currency:'JPY',results:offers,final_cut_pro:appleCost()}
 return null
}
function notice(){
 const c=rates.hosting.conoha
 return {source:c.incident,as_of:c.incident_checked,text:'ConoHa WINGは不正アクセスを受け2026年12月13日13時20分頃に停止。17日8時頃からWeb表示を順次再開し、20日15時30分頃に全サーバーの再開が完了したと発表しました。個別サイトの状態は未確認です。'}
}
export {searchCost, published}
function earliest(rows){return rows.map(x=>x.as_of).sort()[0]}

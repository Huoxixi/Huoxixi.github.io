'use strict';

// Inline the CSV rows so the file:// preview works without a server.
// Time, knee positions (before / after), absolute displacements (before / after).
const samples = [
  [11.85,607.5,618.5,null,null],
  [11.883333,605,625,4.5,3],
  [11.916667,607,634.5,2,3],
  [11.95,607,641,6.5,2.5],
  [11.983333,613.5,645,24,3],
  [12.016667,644,652,41.5,5],
  [12.05,633,664,46.5,2],
  [12.083333,668.5,674,55,2],
  [12.116667,649,682,46,3],
  [12.15,675.5,687,19.5,0],
  [12.183333,682.5,692,2.5,2],
  [12.216667,687,695,2.5,3],
  [12.25,694,695,2,1],
  [12.283333,699,694,28,2],
  [12.316667,676,695,53.5,1],
  [12.35,706.5,695,28.5,1],
  [12.383333,708.5,694,3.5,2],
  [12.416667,707,695,2,1],
  [12.45,703.5,697,3,5],
  [12.483333,703,704,3,2.5],
  [12.516667,705.5,708.5,3,3.5],
  [12.55,711,709.5,16,4.5],
  [12.583333,732.5,706,29,1],
  [12.616667,725,701.5,9.5,7],
  [12.65,727,704,null,null]
];

const viewer = document.getElementById('viewer');
const content = viewer.querySelector('.content');
const title = document.getElementById('viewer-title');
let opener;
let historyEntry = false;
let closingFromButton = false;
let readingPosition = 0;
function showPanel(button, kind, heading) {
  readingPosition = window.scrollY;
  opener = button;
  title.textContent = heading;
  viewer.dataset.kind = kind;
  content.replaceChildren();
  viewer.showModal();
  content.scrollTop = 0;
  try {
    if (!history.state?.portfolioViewer) history.pushState({portfolioViewer:true}, '', location.href);
    historyEntry = true;
  } catch {
    historyEntry = false;
  }
}
function hidePanel(fromBack = false) {
  if (!viewer.open) return;
  const video = viewer.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  viewer.close();
  content.replaceChildren();
  if (!fromBack && historyEntry && history.state?.portfolioViewer) {
    closingFromButton = true;
    history.back();
  }
  historyEntry = false;
  opener?.focus({preventScroll:true});
  window.scrollTo(0,readingPosition);
}
viewer.querySelector('.close').addEventListener('click', () => hidePanel());
viewer.addEventListener('cancel', e => {e.preventDefault();hidePanel()});
viewer.addEventListener('click', e => {
  if(e.target!==viewer) return;
  const b=viewer.getBoundingClientRect();
  if (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) hidePanel();
});
window.addEventListener('popstate', () => {
  if (viewer.open || closingFromButton) {
    if (viewer.open) hidePanel(true);
    closingFromButton=false;
    // Apply after the browser restores the underlying history entry.
    const position=readingPosition;
    requestAnimationFrame(()=>{ if(!viewer.open) window.scrollTo(0,position) });
  } else if (history.state?.portfolioViewer && opener) {
    opener.click();
  }
});

// Short, public-safe readings from each project's own documentation.
function table(headers, rows) {
  return '<table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+
    row.slice(1).map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
const papers = {
  'squat-prd':['动作复盘 · 产品需求',`
    <p class="edition">自重双脚深蹲专项　V2.2 · 评审稿摘录</p>
    <h3>练完一组，怎样找到要看的那一次？</h3>
    <p>练习者导入手机录像，确认画面中的自己。报告把可回看的片段和起止完整的动作分开计数。侧拍示例包含 12 段，其中 8 次动作起止完整。</p>
    <h3>点选第二次动作</h3>
    <p>回看从下蹲到回站的过程。选中低位，原片与反馈一起定位到 3.47 秒。左膝内角约 64.2°，屈曲约 115.9°。</p>
    <p>大腿与画面水平线相差 5.9°。片中看不清脚下地面的方向，所以“蹲到平行了吗”标为待确认，并提示补拍。</p>
    <h3>切换片段时验收什么？</h3>
    <p>第一次和第二次的低位分别在 1.27 秒、3.47 秒。切换后核对回放、读数和助教答复的出处。每次问答独立保存，选中整组后才比较各次表现。</p>
    <p class="edition">对应需求 SQ-01 至 SQ-05。交互原型使用固定样例。</p>`],
  'service-prd':['电商客服 · 产品需求',`
    <p class="edition">商品咨询与人工接待 · 需求摘录</p>
    <h3>先确认顾客问的是哪件商品</h3>
    <p>顾客从商品页发起咨询。客服按商家和商品查资料。几个型号容易混淆时，先追问具体型号。</p>
    <h3>答复、追问或转接</h3>
    <p>规格有依据时直接答复。平板网速慢这类问题，先问网络环境和影响范围。资料冲突、需要查订单或顾客明确要求人工时，保留原会话并交给坐席。</p>
    <h3>坐席接手</h3>
    <p>坐席可以查看商品、历史消息和引用资料。接管后自动回复停止。无人在线时，访客看到等待状态。</p>
    <h3>验收</h3>
    <p>分别核对商品是否匹配、回复有无依据和分流是否恰当。会话已关闭与顾客问题已解决分开记录。</p>
    <p class="edition">需求 F01 至 F05 · 本机原型使用历史商品资料。</p>`],
  'service-test':['电商客服 · 复测记录',`
    <p class="edition">2026-10-19 · v0.5 · 本机固定 100 题</p>
    ${table(['核对项','修改前','修改后'],[
      ['有据答复','35 / 46','46 / 46'],['可回答却转人工','11','0'],
      ['资料不足，正确分流','38 / 39','39 / 39'],['资料冲突，处理恰当','15 / 15','15 / 15']])}
    <h3>平板上网慢，下一步该问什么？</h3>
    <p>第 8534 题原先只给出了部分帮助。修改后，客服先确认网络类型，再询问同一网络下的其他设备和受影响的网站。这道题计入澄清，故障是否解决仍需顾客反馈。</p>
    <h3>100 道题怎样分流？</h3>
    <p>39 道资料不足的题中，38 道转人工，1 道追问。15 道资料冲突的题中，13 道转人工，2 道说明答复的适用范围。</p>
    <p class="edition">同一批题参与了规则调整和复测，由代码助手辅助核对。这里统计答复与分流结果，线上顾客解决率仍待验证。</p>`],
  'tutor-guide':['家教拾单 · 使用说明',`
    <p class="edition">Windows 测试版 · 使用说明摘录</p>
    <h3>选群和条件</h3>
    <p>登录电脑端微信，勾选要查看的群，设置年级、科目、地区、课酬和教员要求。每次启动后由本人确认读取授权。</p>
    <h3>先提取，再筛选</h3>
    <p>提取所选群近 48 小时内本机可读的文字消息。改条件后可以直接重新筛选已提取的消息。</p>
    <h3>打开单号核对原文</h3>
    <p>相同单号合并显示，各次转发的原文都保留。地点不明确、要求有冲突的订单列入「待确认」。点开详情，核对时间、课酬和教员要求，再决定是否收藏。</p>
    <p class="edition">界面使用合成数据。工具只做筛选，由老师自行联系发布者。</p>`],
  'tutor-test':['家教拾单 · 筛选复测',`
    <p class="edition">2026-10-19 · 同一时间范围与接单条件 · 脱敏摘录</p>
    ${table(['筛选结果','修改前','修改后'],[['通过','0','5'],['待确认','0','14'],['排除','290','271'],['合计','290','290']])}
    <h3>为什么原来一条都没通过？</h3>
    <p>旧规则把“长宁支路”当成了长宁区，按区域条件直接排除。修改后先识别完整路名，找不到明确区县时保留待确认状态。同时修正了科目和教员要求的判断。</p>
    <h3>5 条消息，2 个不同单号</h3>
    <p>同一需求可能多次转发。复测按消息统计，结果页按单号合并。另有 14 条消息的地点、科目或经验要求仍需核实。</p>
    <p class="edition">复测只使用本机已有文字记录。示例截图和复测数据分开呈现。</p>`],
  'motion-table':['换脚片段 · 逐帧测量表',`
    <p class="edition">11.85–12.65 秒 · 25 个采样点 · 单位为像素</p>
    <p>每秒采样 30 次，用相邻两段横向位移之差的绝对值衡量膝线跳动。测量表里的首尾两行未列位移，用“—”标记，图中保留空缺。</p>
    <a class="download" href="assets/foot-switch-measurements.csv" download>下载原始 CSV ↓</a>
    ${table(['秒','修前位置','修后位置','修前跳动','修后跳动'],samples.map(row=>[row[0].toFixed(3),...row.slice(1).map(n=>n??'—')]))}`]
};
document.querySelectorAll('[data-read]').forEach(button=>{
  button.addEventListener('click',()=>{
    const [heading,body]=papers[button.dataset.read];
    showPanel(button,'paper',heading);
    content.innerHTML='<article class="paper">'+body+'</article>';
  });
});

// Original images and crops. All regions are in source pixels.
const sequence=['reviewFlow','detailFlow','guideFlow','selectFlow','compareFlow'];
const photos = {
  reviewFlow:['原型 · 整组复盘','整组','flow-42.png',sequence],
  detailFlow:['原型 · 动作细节','低位','squat-prototype.png',sequence],
  guideFlow:['原型 · 训练解读','解读','flow-103.png',sequence],
  selectFlow:['原型 · 选择两次动作','选择','flow-190.png',sequence],
  compareFlow:['原型 · 两次动作对照','对照','flow-208.png',sequence],
  workbench:['动作复盘 · 训练首页','训练首页','samples/squat-workbench.png',['workbench','low','prototype']],
  routeBook:['路线库 · 已保存的黄色线路','完整路线库','samples/climb-library.png',['routeBook','library']],
  customer:['另一条咨询 · 配件型号','顾客端','samples/service-customer.jpg',['customer','desk']],
  low:['第二次深蹲 · 3.47 秒','训练原片','squat-low.jpg',['low','prototype']],
  prototype:['第二次深蹲 · 3.47 秒','低位原型','squat-prototype.png',['low','prototype']],
  route:['攀岩定线 · 黄色线路','定线界面','samples/climb-route.png',['route','library']],
  library:['攀岩定线 · 13 个岩点','路线库','samples/climb-library.png',['route','library'],[15,187,407,699,1280,900]],
  desk:['电商客服 · 本机演示','接待工作台','samples/service-desk.jpg',['desk','chat']],
  chat:['电商客服 · 本机演示','网速咨询','samples/service-desk.jpg',['desk','chat'],[407,72,522,409,1280,720]],
  orders:['家教拾单 · 合成数据','完整界面','samples/tutor-example.png',['orders','list','message']],
  list:['家教拾单 · 合成数据','订单列表','samples/tutor-example.png',['orders','list','message'],[208,263,537,342,1586,992]],
  message:['家教拾单 · 合成数据','原文','samples/tutor-example.png',['orders','list','message'],[746,263,840,467,1586,992]]
};
function photoPanel(button) {
  let id=button.dataset.photo;
  showPanel(button,'photo',photos[id][0]);
  const tabs=document.createElement('div');
  tabs.className='choices';
  const stage=document.createElement('div');
  stage.className='photo-stage';
  content.append(tabs,stage);
  if (sequence.includes(id)) {
    tabs.style.gap='clamp(2px,1vw,16px)';
    tabs.setAttribute('aria-label','复盘原型页面');
    tabs.setAttribute('role','group');
    tabs.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const step=e.key==='ArrowRight'?1:-1;
      const ix=(sequence.indexOf(id)+step+sequence.length)%sequence.length;
      tabs.children[ix].click();
      tabs.children[ix].focus();
    });
  }
  for(const key of photos[id][3]) {
    const tab=document.createElement('button');
    tab.textContent=photos[key][1];
    tab.dataset.key=key;
    tab.addEventListener('click',()=>{id=key;paint()});
    tabs.append(tab);
  }
  function paint(){
    const [heading,alt,src,,region]=photos[id];
    title.textContent=heading;
    for(const t of tabs.children)t.setAttribute('aria-pressed',t.dataset.key===id);
    stage.replaceChildren();
    const img=new Image();
    img.alt=alt;
    const box=document.createElement('button');
    box.className='enlarge';
    box.setAttribute('aria-label','放大'+alt);
    box.setAttribute('aria-pressed','false');
    function layout(){
      const [x,y,w,h,iw,ih]=region||[0,0,img.naturalWidth,img.naturalHeight,img.naturalWidth,img.naturalHeight];
      if(!w || !box.isConnected) return;
      const fit=Math.min((stage.clientWidth-12)/w,(stage.clientHeight-12)/h,1.35);
      const scale=box.classList.contains('expanded')?Math.max(1,fit*1.8):fit;
      box.style.width=w*scale+'px';
      box.style.height=h*scale+'px';
      img.style.width=iw*scale+'px';
      img.style.height=ih*scale+'px';
      img.style.left=-x*scale+'px';
      img.style.top=-y*scale+'px';
    }
    box.addEventListener('click',e=>{
      const r=box.getBoundingClientRect();
      const px=e.detail?(e.clientX-r.left)/r.width:.5, py=e.detail?(e.clientY-r.top)/r.height:.5;
      const big=box.classList.toggle('expanded');
      box.setAttribute('aria-pressed',big);
      box.setAttribute('aria-label',(big?'缩小':'放大')+alt);
      layout();
      stage.scrollLeft=box.clientWidth*px-stage.clientWidth/2;
      stage.scrollTop=box.clientHeight*py-stage.clientHeight/2;
    });
    img.onload=()=>{layout();stage.scrollTo(0,0)};
    img.onerror=()=>{box.replaceWith(document.createTextNode('此图暂时无法加载'))};
    box.append(img);stage.append(box);
    img.src='assets/'+src;
    if (img.complete && img.naturalWidth) layout();
    resize.disconnect();resize.observe(stage);resizeHandler=layout;
  }
  let resizeHandler;
  const resize=new ResizeObserver(()=>resizeHandler?.());
  viewer.addEventListener('close',()=>resize.disconnect(),{once:true});
  paint();
}
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>photoPanel(b)));

// Accessible range selection doubles as the pointer surface over the static SVG.
const plot=document.querySelector('.plot');
if(plot){
  const input=plot.querySelector('input');
  const tip=plot.querySelector('output');
  const rule=plot.querySelector('.crosshair');
  const describe=i=>{
    const [time,,,a,b]=samples[i];
    return time.toFixed(3)+' s\n修前  '+(a??'—')+' px\n修后  '+(b??'—')+' px';
  };
  function display(i) {
    input.value=i;
    const pc=100*i/24;
    rule.hidden=tip.hidden=false;
    rule.style.left=pc+'%';
    tip.style.left=i<12?'calc('+pc+'% + 8px)':'auto';
    tip.style.right=i>=12?'calc('+(100-pc)+'% + 8px)':'auto';
    tip.textContent=describe(i);
    input.setAttribute('aria-valuetext',tip.textContent);
  }
  function clear() {rule.hidden=tip.hidden=true}
  function point(e) {
    const box=plot.getBoundingClientRect();
    display(Math.max(0,Math.min(24,Math.round((e.clientX-box.left)*24/box.width))));
  }
  input.addEventListener('input',()=>display(+input.value));
  input.addEventListener('focus',()=>display(+input.value));
  input.addEventListener('blur',clear);
  input.addEventListener('pointerdown',point);
  input.addEventListener('pointermove',point);
  input.addEventListener('pointerup',point);
  input.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')clear()});
  input.addEventListener('keydown',e=>{if(e.key==='Escape')clear()});
  document.addEventListener('pointerdown',e=>{if(!plot.contains(e.target))clear()});
}

// Swap complete screenshots in place without moving the surrounding text.
document.querySelectorAll('.views').forEach(group=>{
  const example=group.closest('figure');
  const buttons=[...group.children];
  group.addEventListener('click',e=>{
    const selected=e.target.closest('button');
    if(!selected) return;
    for (const button of buttons) {
      const active=button===selected;
      button.setAttribute('aria-pressed',active);
      document.getElementById(button.getAttribute('aria-controls')).hidden=!active;
    }
    example.querySelector('[aria-live]').textContent=selected.dataset.note;
  });
});

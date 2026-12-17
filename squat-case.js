'use strict';
(() => {
  const angles = {side:'侧面', oblique:'斜前方', front:'正面'};
  const layers = {body:'外形', muscle:'肌肉', bones:'骨骼'};
  const imageKey = (angle, layer) => 'squat-'+angle+'-'+layer;
  const filename = key => 'review/'+key+'.jpg';
  const pair = ['twinDesk','lowPair','twinPhone'];
  photos.twinDesk=['数字分身 · 第二次深蹲低位','桌面原型','review/squat-compare.png',pair];
  photos.twinPhone=['数字分身 · 手机视图','手机原型','review/squat-phone.png',pair];
  photos.lowPair=['第二次深蹲 · 3.47 秒','低位原型','squat-prototype.png',pair];
  if(!photos.reviewFlow) {
    const steps=['reviewFlow','detailFlow','guideFlow','selectFlow','compareFlow'];
    ['整组','低位','解读','选择','对照'].forEach((label,i)=>{
      photos[steps[i]]=['原型 · '+label,label,['flow-42.png','squat-prototype.png','flow-103.png','flow-190.png','flow-208.png'][i],steps];
    });
  }
  const scope=document.querySelector('.twin-work');
  if(!scope)return;
  for (const [a,angle] of Object.entries(angles)) {
    for (const [l,layer] of Object.entries(layers)) {
      const key=imageKey(a,l);
      photos[key]=['第二次深蹲 · 3.47 秒 · '+angle,layer,filename(key),Object.keys(layers).map(k=>imageKey(a,k))];
    }
  }
  const query=document.querySelector('.ask');
  const all=(root,selector)=>Array.from(root.querySelectorAll(selector));
  const selected=key=>scope.querySelector('['+key+'][aria-pressed="true"]').getAttribute(key);
  const byView={
    side:'从侧面看，上身前倾的幅度有什么不同？',
    oblique:'从斜前方看，手臂与躯干的相对位置有什么不同？',
    front:'从正面看，左右膝盖和脚尖各朝什么方向？'
  };
  const detail={
    body:'左侧来自单机位录像的三维估计，右侧为教学参考。两边的最低点已对齐。',
    muscle:'肌肉层用来辨认身体部位。仅凭录像无法测量肌肉发力。',
    bones:'骨骼层展示关节之间的空间关系。远侧被挡住的部分来自模型估计。'
  };
  const screen=scope.querySelector('.twin-image');
  const img=screen.querySelector('img');
  let current=0;
  function render() {
    const angle=selected('data-view'), layer=selected('data-layer');
    const key=imageKey(angle,layer), next=new Image(), id=++current;
    screen.setAttribute('aria-busy','true');
    next.onload=()=>{
      if(id!==current)return;
      const title='第 2 次深蹲低位，'+angles[angle]+' · '+layers[layer]+'，左为录像估计，右为教学参考';
      img.src=next.src;img.alt=title;screen.dataset.photo=key;
      screen.setAttribute('aria-label','放大查看'+title);
      screen.removeAttribute('aria-busy');
      scope.querySelector('[data-narrative]').textContent=byView[angle];
      scope.querySelector('[data-comment]').textContent=detail[layer];
      scope.querySelector('.review-error').hidden=true;
    };
    next.onerror=()=>{
      if(id!==current)return;
      screen.removeAttribute('aria-busy');
      scope.querySelector('.review-error').hidden=false;
      const [,a,l]=screen.dataset.photo.split('-');
      for(const b of all(scope,'[data-view], [data-layer]'))b.setAttribute('aria-pressed',b.dataset.view===a||b.dataset.layer===l);
    };
    next.src='assets/'+filename(key);
  }
  document.querySelectorAll('.modes').forEach(group=>{
    const options=all(group,'button');
    function activate(button){
      for(const b of options)b.setAttribute('aria-pressed',b===button);
      if(button.dataset.topic){
        for(const paper of all(query,'[data-answer]'))paper.hidden=paper.dataset.answer!==button.dataset.topic;
      } else render();
    }
    options.forEach((b,i)=>{
      b.addEventListener('click',()=>activate(b));
      b.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
        e.preventDefault();
        const n=options.length;
        const pos=e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowLeft'?-1:1)+n)%n;
        options[pos].focus();activate(options[pos]);
      });
    });
  });
})();

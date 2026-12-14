'use strict';

const movies = {
  training: ['动作复盘 · 训练原片', 'squat-source.mp4', 'squat-low.jpg', 0],
};
const frames = [['下蹲',2.53],['最低点',3.47],['站直',4.47]];
function watch(button) {
  const type=button.dataset.watch;
  const [name,src,poster,initial]=movies[type];
  const start=Number(button.dataset.pos??initial);
  const freeze=button.hasAttribute('data-phase');
  showPanel(button,'movie',name);
  const video=document.createElement('video');
  video.controls=true;
  video.playsInline=true;
  video.preload='auto';
  video.poster='assets/'+poster;
  video.setAttribute('aria-label',name);
  const actions=document.createElement('div');
  actions.className='choices';
  const notice=document.createElement('p');
  notice.className='error';
  notice.hidden=true;
  notice.innerHTML='视频暂时无法播放。<a href="assets/'+src+'">打开原文件</a>';
  content.append(video,notice,actions);
  let pending=null;
  function markFrame() {
    if(pending===null || Math.abs(video.currentTime-frames[pending][1])>.05) return;
    const strip=document.querySelector('.strip');
    if (strip) {
      strip.style.setProperty('--phase',pending);
      [...strip.children].forEach((el,n)=>el.setAttribute('aria-pressed',n===pending));
    }
    [...actions.children].forEach((el,n)=>el.setAttribute('aria-pressed',n===pending));
    pending=null;
  }
  function seek(time,index=null) {
    if (index!==null) video.pause();
    pending=index;
    if(Math.abs(video.currentTime-time)<.002 && !video.seeking) markFrame();
    else video.currentTime=time;
  }
  function action(label,click) {
    const control=document.createElement('button');
    control.textContent=label;
    control.addEventListener('click',click);
    actions.append(control);
  }
  function play(){
    if (video.isConnected) video.play().catch(()=>{ /* Native controls remain available. */ });
  }
  if(type==='training'){
    frames.forEach(([label,time],index)=>action(label+' '+time+' s',()=>seek(time,index)));
    video.addEventListener('seeked',markFrame);
    video.addEventListener('play',()=>{
      pending=null;
      [...actions.children].forEach(el=>el.setAttribute('aria-pressed','false'));
    });
  }
  video.addEventListener('error',()=>{if(video.hasAttribute('src'))notice.hidden=false});
  video.addEventListener('loadedmetadata',()=>{
    if (start || freeze) seek(start,freeze?Number(button.dataset.phase):null);
  },{once:true});
  video.src='assets/'+src;
  if(!freeze) play();
}
document.querySelectorAll('[data-watch]').forEach(button=>button.addEventListener('click',()=>watch(button)));

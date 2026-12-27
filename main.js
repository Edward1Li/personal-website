const $=s=>document.querySelector(s)
let en=false
const t=(zh,eng)=>en?eng:zh
const illustrations=[
`<path fill="#8170ed" d="M91 148V61q0-8 8-8h51l15 16h92q9 0 9 9v70Z"/>
<rect x="117" y="48" width="116" height="100" rx="6" fill="white" transform="rotate(-9 175 98)"/>
<rect x="144" y="48" width="105" height="105" rx="5" fill="#fffef5" transform="rotate(9 196 100)"/>
<path d="M163 62l62 10m-64 2 41 7" stroke-width="3"/>
<path fill="#aa9bff" d="M91 153l14-54q2-8 10-8h157q8 0 6 8l-16 61q-2 7-11 7H101q-13 0-10-14Z"/>
<path d="M167 125h36m-40 10h25"/>`,
`<path d="M98 128l74-76 95 53-78 61-91-38 169-23m-95-53 17 114" fill="none"/>
${[[98,128],[172,52],[267,105],[189,166]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="21" fill="${i%2?'#64cbb0':'#fffef5'}"/>`).join('')}`,
[125,86,47].map((y,i)=>`<g transform="translate(180 ${y+10})"><path fill="${['#608efa','#94b9ff','#b4d3ff'][i]}" d="M-70 0v37a70 21 0 0 0 140 0V0Z"/><ellipse rx="70" ry="21" fill="#fffef5"/><path d="M-49 26v6m10-3v6"/></g>`).join('')
]
function projects(){
return [
[t('个人作品集','Personal Portfolio'),t('用一个页面展示项目、技术栈和简历。','A single page for projects, skills and a résumé.'),'HTML · CSS',t('页面在宽屏上并排展示项目，在手机上改成单列。插画采用 SVG，缩放时保持清晰。','The layout switches from a grid to a single column on small screens. SVG illustrations stay sharp across screen sizes.')],
[t('双语界面','Bilingual Interface'),t('在中文和英文之间切换，保留当前阅读位置。','Switch between Chinese and English without reloading.'),'JavaScript · i18n',t('导航、项目卡片、详情和简历共用语言切换逻辑。切换语言时也会更新页面标题与文档语言。','Navigation, project details and the résumé share one language switch. The page title and document language update together.')],
[t('简历打印排版','Printable Résumé'),t('从网页直接打印简历，或保存为 PDF。','Print a résumé or save it as a PDF from the browser.'),'CSS · Print',t('打印样式隐藏导航和插画，保留姓名、介绍和简历正文，并尽量避免让同一段经历跨页。','Print styles hide navigation and illustrations, keep the introduction and résumé, and help prevent page breaks within entries.')]
]}
function cover(i){return `<div class="cover" style="background:${['#e6e1ff','#d2f1e6','#d9e8ff'][i]}"><svg aria-hidden="true" viewBox="0 0 360 218"><g stroke="#191b21" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><ellipse cx="183" cy="181" rx="90" ry="6" stroke="none" opacity=".1"/>${illustrations[i]}<path d="M65 64h16m-8-8v16m211 79h12m-6-6v12" stroke-width="3"/></g></svg></div>`}
const tags=s=>'<div class="tags">'+s.split(' · ').map(x=>'<span>'+x+'</span>').join('')+'</div>'
function render(){
document.documentElement.lang=en?'en':'zh-CN'
document.title='Edward Li — '+t('个人网站','Portfolio')
$('#language').textContent=t('EN','中')
document.querySelectorAll('.links a').forEach((a,i)=>a.textContent=t(['首页','项目','简历'],['Home','Projects','Résumé'])[i])
$('.hello').textContent=t('你好，我是','Hi, I’m')
$('.bio').textContent=t('我喜欢写代码解决实际问题。这里记录我的项目和开发过程。','I enjoy solving everyday problems with code. This is where I share my projects and how I built them.')
$('.primary span').textContent=t('浏览项目','Projects')
$('.actions a:last-child span').textContent=t('查看简历','Résumé')
$('#projects h2').textContent=t('精选项目','Selected Projects')
$('#resume h2').textContent=t('个人简历','Résumé')
$('.print').textContent=t('打印 / 保存 PDF','Print / Save PDF')
$('footer a').textContent=t('回到顶部 ↑','Back to top ↑')
$('#cards').innerHTML=projects().map(([name,desc,tech],i)=>`<button class="card">${cover(i)}<span class="title">${name}<span>↗</span></span><span class="desc">${desc}</span>${tags(tech)}</button>`).join('')
document.querySelectorAll('.card').forEach((button,i)=>button.onclick=()=>{
const [name,,tech,detail]=projects()[i]
$('article').innerHTML=cover(i)+'<h2>'+name+'</h2><p>'+detail+'</p>'+tags(tech)
$('dialog').showModal()
})
const row=(label,content)=>`<div class="row"><strong>${label}</strong><div>${content}</div></div>`
$('#cv').innerHTML=row(t('个人项目','Independent Project'),'<h3>'+projects()[0][0]+'</h3><p>'+projects()[0][3]+'</p><p>'+projects()[1][3]+'</p>')+row(t('技术技能','Skills'),tags('HTML · CSS · JavaScript · SVG'))

}
$('dialog').onclick=e=>{if(e.target.matches('dialog,.close'))$('dialog').close()}
$('#language').onclick=()=>{en=!en;render()}
function highlight(){
let current=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?'resume':$('#projects').getBoundingClientRect().top<160?'projects':'home'
document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
window.addEventListener('scroll',highlight)
render()
highlight()

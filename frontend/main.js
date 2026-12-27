const $ = selector => document.querySelector(selector)
let en = sessionStorage.getItem('language') === 'en'
const isProject = Boolean($('#case'))
const isResume = Boolean($('#resume'))
const isHome = Boolean($('#home'))
if (isHome && location.hash === '#resume') location.replace('resume.html')
const slug = new URLSearchParams(location.search).get('id')
let projects = []
const t = (zh, eng) => en ? eng : zh

const artwork = {
  'trading-system': ['#0b2532', '#124c54', `
    <g stroke="#ffffff" opacity=".12" stroke-width=".7">
      <path d="M0 46H360M0 88H360M0 130H360M0 172H360M60 0V218M120 0V218M180 0V218M240 0V218M300 0V218"/>
    </g>
    ${[12,23,16,39,21,17,30,24,42,26,38,41,12,28,33,48,26,38,27,25,33,46,59,34,30,50,22,44,32,37].map((h,i)=>`<rect x="${i*12+2}" y="${218-h}" width="8" height="${h}" fill="#71f1d2" opacity=".2"/>`).join('')}
    <path d="M-3 157L22 133 39 146 75 94 90 110 116 87 144 121 160 109 177 129 209 79 220 88 241 61 261 83 286 51 296 66 322 41 337 54 365 28" fill="none" stroke="#76f5d7" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="286" cy="51" r="13" fill="#76f5d7" opacity=".23"/><circle cx="286" cy="51" r="5" fill="white"/>`],
  'english-lexicon': ['#c9c3ff','#8883ef',`
    <rect x="101" y="46" width="160" height="121" rx="15" transform="rotate(-15 181 106)" fill="#766ad8"/>
    <rect x="102" y="48" width="160" height="121" rx="15" transform="rotate(-6 182 108)" fill="#dfdbff"/>
    <g transform="rotate(7 186 110)"><rect x="106" y="49" width="160" height="124" rx="15" fill="white"/>
    <text x="186" y="127" text-anchor="middle" font-family="Georgia,serif" font-size="72" fill="#38316d">Aa</text>
    <path d="M156 147h60" stroke="#b1aaff" stroke-linecap="round" stroke-width="4"/></g>`],
  scriptorium: ['#ffead1','#ffbb8c',`
    <path fill="#aa5737" d="M68 59H292V176H68Z"/>
    <path fill="#fffaf0" d="M180 60Q128 36 74 53v116q55-15 106 5 51-20 106-5V53q-54-17-106 7"/>
    <path d="M180 60v114" stroke="#e7c09f" stroke-width="3"/>
    <text x="92" y="99" fill="#753c2a" font-family="Georgia,serif" font-size="43">¶</text>
    <path d="M127 79h36m-36 15h36m-70 19h70m-70 15h56m51-49h66m-66 15h66m-66 15h66m-66 15h45" stroke="#dbb798" stroke-width="4" stroke-linecap="round"/>
    <path fill="#b44429" d="M234 46h17v64l-8-7-9 7z"/>`],
  'learn-algorithm': ['#cdeaff','#8aaaf5',`
    ${[1,1,2,3,5,8,13,21].map((n,i)=>`<rect x="${40+i*36}" y="${158-n*5.9}" width="27" height="${n*5.9}" rx="3" fill="#214ca9" opacity="${.45+.07*i}"/><text x="${53+i*36}" y="182" font-family="monospace" font-size="15" fill="#17396f" text-anchor="middle">${n}</text>`).join('')}`],
  'baizeai-ontology': ['#312959','#653d86',`
    <path d="M61 107 130 50 210 80 277 42M210 80 289 138 174 171 61 107 210 80 174 171 130 50 289 138" fill="none" stroke="#dfc8ff" stroke-width="2"/>
    ${[[61,107],[130,50],[210,80],[277,42],[289,138],[174,171]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===2?26:17}" fill="#e3ceff" opacity=".19"/><circle cx="${x}" cy="${y}" r="${i===2?16:10}" fill="${i%2?'#c29cff':'white'}"/>`).join('')}`]
}

function cover(id) {
  const [start, end, drawing] = artwork[id] || artwork.scriptorium
  return `<span class="cover" style="background:linear-gradient(135deg,${start},${end})"><svg aria-hidden="true" viewBox="0 0 360 218" preserveAspectRatio="xMidYMid slice">${drawing}</svg></span>`
}

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function tags(values) {
  const list = element('span', '', 'tags')
  for (const value of values) list.append(element('span', value))
  return list
}

function card(project) {
  const button = element('a', '', 'card')
  button.innerHTML = cover(project.id)
  const title = element('span', project.name, 'title')
  title.append(element('span', '↗'))
  button.append(title, element('span', t(project.zh, project.en)[0], 'desc'), tags(project.tags))
  button.href = projectURL(project)
  return button
}

function row(label, content) {
  const wrapper = element('div', '', 'row')
  wrapper.append(element('strong', label), content)
  return wrapper
}
function render(){
  $('#language').setAttribute('aria-label', t('Switch to English', '切换到中文'))
  document.documentElement.lang=en?'en':'zh-CN'
  document.title='Edward Li — '+t('个人网站','Portfolio')
  $('#language').textContent=t('EN','中')
  document.querySelectorAll('.links a').forEach((a,i)=>a.textContent=t(['首页','项目','简历'],['Home','Projects','Résumé'])[i])
  $('.brand').ariaLabel = t('Edward Li 首页', 'Edward Li Home')
  if (isProject) return renderProject()
  if (isResume && typeof profileResume === 'function') return profileResume()
  if (isResume) return renderResume()
  $('.hello').textContent=t('你好，我是','Hi, I’m')
  $('.bio').textContent=t('我喜欢写代码解决实际问题。这里记录我的项目和开发过程。','I enjoy solving everyday problems with code. This is where I share my projects and how I built them.')
  if (typeof profileIntro === 'function') profileIntro()
  $('.primary span').textContent=t('浏览项目','Projects')
  $('.actions a:last-child span').textContent=t('查看简历','Résumé')
  $('#projects h2').textContent=t('精选项目','Selected Projects')
  $('footer a').textContent=t('回到顶部 ↑','Back to top ↑')

  $('#cards').replaceChildren(...projects.map(card))
  highlight()
}

function renderResume() {
  const title = t('个人简历', 'Résumé')
  document.title = 'Edward Li — ' + title
  $('.kicker').textContent = title
  $('footer a').textContent = t('← 回到首页', '← Back home')
  $('.print').textContent = t('打印 / 保存 PDF', 'Print / Save PDF')
  $('.print').disabled = !projects.length
  $('.print').onclick = () => window.print()
  if (!projects.length) return
  const list = element('div')
  for (const project of projects) {
    const entry = element('div', '', 'entry')
    const heading = element('h3')
    const link = element('a', project.name)
    link.href = projectURL(project)
    heading.append(link)
    entry.append(heading, element('p', t(project.zh, project.en)[0]))
    list.append(entry)
  }
  $('#cv').replaceChildren(
    row(t('项目经历', 'Projects'), list),
    row(t('技术技能', 'Skills'), tags(['Python', 'SQL', 'DuckDB', 'SQLite', 'JavaScript']))
  )
}

async function load() {
  for (const path of ['./api/projects', './projects.json']) {
    try {
      const response = await fetch(path)
      if (!response.ok) continue
      const data = await response.json()
      if (!Array.isArray(data) || !data.length) continue
      projects = data
      render()
      if (isHome && location.hash === '#projects') $('#projects').scrollIntoView()
      return
    } catch (error) {
      console.warn('Portfolio data unavailable', path, error)
    }
  }
  $(isProject ? 'article' : isResume ? '#cv' : '#cards').textContent = t('项目加载失败，请刷新页面。', 'Unable to load projects. Please refresh.')
}
$('#language').onclick=()=>{en=!en;sessionStorage.setItem('language', en ? 'en' : 'zh');render()}
function highlight(){
  const current = $('#projects').getBoundingClientRect().top < 160 ||
    window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3 ? 'projects' : 'home'
  for (const link of document.querySelectorAll('.links a')) {
    const active = link.hash === '#' + current
    link.classList.toggle('active', active)
    if (active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
if (isHome) window.addEventListener('scroll',highlight)
render()
load()

function projectURL(project) {
  return 'project.html?id=' + encodeURIComponent(project.id)
}

function renderProject() {
  const article = $('article')
  const label = t('精选项目', 'All projects')
  $('.back').textContent = '← ' + label
  $('footer a').textContent = '← ' + label
  $('.links a:nth-child(2)').classList.add('active')
  $('.links a:nth-child(2)').setAttribute('aria-current', 'location')
  article.replaceChildren()
  if (!projects.length) return
  const index = projects.findIndex(item => item.id === slug)
  if (index < 0) {
    article.append(element('h1', t('未找到项目', 'Project not found')))
    return
  }

  const project = projects[index]
  document.title = project.name + ' — Edward Li'
  const hero = element('div', '', 'case-hero')
  const intro = element('div')
  intro.append(element('small', 'PROJECT 0' + (index + 1) + ' / ' + String(projects.length).padStart(2, '0')),
    element('h1', project.name), element('p', t(project.zh, project.en)[1]))
  if (project.url?.startsWith('https://github.com/')) {
    const link = element('a', t('查看开源仓库 ↗', 'View on GitHub ↗'), 'repo')
    link.href = project.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    intro.append(link)
  }
  hero.innerHTML = cover(project.id)
  hero.prepend(intro)
  article.append(hero)

  const blocks = (items, className) => {
    const group = element('ol', '', className)
    items.forEach((item, i) => {
      const block = element('li')
      const title = item.name.split(' / ')
      block.append(element('small', '0' + (i + 1)), element('h3', title[en ? 1 : 0] || title[0]),
        element('p', t(item.zh, item.en)))
      group.append(block)
    })
    return group
  }
  const section = (title, body) => {
    const section = element('section')
    section.append(element('h2', title), body)
    article.append(section)
  }
  section(t('核心功能', 'Key features'), blocks(project.features, 'features'))
  section(t('技术栈', 'Technology stack'), tags(project.stack))
  section(slug === 'learn-algorithm' ? t('仓库架构', 'Repository structure') :
    t('系统架构', 'Architecture'), blocks(project.flow, 'flow'))
  const next = projects[(index + 1) % projects.length]
  const link = element('a', t('下一个项目 · ', 'Next project · ') + next.name + ' →', 'next')
  link.href = projectURL(next)
  article.append(link)
}

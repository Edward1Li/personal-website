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
  'trading-system': ['#d2f1e6', `
    <rect x="85" y="40" width="190" height="134" rx="13" fill="#fffef5"/>
    <path d="M86 65h188M100 53h2m9 0h2m9 0h2"/>
    <path d="M106 143l38-36 36 16 36-38 37 12" fill="none" stroke="#469f8a" stroke-width="6"/>
    <path d="M106 155h147M107 80v75"/>
    <g fill="#81e3bf"><circle cx="144" cy="107" r="7"/><circle cx="180" cy="123" r="7"/><circle cx="216" cy="85" r="7"/></g>`],
  'english-lexicon': ['#e6e1ff', `
    <g transform="rotate(-12 180 110)"><rect x="100" y="44" width="151" height="117" rx="12" fill="#9482ef"/></g>
    <g transform="rotate(8 180 110)"><rect x="108" y="53" width="157" height="116" rx="12" fill="#fffef5"/>
    <text x="186" y="128" text-anchor="middle" fill="#191b21" stroke="none" font-family="Georgia,serif" font-weight="bold" font-size="67">Aa</text>
    <path d="M151 145h70" stroke="#9482ef"/></g>`],
  scriptorium: ['#ffe6c9', `
    <path fill="#ffae63" d="M89 68h182v104H89z"/>
    <path fill="#fffef5" d="M180 68Q148 44 96 56v104q51-11 84 10 33-21 84-10V56q-52-12-84 12v102"/>
    <path d="M114 82l45 5m-45 15 45 5m-45 15 32 4m54-39 26-4m-26 24 16-3" fill="none"/>
    <path fill="#ffae63" d="M207 140l6-24 61-81 19 14-61 81Z"/><path d="M213 116l19 14M264 48l19 14"/>`],
  'learn-algorithm': ['#d9e8ff', `
    <path d="M125 109l55-59 55 59m-139 49 29-49 28 49m54 0 28-49 29 49" fill="none"/>
    ${[[180,50],[125,109],[235,109],[96,158],[153,158],[207,158],[264,158]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="17" fill="${i<3?'#79aaff':'#fffef5'}"/>`).join('')}`],
  'baizeai-ontology': ['#ffdede', `
    <path d="M98 128l74-76 95 53-78 61-91-38 169-23m-95-53 17 114" fill="none"/>
    ${[[98,128],[172,52],[267,105],[189,166]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="21" fill="${i%2?'#ff9393':'#fffef5'}"/>`).join('')}`]
}

function cover(id) {
  const [color, drawing] = artwork[id] || artwork.scriptorium
  return `<span class="cover" style="background:${color}"><svg aria-hidden="true" viewBox="0 0 360 218">
    <g stroke="#191b21" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">
      <ellipse cx="183" cy="187" rx="90" ry="6" stroke="none" opacity=".1"/>
      ${drawing}<path d="M60 64h16m-8-8v16m216 79h12m-6-6v12" stroke-width="3"/>
    </g></svg></span>`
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
  document.documentElement.lang=en?'en':'zh-CN'
  document.title='Edward Li — '+t('个人网站','Portfolio')
  $('#language').textContent=t('EN','中')
  document.querySelectorAll('.links a').forEach((a,i)=>a.textContent=t(['首页','项目','简历'],['Home','Projects','Résumé'])[i])
  $('.brand').ariaLabel = t('Edward Li 首页', 'Edward Li Home')
  if (isProject) return renderProject()
  if (isResume) return renderResume()
  $('.hello').textContent=t('你好，我是','Hi, I’m')
  $('.bio').textContent=t('我喜欢写代码解决实际问题。这里记录我的项目和开发过程。','I enjoy solving everyday problems with code. This is where I share my projects and how I built them.')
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
  document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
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

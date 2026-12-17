import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '星光国际幼儿园、于佳宜、米老师、李文允、方嘉桐、杜一菲、杨依鹿、张申浦、小狗豆豆、娜塔莎老师、青禾镇的老屋和外婆，以及这 20 个故事，都是为这个系列独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一只挂着不动的蝉壳、一个在井里冰了一下午的西瓜、一块被风吹得鼓起来的幕布、门框上新添的三厘米。故事不追求惊天动地的转折，而是把一天认真看完：一个五岁的小孩，是怎么从“我不敢”走到“我再试一次”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜怕雷，也怕把脸放进水里；她会为一只空蝉壳难过，会在朋友害怕的时候先伸出手，又在自己害怕的时候接受别人的手。大人也会手忙脚乱：爸爸把车停在田边等她缓过来，外婆一边说“来就好了”一边抢着提最重的那袋米。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。每篇之后的“写作小课堂”，则把这一篇用过的写法拆开来，给孩子一支可以自己拿起来的笔。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const placeholder = 'images/placeholder.svg';

const sceneGallery = [
  { src: 'images/decorations/home.webp', label: '盛夏的阳台', note: '晾衣绳上鼓起来的被子、一盆薄荷，和从梧桐叶缝里漏下来的碎光' },
  { src: 'images/stories/07.webp', label: '青禾镇的天井', note: '一口一百年的井、辘轳上的麻绳，和吊在井口的西瓜' },
  { src: 'images/stories/13.webp', label: '室内泳池', note: '蓝色瓷砖、碎光贴在池底，池沿上一块浮板和一副橙色臂圈' },
  { src: 'images/stories/12.webp', label: '小区广场的幕布', note: '铁架、白幕布，和被光柱照亮的飞虫与灰尘' },
  { src: 'images/stories/17.webp', label: '爷爷的门框', note: '一道一道身高线，最下面那道已经发灰，是爸爸三岁时画的' },
  { src: 'images/stories/16.webp', label: '巷口的邮局', note: '绿色柜台、胶水味，和一排窄窄的投信口' }
];

const faqs = [
  {
    q: '现在发布了哪些学期？',
    a: '这是一个计划跨越十八个学期的长期系列。目前完整创作、完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K1-SV（小班暑假）、K2-S1（中班上学期）、K2-WV（中班寒假）、K2-S2（中班下学期）与 K2-SV（中班暑假）。学期册各 35 篇，假期册 10—20 篇。其余学期只做世界观与时间线规划，不会用大纲、占位故事或重复内容冒充已经完成的正文。'
  },
  {
    q: '为什么故事里的插图是空白的？',
    a: '人物图片沿用系列统一设定的角色图；故事配图、章节封面、首页主视觉与豆豆专题画面都是为这一册单独生成的原创插画，按每一篇的画面说明逐张绘制，风格保持温暖的绘本水彩感。'
  },
  {
    q: '需要注册吗？会收集孩子的信息吗？',
    a: '不需要注册，也没有登录、后端或数据库。收藏、已读记录和字号偏好只保存在你自己的浏览器 localStorage 里，不会上传到任何服务器，也不会收集儿童个人信息。'
  },
  {
    q: '可以怎么读？',
    a: '可以按顺序从第 1 篇读到第 20 篇，也可以按章节、分类或关键词找。更适合亲子共读：读故事，聊两个问题，再一起看看篇末的写作小课堂，让孩子自己说说，他今天有没有也遇到类似的一小步。'
  },
  {
    q: '为什么佳宜说话这么简单？',
    a: '因为她才五岁。这一册从四岁十一个月写到五岁一个月，故事刻意保留了小小孩的短句、重复和具体想法：她会说“害怕就会分成两半”，不会说“我懂得了勇气的本质”。这不是偷懒，而是这个系列最重要的真实感。'
  },
  {
    q: '豆豆是真的吗？',
    a: '豆豆是家里的一员：一只白色卷毛、身上点缀橙色斑块、眉毛像两个逗号的泰迪狗。它坐后排的箱子去青禾镇，第一次踩草地时四只脚像四根钉子；台风夜里它抖得像一只上了发条的玩具。故事里它做的每件事，都按一只小狗能理解的方式写：它不懂“舍不得”，只懂声音和气味。'
  }
];

export const aboutPage = {
  title: '关于我们',
  description: '《佳宜时光》的创作手记：星光国际幼儿园与青禾镇的世界观、创作原则、K2-SV 目录、十八学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个刚满五岁的小女孩，<br />走过了一个很长的夏天。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童成长故事。这一册记录于佳宜在中班暑假的 20 天：从被蝉叫醒的第一天，到开学前夜的最后一声蝉；中间有青禾镇的井、五岁的生日、一场台风、一次游泳结业、一块露天电影的幕布，和一个在葡萄架下悄悄许下的愿望。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} ${site.semesterCode} · ${site.storyCount} 篇</span>
              <span>${icon('user')} ${site.ageRange}</span>
              <span>${icon('clover')} 星光国际幼儿园 · 中一班</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/decorations/home.webp')}" alt="盛夏清晨的阳台：晾衣绳上的被子被风吹得鼓起来，栏杆边一盆薄荷，桌上一只带水痕的搪瓷杯" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本巴掌大的小本子，一整个夏天。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果暑假是一张折起来的小地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>星光国际幼儿园 · 中一班</h3>
              <p>一所普通的城市幼儿园。放假前，米老师把中一班的门关上之前，给每个小朋友发了一个巴掌大的小本子，说这个暑假只记三样东西。九月开学，教室搬到了二楼，米老师还在那里，一个一个地等。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>五十七天</h3>
              <p>故事从七月六日的第一声蝉开始，到八月三十一日的最后一声蝉结束。中间是一次长途的车、一口井、一场台风、一个生日、一个节气、一块幕布。日期、天气和衣物尽量连续，上一件小事会在下一周留下痕迹：青葡萄从青到紫，蝉壳从树上到书架上。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>青禾镇的外婆家</h3>
              <p>白墙黑瓦、两扇掉漆的木门、一个把天切成方格的天井。角上有一口一百年的井，井沿被绳子磨出两道深痕；天井上方有一架葡萄，要等立秋以后才甜；门槛上蹲着一只叫阿橘的橘猫。这里的时间比城里慢，绿豆汤是绿的，因为“它不愿意变成别的颜色”。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢学会等待，也慢慢认识自己。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>盛夏的阳台、青禾镇的天井、泳池的池沿、广场上的幕布、爷爷的门框、巷口的邮局。这些地方很普通，但一个五岁小孩的夏天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.semesterCode} 完整目录</p>
            <h2>${site.storyCount} 篇，一次看完</h2>
            <p>${site.chapterCount} 个章节，每章 5 个故事。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>从幼儿园小班，到小学六年级</h2>
            <p>学期册各 35 篇，寒暑假册 10—20 篇。每一册都跟着佳宜和朋友们长大一点。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.status === 'done' ? `已发布 · ${semester.stories} 篇` : '规划中'}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 我们只在正文真正完成之后，才会标记一册为“已发布”。规划中的学期不会提前生成虚构正文。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>插图慢慢补齐</h3>
              <p>站内不引用任何外部图片链接。人物图沿用系列统一的角色设定图，故事场景插图一张一张补；没有准备好的画面，就用本地占位图，并为每一张写好替代文字。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识中一班的朋友们 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/culture">看看夏天的节气专题 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在夏天的树下微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              <p>佳宜，翻着这些日记，爸爸常常会停下来，想起你说话时轻轻皱起的眉头，想起你跑过来抱住我时头发上阳光的味道。有些日子真实地发生过，有些是从那些日子里长出来的想象。无论哪一种，都是你长大的痕迹。</p>
              <p>这个暑假，爸爸开车送你去青禾镇。六点二十出发，太阳还没把路晒软。你在半路上晕车，我们停在田边，你蹲在田埂上看一只青蛙。佳宜，那天爸爸想告诉你的是：路很长，不舒服就停下来，不丢人。</p>
              <p>爸爸看见过你蹲在路边找蝉壳，看见过你把第一颗剥好的葡萄喂给外婆，也看见过你明明怕水，还是闭上眼睛把脸放了下去。很多瞬间你也许早就忘了，爸爸却一直记得。</p>
              <p>爸爸希望，日记里的那个你——会好奇，会心软，也会在害怕的时候再试一次——能一直住在你心里。你可以不勇敢，可以犯错，可以慢一点，也可以在累了的时候回来。家不是要你考满分的地方，是你可以放心把眼泪和心事放下的地方。</p>
              <p>等你长大，再回头看这些日记，也许会觉得幼稚，也许会奇怪爸爸为什么记得这么清楚。没关系。爸爸只希望你能记得，曾经有一个人，那么认真地看见你、爱着你，认真到连你每一个普通的日子，都舍不得错过。</p>
              <p>爸爸会一直在你身后，做那个为你高兴、也随时等你回头的人。你慢慢长大，爸爸慢慢变老，但爱你这件事，不会变。</p>
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。人物图片为系列统一的原创设定图，故事插图均为原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};

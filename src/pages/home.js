import { chapters } from '../data/chapters.js';
import { friends, grownups } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const friendById = (id) => friends.find((friend) => friend.id === id);
const grownupById = (id) => grownups.find((person) => person.id === id);
const placeholder = 'images/placeholder.svg';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 中一班</p>
      <h1 class="hero__title">井里泡着西瓜，<br /><span class="hero__name">蝉声叫醒夏天。</span></h1>
      <p class="hero__subtitle">这个暑假，我是被蝉叫醒的。米老师发了一个巴掌大的小本子，让我只记三样东西：一件看见的事，一句听见的话，一个想问的问题。我去了外婆家的青禾镇，在井边等一个西瓜，五岁在葡萄架下过，还第一次把整张脸放进了水里。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从暑假第一天读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇夏日小日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>段暑假小路</span></div>
        <div><strong>${site.friendCount}</strong><span>位中一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="盛夏清晨的阳台，佳宜穿浅黄色睡衣趴在栏杆上仰头看梧桐树，树叶间漏下碎光，晾衣绳上的被子被风吹得鼓起来" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 中班暑假</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('heart')} 我五岁了</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“夏天很长，我一天一天地长。”</p>
        <span>—— 于佳宜，4 岁 11 个月 → 5 岁 1 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这一册</p>
    <h2>从“蝉声把暑假叫醒”，到“明天，我上大班了”</h2>
    <p class="semester-intro__lead">7 月 6 日到 8 月 31 日，五十七天。中间隔着一次长途的车、一口一百年的井、一场台风、一块被风吹得会呼吸的幕布，还有一个在葡萄架下悄悄长大的五岁生日。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>7 月 — 8 月</p></div>
      <div><span>年龄</span><p>4 岁 11 个月 → 5 岁 1 个月</p></div>
      <div><span>走了多远</span><p>苏州 · 青禾镇 · 又回苏州</p></div>
      <div><span>大事件</span><p>五岁生日 · 游泳结业 · 台风停电 · 七夕许愿</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个过了很长暑假的小女孩，学会了等</h2>
        <p>她等一个在井里冰着的西瓜，等一串青葡萄慢慢变紫，等门框上的新线再高一厘米。她怕雷，可是雷响的时候她把手伸给了朋友；她怕水，可是最后她把整张脸放进了水里。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 4 岁 11 个月 → 5 岁 1 个月</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>会做的事</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识中一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const petFeature = () => `
  <section class="section special-feature" id="doudou">
    <div class="special-feature__banner">
      <img src="${asset('images/scenes/doudou-lap.webp')}" alt="夏日午后，一只白色卷毛、身上点缀橙色斑块的小泰迪狗把头搁在女孩的膝盖上，窗外是晃动的梧桐树影" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('heart')} 散落在全书的 11 篇</span>
        <h2>一只叫豆豆的小狗，也过暑假</h2>
        <p>它坐后排的箱子去青禾镇，第一次把四只脚放在草地上；台风夜里它抖得像一只上了发条的玩具；它还把杨依鹿的一支笔叼到了沙发底下。猫和狗都知道要分开，它们只是不说。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里那个不会说话的人</p>
        <h3>它不会说，可它什么都知道</h3>
        <p>豆豆晕车的那一段路，是佳宜第一次替别人担心；台风夜里，佳宜把手放在它背上，它就不抖了；开学前夜，它把前爪伸进新买的室内鞋里。它不会说“我舍不得你”，它只是把头贴在膝盖上。</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/4">先读第 04 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[4, 9, 12, 15, 20]
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map(
            (story) => `<li>
              <a href="#/stories/${story.id}">
                <span>${String(story.id).padStart(2, '0')}</span>
                <strong>${escapeHTML(story.title)}</strong>
                <small>${escapeHTML(story.summary.slice(0, 26))}…</small>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </div>
    <p class="special-safety">${icon('leaf')} 夏天遛狗要避开正午的烫地面，用手背贴一下地面，能放五秒才出门；车里不能留狗；台风天要提前收好阳台上的花盆。</p>
  </section>
`;

const familyMember = (person) => `
  <a class="family-card" href="#/characters#${person.id}" style="--family-color:${person.color};--family-soft:${person.soft}">
    <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    <div>
      <span>${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description.split('。')[0])}。</p>
    </div>
  </a>
`;

const familySection = () => {
  const mom = grownupById('mom');
  return `
    <section class="section family-feature" id="family">
      <div class="family-feature__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家，和外婆家的老屋</p>
          <h2>妈妈上班，爸爸开车，奶奶摇扇，爷爷记天气</h2>
          <p>妈妈还在坚果柜台后面，下班回来第一件事是翻我的小本子。爸爸开车送我们去青禾镇，说“太阳还没把路晒软”。奶奶在立秋张罗啃秋的西瓜，爷爷在阳台上写他的节气本。外婆在天井边上摇蒲扇，把西瓜吊进井里。</p>
          <a class="text-link" href="#/stories/6">读《去青禾镇的路上》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(mom.image)}" alt="${escapeHTML(mom.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 妈妈 · 琦王花生的坚果柜台</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
      <p class="classmates-note">${icon('leaf')} 青禾镇还有一位重要的人：外婆。她的老屋有天井、一口井、一架葡萄，和一只叫阿橘的橘猫。</p>
    </section>
  `;
};

const teacherSection = () => {
  const mi = grownupById('teacher-mi');
  const natasha = grownupById('teacher-natasha');
  return `
    <section class="section teacher-feature duo-feature" id="teachers">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
        <h2>放假了，米老师还在等明信片</h2>
        <p>放假前，米老师给每个小朋友发了一张贴好邮票的明信片，说：投进邮筒，它就会回到幼儿园来。娜塔莎老师教大家说 summer、water 和 cicada，说 cicada 的时候，她用手指在空气里画了一道声波。</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">中一班班主任</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/stories/16">读《给米老师写明信片》 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">外教老师</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/characters#teacher-natasha">看看娜塔莎老师 ${icon('arrowRight')}</a>
          </div>
        </article>
      </div>
    </section>
  `;
};

const classmateIds = ['liwenyun', 'fangjiatong', 'du-yifei', 'yangyilu', 'zhangshenpu'];

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const classmatesSection = () => `
  <section class="section characters-preview" id="classmates">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的同学们</p>
        <h2>五个人，五种过暑假的方式</h2>
        <p>有人把脸埋进水里数到十二，有人用一块纸板做三道实验，有人把蝉壳画成一整棵树，有人在门框上多了一道新线。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 这个暑假，还有一个不会说话的同学：一只叫豆豆的泰迪狗。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.chapterCount} 个章节</p>
      <h2>五十七天，分成四段路</h2>
      <p>蝉声里的那本小本子、外婆家的井、立秋之后的风、开学前的一阵忙。每一段都有自己的天气，和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const featuredIds = [7, 12, 20];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇夏日小日记</p>
        <h2>从第一声蝉，到开学前夜的最后一个“再见”</h2>
        <p>一口井、一场雷雨、一次台风、一块幕布、一碗青葡萄。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从“蝉声把暑假叫醒了”开始</strong>
        <p>可以顺着读，也可以随手翻开一页。读过的故事会被悄悄记住。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>编辑挑出的三篇</h3>
        <span>分别关于一口井、一块幕布，和一个放不进书包的夏天</span>
      </div>
      <div class="story-grid story-grid--three">
        ${featuredIds.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  const cover = story.cover?.src ? asset(story.cover.src) : asset(placeholder);
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${cover}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const summerEventsFeature = () => `
  <section class="section mall-feature" id="events">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>这个暑假的两件大事</p>
      <h2>一次把脸放进水里，一次坐到幕布前面</h2>
      <p>游泳班的最后一天，王教练说：我要看你们每个人把脸放进水里。露天电影那晚，一道光柱穿过整个广场，里面飘着飞虫和草屑，像一整个小小的银河。</p>
    </div>
    <div class="mall-feature__grid">
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/stories/13.webp')}" alt="室内泳池边，佳宜蹲在池沿上把水拍在脸上，水面碎光晃动，池壁是蓝色瓷砖" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('heart')} 游泳结业</span>
          <h3>教练说八秒，我数的是五</h3>
          <p>水没有打我，也没有推我，水抱住我。声音全退到很远的地方，只剩下自己的心跳，咚、咚、咚，从水里传过来。原来水不伤人，怕才伤人。</p>
          <a class="text-link" href="#/stories/13">读《把脸放进水里》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/stories/12.webp')}" alt="夏夜小区广场，白色幕布挂在铁架上，一道光柱从观众背后射出，孩子们坐在凉席上仰头" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('star')} 露天电影</span>
          <h3>幕布在呼吸，小猫你抓稳</h3>
          <p>风一吹，画面就跟着轻轻鼓一下，小猫的背就凸起来一块，好像真的在走路。杨依鹿说光柱里是虫子，我说虫子也可以是星星。</p>
          <a class="text-link" href="#/stories/12">读《幕布上的风》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
    <div class="mall-feature__note">
      <span>${icon('leaf')} 两件小事里的大道理</span>
      <p>游泳教我们：怕的事情，闭一下眼睛就过去了。看电影教我们：想象力不是离开现实，是给现实多开一扇窗。</p>
    </div>
  </section>
`;

const grandpaFeature = () => {
  const grandpa = grownupById('grandpa');
  return `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset('images/stories/11.webp')}" alt="夏末阳台的小桌上摊着一个牛皮纸封面的旧本子，一支钢笔，旁边放着一牙西瓜和一页日历" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的节气本</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的夏天</p>
          <h2>“长得慢的东西，最容易被忘掉”</h2>
          <p>立秋那天早上，爷爷撕下日历的一页，说秋天站起来了。他有一个牛皮纸封面的本子，每天写：几点天亮，风从哪边来，什么花开了。七月那一页上写着：“蝉声最响。佳宜放暑假。”</p>
          <p>他在门框上给我画身高线，半年三厘米。他说：“你妈妈抱不动你的时候，会开始拉着你的手走路。拉着的手，比抱着的时间长。”${escapeHTML(grandpa.description.split('。')[1] ?? '')}。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>牛皮纸本子 · 一支钢笔 · 一把卷尺</p></div>
            <div><span>我们的约定</span><p>每年在门框上画一道线，写上年份</p></div>
          </div>
          <a class="text-link" href="#/stories/11">读《啃秋和爷爷的节气本》 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 立秋之后还有“秋老虎”，正午仍然很晒。出门戴帽子、多喝水；空调不要开得太低，出了一身汗不要马上冲冷水澡。</p>
    </section>
  `;
};

const cultureFeature = () => {
  const items = [
    {
      image: 'images/stories/07.webp',
      alt: '盛夏的小院天井，石头井口边挂着一只网兜，里面是西瓜，青石板上光斑晃动',
      kicker: '大暑',
      title: '井是老天爷给的冰箱',
      text: '太阳压在天上，蝉声都劈了。外婆把西瓜吊进井里，说等你把它忘了就能吃了。',
      href: '#/stories/7'
    },
    {
      image: 'images/stories/11.webp',
      alt: '夏末阳台的小桌上摊着旧节气本，一牙红瓤西瓜放在白瓷碟里，阳光斜照',
      kicker: '立秋',
      title: '啃掉夏天最后一口气',
      text: '爷爷用指节敲瓜，说要哑的：声音太亮的，往往还没长大。方嘉桐啃得满脸都是。',
      href: '#/stories/11'
    },
    {
      image: 'images/stories/19.webp',
      alt: '夏夜阳台，两根竹竿搭成的小葡萄架挂着一串紫葡萄，女孩闭眼许愿，奶奶摇蒲扇',
      kicker: '七夕',
      title: '在针眼里穿过一根红线',
      text: '奶奶说，穿得过去，就说明手巧。银河在城里看不见，可是风穿过葡萄叶的声音是真的。',
      href: '#/stories/19'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>夏天的节气与小节</p>
          <h2>一口井，一牙西瓜，一根穿过针眼的红线</h2>
          <p>这个夏天，节气不是日历上的两个字。它们是手上的动作，是舌头上的凉，是外婆和奶奶说的那些老话。</p>
        </div>
        <a class="text-link" href="#/culture">打开夏天的节气专题 ${icon('arrowRight')}</a>
      </div>
      <div class="culture-grid">
        ${items
          .map(
            (item) => `<a class="culture-card" href="${item.href}">
              <figure><img src="${asset(item.image)}" alt="${escapeHTML(item.alt)}" width="1024" height="768" loading="lazy" /></figure>
              <div>
                <span>${item.kicker}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </a>`
          )
          .join('')}
      </div>
      <p class="special-safety">${icon('sun')} 夏天的井、热水壶和蚊香都由大人来用。小朋友可以帮着洗瓜、摇扇子、摆碗筷，但不靠近井口、不碰开水。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2025-07-06', title: '蝉声把暑假叫醒了', text: '米老师发了一个巴掌大的小本子，只记三样东西。', href: '#/stories/1' },
    { date: '2025-07-20', title: '去青禾镇的路上', text: '外婆只说两个字：“来了。”那两个字里装着一整个夏天。', href: '#/stories/6' },
    { date: '2025-07-23', title: '大暑：一口井的凉', text: '西瓜在井里待了一下午，咬第一口的时候我跺掉了拖鞋。', href: '#/stories/7' },
    { date: '2025-07-26', title: '五岁，在葡萄架下', text: '五根蜡烛，我吹了两次。面断了，外婆说日子长着呢。', href: '#/stories/8' },
    { date: '2025-07-30', title: '台风夜，蜡烛光里的故事', text: '房子在风里“吱”地响。外婆说，响就是它在使劲。', href: '#/stories/9' },
    { date: '2025-08-07', title: '立秋：啃秋和爷爷的节气本', text: '爷爷在本子上添了一行：蝉声短了，佳宜五岁。', href: '#/stories/11' },
    { date: '2025-08-10', title: '露天电影：幕布上的风', text: '一道光柱里飘着飞虫，我说那是星星在洗澡。', href: '#/stories/12' },
    { date: '2025-08-13', title: '游泳结业：把脸放进水里', text: '教练说八秒。原来水不伤人，怕才伤人。', href: '#/stories/13' },
    { date: '2025-08-31', title: '明天，我上大班了', text: '小本子还剩三页。窗外最后一只蝉叫了一声，停了。', href: '#/stories/20' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个暑假的时间线</p>
        <h2>从“蝉声把暑假叫醒”，到“大班，你好”</h2>
        <p>一个五岁的小孩，走过一个又热又长的夏天。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#4F8B80' : index > 5 ? '#8B74A8' : '#C99A55'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜怕雷，也怕把脸放进水里；她会为一只空蝉壳难过，会在朋友害怕的时候先伸出手，又在自己害怕的时候接受别人的手。故事不急着讲道理，只把一个五岁小孩的夏天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、中一班、于佳宜和她的朋友们、青禾镇的老屋，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从一个小小孩的小事出发</h3>
        <p>一只蝉壳、一个在井里冰着的西瓜、一块被风吹得鼓起来的幕布、一根穿过针眼的红线。成长很少惊天动地，它更多藏在一个下午、一句“那就等”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>每篇后面有“写作小课堂”</h3>
        <p>每篇故事的感想之后，都有一栏写作技巧：用了哪种修辞，句子好在哪里。孩子可以照着例子，写自己听见的蝉、自己家的井、自己等过的那样东西。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K1-SV（小班暑假）、K2-S1（中班上学期）、K2-WV（中班寒假）、K2-S2（中班下学期）和 K2-SV（中班暑假）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${joyeIntro()}
        ${petFeature()}
        ${familySection()}
        ${teacherSection()}
        ${classmatesSection()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${summerEventsFeature()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
      </div>
    </div>
  `
};

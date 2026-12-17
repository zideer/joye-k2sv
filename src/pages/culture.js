import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const placeholder = 'images/placeholder.svg';

const crafts = [
  {
    id: 'xiaoshu',
    kicker: '小暑',
    title: '一席晒过的书，一锅绿豆汤',
    image: 'images/stories/02.webp',
    alt: '小暑的午后阳台，竹席上摊着一排旧书，佳宜蹲在书中间翻一本掉了封面的旧童话，奶奶在旁边抖开一床被子',
    stories: [2],
    lead: '小暑不是一天的热，是热刚开了个头。“小暑大暑，上蒸上煮。”奶奶一边说，一边把柜子里的书一本一本抱到阳台上。',
    paragraphs: [
      '书也要晒太阳。奶奶说，人闷久了要出门，书闷久了要见光。阳台的地上铺了一张旧竹席，书一页一页翻开，用小石头压住，怕风把纸吹跑。晒过的纸有一种很奇怪的味道：有太阳的味道，有纸的味道，还有一点点像老柜子的味道。',
      '一本掉了封面的旧童话里，滑出一张照片。照片上是一个光着上身的小男孩，站在一口井边，举着半个西瓜，笑得眼睛都没有了。背面有一行蓝色的圆珠笔字，写得有点歪：“1998 年夏”。那是爸爸。',
      '中午，奶奶端来一锅绿豆汤。绿豆煮开了花，汤是浅浅的绿，碗边冒着细细的白气。佳宜问，为什么煮久了还是绿的？奶奶想了想，说：“因为它不愿意变成别的颜色。”',
      '傍晚收书的时候，书页还是热的。她把每一本合上，摞在一起抱在怀里，像抱着一小摞晒过的太阳。'
    ],
    activities: ['把自己的书搬到太阳底下晒一晒，用小石头压住书页', '闻一闻晒过的纸，说一说它是什么味道', '看一张家里大人小时候的照片，猜猜那是谁'],
    safety: '阳台、窗台和高处的柜子都由大人来。搬书时一次少抱几本，别挡住脚；晒书的地方不靠栏杆，也不放在会被风刮下去的位置。绿豆汤刚离火很烫，要放凉一点再喝。'
  },
  {
    id: 'dashu',
    kicker: '大暑',
    title: '一口井，一个等了一下午的西瓜',
    image: 'images/stories/07.webp',
    alt: '夏日午后的小院天井，石头井口边挂着网兜，里面是一个西瓜，青石板上光斑晃动，葡萄架的影子斜斜落下',
    stories: [7],
    lead: '大暑那天，太阳不是挂在天上，是压在天上。外婆说，躲到凉的里面去。凉的里面，是一口井。',
    paragraphs: [
      '井在天井的角上，一个圆的石头口，口上有两道深深的绳痕，像被谁的指头按了很多年。趴在井口往下看，能看见一小块圆圆的水，亮亮的，像一只向上看的眼睛。',
      '外婆一手扶住佳宜的背，一手摇轱辘。绳子一圈一圈往下走，桶“咚”地碰到水，声音从井底弹上来，闷闷的，像有人在地底下敲了一下鼓。井水是暗的，不反光；一瓢水浇到手上，凉就顺着骨头往上走。',
      '上午，西瓜装进网兜，吊到井里。外婆说，井是老天爷给的冰箱。“什么时候能吃？”“等你把它忘了。”佳宜没有忘，她只是一遍一遍跑到井边，看那根绳子有没有动。',
      '下午三点，西瓜出井。刀一落，“咔”一声，它自己就裂开了一条缝。第一口凉从舌尖一直跑到脚趾头，甜得让人跺脚。'
    ],
    activities: ['摸一摸从阴凉处拿出来的东西，说说凉是什么样的', '把一瓶水放在阴凉的水里，记一记等了多久才变凉', '画一只井，画上井口的绳子和两道绳痕'],
    safety: '井口、水桶和井绳都由大人来。小朋友不能趴在井沿上，更不能探身往下看。深水、水塘、河边都一样：脚可以站在边上，手一定要被大人牵着。'
  },
  {
    id: 'liqiu',
    kicker: '立秋',
    title: '啃秋，和爷爷的牛皮纸本子',
    image: 'images/stories/11.webp',
    alt: '夏末阳台的小桌上摊着一个牛皮纸封面的旧本子，一支钢笔，旁边放着一牙西瓜和一页撕下的日历',
    stories: [11],
    lead: '立秋这天，爷爷一早就把日历翻了一页。“秋天站起来了。”他说，“不过你别急着找凉快，秋老虎还在后头。”',
    paragraphs: [
      '立秋的凉不是凉，是天空高了一点。云不再挤在一起，一朵一朵分得很开；蝉还在叫，可是叫声变短了，以前一口气能拉很长，现在拉到一半，会忽然断掉。',
      '爷爷有一个牛皮纸封面的本子，边角卷起来，用一根旧橡皮筋箍着。他每天早上坐在阳台的小桌边，写几行字：今天几点天亮，风从哪边来，什么花开了，什么虫子出来了。七月那一页写得最满，有一行写着：“蝉声最响。佳宜放暑假。”',
      '上午去巷口买瓜。爷爷蹲下去用指节敲，敲一下，听一下。“要哑的声音。哑的熟，脆的生。这跟说话一样，声音太亮的，往往还没长大。”',
      '回来的路上遇到方嘉桐，一个瓜分给两家人啃。爷爷说，啃秋就是啃掉夏天最后一口气，秋天就顺顺当当来了。吃完，他把本子翻到八月那一页：“今天这一页，你们来写。”'
    ],
    activities: ['撕一页日历，看看今天是什么日子', '敲一敲水果，听一听哪个声音是“哑”的', '在纸上写一句今天的天：几点天亮、风从哪边来'],
    safety: '刀、滚水和爷爷的本子都由大人保管。啃西瓜要用牙，不要含着籽跑；本子写完就合上，橡皮筋由大人来箍，小心弹到手。'
  },
  {
    id: 'qixi',
    kicker: '七夕',
    title: '两根竹竿，一串葡萄，一个心愿',
    image: 'images/stories/19.webp',
    alt: '夏夜阳台，两根竹竿搭成的小葡萄架，挂着一串紫葡萄，佳宜坐在小板凳上闭眼许愿，奶奶在旁摇蒲扇',
    stories: [19],
    lead: '七夕那天，奶奶一早就说：“今天晚上，你耳朵要竖起来。”因为那天晚上，牛郎和织女要在天上说话。',
    paragraphs: [
      '奶奶讲那个故事：天上有个织女，手很巧，能织出云一样的布；地上有个牛郎，放一头老牛。他们被王母娘娘分开了，一个在银河这边，一个在那边，一年只见一次。喜鹊都飞到天上去，给他们搭桥。',
      '从前女孩子要“乞巧”：一根针，一根线，在月亮下面穿。针眼小得像一粒芝麻的眼睛。第一次失败，第二次失败，第三次线头弯了。奶奶把线头捻出一个尖：“慢一点。心里数到四十九，就好了。”然后，线进去了。',
      '家里没有葡萄架，佳宜用两根竹竿搭成一个“人”字，横着绑两道绳子，把外婆给的那一串葡萄挂上去。妈妈没有笑她，帮她把绳子又绕了一圈：“那今天晚上，我们都在下面听。”',
      '城市里看不见银河，天被路灯照得发灰。可风穿过葡萄叶的声音是真的，沙沙的，像有人在很远的地方说话。她闭上眼睛许了一个愿，不肯说出来——“说了就不灵了。”'
    ],
    activities: ['找一根针和一根粗线，坐着试着把线穿过针眼', '用两根筷子或竹竿，搭一个小小的架子', '晚上安静地听一听，风穿过叶子的声音像什么'],
    safety: '针、剪刀和竹竿都由大人保管；穿针时要坐着，不跑动、不举着针走。葡萄要洗干净再吃；晚上在阳台许愿，要有大人陪着，不攀栏杆。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 中一班的夏天</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${String(index + 1).padStart(2, '0')} · ${craft.kicker}</p>
      <h2>${craft.title}</h2>
      <p class="craft__lead">${escapeHTML(craft.lead)}</p>
      ${craft.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
      <div class="craft__activities">
        <h3>${icon('clover')} 可以一起做的小事</h3>
        <ul>${craft.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join('')}</ul>
      </div>
      <p class="craft__safety">${icon('sun')} ${escapeHTML(craft.safety)}</p>
      <div class="craft__stories">
        ${craft.stories
          .map((id) => {
            const story = getStoryById(id);
            return `<a class="craft__story" href="#/stories/${story.id}">
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
              <strong>${escapeHTML(story.title)}</strong>
              ${icon('arrowRight')}
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </article>
`;

const solarSection = () => {
  const terms = [
    { id: 2, name: '小暑', text: '暑气刚开了个头。“小暑大暑，上蒸下煮。”奶奶把书抱到阳台上晒，书页被晒得微微卷起来，像一片片想飞走的翅膀。' },
    { id: 7, name: '大暑', text: '一年里最热的一口气。井水、扇子、树荫，都是不用花钱的凉；一个西瓜在井里等了一个下午。' },
    { id: 11, name: '立秋', text: '秋天站起来了。蝉声变短，云分得很开；爷爷把八月那一页空出来，让佳宜自己写一行。' },
    { id: 20, name: '处暑', text: '暑气到此为止。蝉声一天比一天稀，最后一夜，书包挂在椅背上，明天就是大班。' }
  ];
  return `
    <section class="section spring-feature" id="solar">
      <div class="spring-feature__grid">
        <figure class="spring-feature__image">
          <img src="${asset('images/stories/11.webp')}" alt="夏末的阳台小桌上，一个牛皮纸封面的旧本子摊开着，旁边是一支钢笔、一页撕下的日历和一牙西瓜" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('sun')} 爷爷的节气小本子</figcaption>
        </figure>
        <div class="spring-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>第四个专题 · 二十四节气</p>
          <h2>夏天不是一天来的，也不是一天走的</h2>
          <p>爷爷有一个本子，记天气，也记人。七月那一页写着“蝉声最响。佳宜放暑假”；八月那一页，是佳宜自己写的：“立秋。吃了一个西瓜。”数字和字加在一起，一个夏天就在纸上走了一圈。</p>
          <ul class="rules-list">
            ${terms
              .map(
                (term) => `<li><span>${term.name}</span><p>${term.text} <a class="text-link" href="#/stories/${term.id}">读这一篇 ${icon('arrowRight')}</a></p></li>`
              )
              .join('')}
          </ul>
          <a class="text-link" href="#/chapters/3">走进《立秋之后》这一章 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const relatedStories = () => {
  const ids = [2, 7, 11, 19];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>四个关于节气和节日的故事</h2>
        </div>
        <a class="text-link" href="#/stories?category=culture">按“传统文化”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const culturePage = {
  title: '传统文化专题',
  description: '小暑晒书晒被子、大暑的井与西瓜、立秋啃秋与爷爷的节气本，还有七夕葡萄架下的心愿：中班暑假的传统文化小专题，记录佳宜和中一班的朋友们怎样看、怎样做、怎样安全地参与。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
            <h1>一席晒过的书，一口井，<br />一架葡萄。</h1>
            <p class="special-hero__lead">这个夏天，中一班的日子是被太阳一天一天晒出来的：小暑晒书晒被子，大暑把西瓜吊进井里，立秋一家人围着啃秋，七夕在葡萄架下竖起耳朵。它们不是课本上的名词，是奶奶的手、外婆的井，和一次耐心的等待。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#xiaoshu">小暑</a>
              <a href="#dashu">大暑</a>
              <a href="#liqiu">立秋</a>
              <a href="#qixi">七夕</a>
              <a href="#solar">节气</a>
            </nav>
            <a class="button button--primary" href="#/stories/7">从井里的西瓜开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset('images/stories/07.webp')}" alt="夏日午后的小院天井，石头井口边挂着一只网兜，里面是一个绿皮西瓜，青石板上光斑晃动" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一口井的凉，一整个夏天</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">传统文化不一定在很远的地方。它可能在奶奶晒书的那张竹席上，在外婆家那口一百年的井上，也在阳台上两根竹竿搭起的小葡萄架里。</p>
          <p>这个专题把第 2、7、11、19 篇放在一起，记录中一班怎样过小暑、大暑、立秋和七夕，也怎样跟着爷爷的牛皮纸本子，从夏天最热的那一口气，一直走到蝉声变稀。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${solarSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“传统文化”</h2>
            <p>不把传统写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以闻、可以摸、可以问；井口、滚水、针和剪刀，由大人来。故事里的每一样凉、每一种味道，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};

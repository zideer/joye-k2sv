import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const stops = [
  {
    id: 'bath',
    kicker: '第一站 · 洗澡',
    title: '抖水的时候，像下了一场小雨',
    image: 'images/scenes/doudou-bath.webp',
    alt: '夏天的浴室里，佳宜卷着袖子给浴缸里的泰迪狗搓泡沫，杨依鹿在旁边举着玩具听诊器，地上溅了一圈水',
    paragraphs: [
      '这个夏天热得有点不讲道理。中午的太阳把阳台的地砖晒得发烫，光脚踩上去要跳一下。豆豆不在阳台上，它找到了家里最凉快的地方：浴室门口那块瓷砖。它把整个身子摊开，四条腿朝四个方向伸着，下巴贴着地，舌头伸出来一小截。',
      '“该给它洗澡了。”妈妈这三个字刚出口，豆豆的耳朵就动了一下。它站起来，四条短腿跑得飞快，一头钻进沙发底下，只把一小截尾巴露在外面，尾巴尖还轻轻动了一下，像在说：我不在。',
      '杨依鹿提着布袋来了，脖子上挂着玩具听诊器。她说，病人要先检查。豆豆慢慢爬出来，坐上浴缸，四条腿往外撑，爪子在水底打滑，“嗒嗒嗒”，像有人在敲小鼓。',
      '冲水的时候，它忽然开始抖。从头到尾，很快，很用力，像一只被拧了发条的玩具。水从它的毛里飞出来，飞到墙上、镜子上、我们的脸上——整个浴室都在下小雨。'
    ]
  },
  {
    id: 'trip',
    kicker: '第二站 · 出门',
    title: '四只脚像四根钉子',
    image: 'images/scenes/doudou-trip.webp',
    alt: '清晨的田埂边，一辆车停着，一只白色卷毛的小泰迪站在草地上不敢动，耳朵立着，远处是翻浪的稻田',
    paragraphs: [
      '六点二十，车往青禾镇开。豆豆坐在后排的箱子里，只露出一张脸。它不认识这个箱子，被抱进去的时候叫了两声，后来发现从箱子里能看见外面，就安静了，两只耳朵立着，像两面小小的旗。',
      '半路上佳宜晕车，爸爸把车停在田边。稻田一直铺到很远的地方，风一推，绿就一层一层地翻过去。',
      '豆豆也被抱下车，放在草地上。它站着不敢走，四只脚像四根钉子。后来它闻到了草，才把头低下去，小心地嗅，嗅一下，抬一下头，像在问这片地能不能借它走两步。',
      '妈妈说：“猫到了新地方，都是先闻，再走。阿橘也是。”到了石桥那头，外婆站在门口，只说两个字：“来了。”豆豆的尾巴先替它回答了。'
    ]
  },
  {
    id: 'typhoon',
    kicker: '第三站 · 台风夜',
    title: '抖得像上了发条的玩具',
    image: 'images/scenes/doudou-typhoon.webp',
    alt: '停电的夏夜，桌上一根蜡烛，墙上晃着三个影子，一只小泰迪狗趴在女孩脚边发抖，橘猫团在老人脚边',
    paragraphs: [
      '台风来的那天，天先变黄了。外婆把院子里的东西一样一样搬进屋，门闩“咔”一声落下。六点多，整个镇停电，一根蜡烛把屋子从黑里捞出来。',
      '豆豆最先不安。它在屋里走来走去，爪子在地板上“嗒嗒嗒”，走到门口停下，回头看你，像在问：外面怎么了？阿橘不一样，它团在外婆脚边，把尾巴绕在脚上，闭上眼睛，好像台风只是一阵比较大的风。',
      '蜡烛放在桌子中间，三个影子投在墙上，一大两小，晃来晃去。豆豆的影子是一只奇怪的动物，耳朵特别大，像一只小蝙蝠。',
      '它趴在脚边，很小很小地抖，像一只上了发条的玩具。佳宜把手放在它背上，它就不抖了。外婆说，风在找缝，它想进来；我们不让它进，它待一会儿就自己走了。'
    ]
  },
  {
    id: 'pencil',
    kicker: '第四站 · 画本日',
    title: '它把一支笔藏进了沙发底下',
    image: 'images/scenes/doudou-pencil.webp',
    alt: '客厅的地毯上摊着几本画本和彩笔，一只小泰迪狗叼着一支笔往沙发底下钻，三个小朋友围着看',
    paragraphs: [
      '暑假快结束时，杜一菲提议交换画本：你在我的本子上画一样东西，我在你的本子上画一样。佳宜画了一口井，杜一菲画了一块被风吹鼓的幕布。',
      '豆豆在旁边睡觉，睡成一个卷，尾巴盖在鼻子上。后来它醒了，走过来，在画本上嗅了嗅。',
      '“不行。”佳宜把它抱开，它不高兴地“呜”了一声，然后叼走了杨依鹿的一支笔，跑到沙发底下去了。它把笔放在两只前爪中间，看着人，尾巴敲着地板，“啪、啪、啪”。',
      '最后是方嘉桐用一块饼干，把它换出来的。合上画本的时候，杜一菲说，这一页上还有豆豆的牙印。大家都笑了。'
    ]
  },
  {
    id: 'shoes',
    kicker: '第五站 · 开学前夜',
    title: '一只伸进鞋子里的爪子',
    image: 'images/scenes/doudou-shoes.webp',
    alt: '开学前夜的房间，一双小鞋子摆在床边，一只白色卷毛的泰迪狗把一只前爪放进了鞋里，抬头看人',
    paragraphs: [
      '开学前夜，书包挂在椅背上，明天要穿的鞋摆在床边。豆豆走过来，在鞋上闻了闻，然后把一只前爪放了进去。',
      '“不行。”佳宜把爪子拿出来。它又把爪子放进去。',
      '“豆豆。”佳宜说，“这是我明天穿的。”它抬头看她，眼睛里映着窗外的光。它当然听不懂，可它还是把头贴在膝盖上，贴了一会儿。',
      '它是不是知道，明天开始，白天家里会少一个人？一个暑假，它从浴室门口那块瓷砖，一路走到了鞋边。'
    ]
  }
];

const stopSection = (stop, index) => `
  <article class="stop" id="${stop.id}">
    <div class="stop__marker" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></div>
    <figure class="stop__image">
      <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1536" height="1024" loading="lazy" />
    </figure>
    <div class="stop__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${stop.kicker}</p>
      <h2>${stop.title}</h2>
      ${stop.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
    </div>
  </article>
`;

const profile = [
  { label: '名字', value: '豆豆', note: '两条眉毛像两个逗号，也像奶奶赤豆汤里浮着的豆子' },
  { label: '品种', value: '泰迪', note: '白色卷毛，身上点缀许多橙色斑块' },
  { label: '到家', value: '2 月 28 日', note: '春节后，妈妈从同事家抱回来' },
  { label: '喜欢', value: '肉干、拖鞋、晒太阳、闻蝉壳', note: '还有放学回来的那一声门响' },
  { label: '害怕', value: '黑、打雷、洗澡水、大狗', note: '怕的时候会把尾巴夹起来，往人腿后面缩' },
  { label: '会的事', value: '坐下、走左边、听名字', note: '听见扣子“咔”一声，才肯往前走' }
];

const profileList = () =>
  profile
    .map(
      (item) => `
      <li class="pet-note__item">
        <span class="pet-note__label">${escapeHTML(item.label)}</span>
        <strong>${escapeHTML(item.value)}</strong>
        <span class="pet-note__note">${escapeHTML(item.note)}</span>
      </li>`
    )
    .join('');

const relatedStories = () => {
  const ids = [4, 9, 12, 15, 18, 20];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>豆豆出场的故事</p>
          <h2>六个日子，一只小狗</h2>
        </div>
        <a class="text-link" href="#/stories?q=${encodeURIComponent('豆豆')}">在所有故事里找豆豆 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map((story) => storyCard(story))
          .join('')}
      </div>
    </section>
  `;
};

export const doudouPage = {
  title: '豆豆的小窝',
  description:
    '豆豆是于家的一只泰迪狗：白色卷毛、橙色斑块、两条像逗号的眉毛。这里记着它这个暑假的五件事：一场像小雨的洗澡、一趟去青禾镇的车、一个停电的台风夜、一支被叼走的笔，和开学前夜那只伸进鞋里的爪子。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>豆豆的小窝 · 中班暑假</p>
            <h1>它叫豆豆，<br />这个夏天它也长大了</h1>
            <p class="special-hero__lead">七月最热的那几天，它摊在浴室门口那块瓷砖上，舌头伸出来一小截。这个夏天，它洗了第二次澡，坐后排的箱子去了青禾镇，在台风夜里抖得像一只上了发条的玩具，还叼走过一支笔。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2 月 28 日到家</span>
              <span>${icon('book')} 泰迪 · 白色卷毛</span>
              <span>${icon('heart')} 重点出场：第 04、09、12、15、18、20 篇</span>
            </div>
            <a class="button button--primary" href="#/stories/4">从一场小狗的雨开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/scenes/doudou-portrait.webp')}" alt="家中的地板上一只白色卷毛、带橙色斑块的泰迪小狗仰头看人，两条小眉毛像两个逗号" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('heart')} 豆豆</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">一只小狗不会说话。它用鼻子闻，用尾巴摇，用一声很细的“嗯”告诉你它想下楼；害怕的时候，它只会把尾巴夹起来，往你的腿后面缩。</p>
          <p>这个专题把这个夏天它的事收在一起：一次把浴室下成小雨的洗澡、一趟四只脚像钉子的长途车、一个停电的台风夜、一支被藏进沙发底下的笔，还有开学前夜那只伸进鞋子里的爪子。每一站都配上了它的画面。</p>
        </section>

        <div class="stop-list">
          ${stops.map((stop, index) => stopSection(stop, index)).join('')}
        </div>

        <section class="reunion-note">
          <div class="reunion-note__head">
            <span class="reunion-note__icon">${icon('heart')}</span>
            <div>
              <p class="eyebrow"><span class="eyebrow__line"></span>小档案</p>
              <h2>豆豆的六件事</h2>
            </div>
          </div>
          <ul class="pet-note">
            ${profileList()}
          </ul>
          <div class="reunion-note__links">
            <a class="text-link" href="#/stories/9">读《台风夜，蜡烛光里的故事》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/18">读《画本交换日》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>和狗相处的小提醒</h2>
            <p>遇到不认识的狗，先问主人“我可以摸它吗”，再把手慢慢伸过去，让它先闻一闻；不要从背后突然摸，也不要在它吃饭、睡觉时打扰。洗澡、吹风机和长途的车，都要有大人陪着；出门一定扣好牵引绳，听见“咔”一声才走，狗拉的便便要捡起来。这些也写进了故事里：豆豆怕过水，怕过台风，也在新地方的草地上一动不敢动。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};

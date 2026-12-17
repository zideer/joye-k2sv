import { friends, grownups, pets, classRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const spotlight = {
  joye: null,
  liwenyun: { id: 13, label: '第 13 篇 · 游泳结业：把脸放进水里' },
  fangjiatong: { id: 14, label: '第 14 篇 · 方嘉桐的坡道实验' },
  'du-yifei': { id: 15, label: '第 15 篇 · 蝉壳和杜一菲的画本' },
  yangyilu: { id: 4, label: '第 04 篇 · 豆豆洗澡，像下了一场小雨' },
  zhangshenpu: { id: 17, label: '第 17 篇 · 门框上的新线' }
};

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  const focus = spotlight[friend.id];
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ` : ''}${friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${focus ? `重点出场：${focus.label}` : '20 篇夏日日记，都是她写的'}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const grownupCard = (person) => `
  <article class="grownup-card grownup-card--photo" style="--grownup-color:${person.color};--grownup-soft:${person.soft}">
    <figure class="grownup-card__photo">
      <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    </figure>
    <div class="grownup-card__body">
      <span class="grownup-card__role">${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description)}</p>
      <div class="grownup-card__likes">${person.likes.map((like) => `<span>${like}</span>`).join('')}</div>
    </div>
  </article>
`;

const petSection = () => {
  const pet = pets[0];
  return `
    <section class="clover-rules teacher-spotlight" aria-labelledby="pet-title" id="pet" style="--clover-color:${pet.color};--clover-soft:${pet.soft}">
      <div class="clover-rules__visual">
        <img src="${asset(pet.image)}" alt="${escapeHTML(pet.alt)}" width="900" height="1200" loading="lazy" />
        <span class="clover-rules__stamp">${icon('heart')} 家里的新成员</span>
      </div>
      <div class="clover-rules__content">
        <p class="eyebrow"><span class="eyebrow__line"></span>一位四条腿的朋友</p>
        <h2 id="pet-title">豆豆：一只有两个“逗号”的小狗</h2>
        <p class="clover-rules__note">${escapeHTML(pet.description)}</p>
        <div class="profile__details">
          <div><span>品种</span><p>泰迪（贵宾犬）</p></div>
          <div><span>特征</span><p>白色卷毛 · 橙色斑块 · 两条眉毛像逗号</p></div>
          <div><span>会做的事</span><p>坐下 · 走左边 · 听见名字就跑回来</p></div>
        </div>
        <div class="profile__footer">
          <span class="profile__stories">重点出场：第 04、09、12、15、18、20 篇</span>
          <a class="text-link" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

export const charactersPage = {
  title: '人物介绍',
  description: '认识于佳宜、李文允、方嘉桐、杜一菲、杨依鹿、张申浦和小狗豆豆，以及米老师、娜塔莎老师、爸爸妈妈、爷爷奶奶、外婆和中一班的其他大人。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 中一班</p>
            <h1>中一班的朋友们</h1>
            <p class="characters-hero__subtitle">一个日记的作者，五个一起长大的朋友，两位不一样的老师，每天在门口等他们的大人，还有一只坐后排去青禾镇、在台风夜里发抖的小狗。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} ${friends.length} 位小朋友</span>
              <span>${icon('heart')} ${grownups.length} 位大人</span>
              <span>${icon('sun')} 中班暑假</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和中一班的朋友们">
            ${['joye', 'du-yifei', 'liwenyun', 'fangjiatong']
              .map((id) => friends.find((friend) => friend.id === id))
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 中一班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是六个“完美小孩”。有人太安静，有人太着急，有人一开口就把自己的想法说得很大声，也有人做什么都要先看一看别人的脸。</p>
          <p>但这个暑假，他们各自学会了一件事：李文允把脸埋进水里数到十二；方嘉桐用一块纸板试了三遍，才敢说“我知道了”；杜一菲在朋友害怕的时候，把自己的画撕下来送给她；杨依鹿把贴纸分给所有人；张申浦知道了“慢慢走”也可以是一种英雄。</p>
        </section>

        <section class="clover-rules teacher-spotlight" aria-labelledby="teachers-title" id="teachers">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('sun')} 两位老师</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
            <h2 id="teachers-title">米老师的一张小本子，和娜塔莎老师的 cicada</h2>
            <p class="clover-rules__note">米老师把中一班送到暑假门口。高高的马尾辫、米白色针织开衫和那枚向日葵胸针，和去年一样。放假前她给每个小朋友发了一个巴掌大的小本子：“这个暑假不用写满，记三样东西就好。”每人还拿到一张贴好邮票的明信片——投进邮筒，它就会回到幼儿园来。娜塔莎老师教大家说 summer、water 和 cicada，说 cicada 的时候，用手指在空气里画一道声波：“它在地下住好几年，只唱一个夏天。”</p>
            <div class="teacher-mini">
              <a href="#/characters#teacher-natasha">
                <img src="${asset('images/characters/teacher-natasha.webp')}" alt="娜塔莎老师：栗棕色自然卷中长发、圆脸、细圆框眼镜、穿姜黄色针织开衫、胸前别着红苹果徽章的外教老师" width="900" height="1200" loading="lazy" />
                <span>娜塔莎老师 · 外教</span>
              </a>
              <p>她走路慢慢的，笑起来声音很亮，喜欢和小朋友一起坐在地板上。她教大家用英语说“water”，也说“careful”——小心一点，不是因为害怕，是因为水有它自己的脾气。</p>
            </div>
            <a class="text-link" href="#/stories/3">读《泳池里的第一口气》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="profiles" aria-label="中一班的小朋友">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        ${petSection()}

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>妈妈把一只小狗抱回家，也把一份责任交给女儿；爸爸开着车穿过稻田，说“太阳还没把路晒软”；爷爷一天写一行节气，说“长得慢的东西，最容易被忘掉”；外婆把西瓜吊进井里，说“井是老天爷给的冰箱”。</p>
          </div>
          <div class="grownups-grid grownups-grid--photos">
            ${grownups.map((person) => grownupCard(person)).join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="class-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/waipo-yard.webp')}" alt="夏日傍晚的小院天井：青石板上摆着竹凳，葡萄架的影子斜斜落下，井口边放着一只木桶" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 中一班</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>贴在门后的小纸</p>
            <h2 id="class-rules-title">暑假里的五条小约定</h2>
            <p class="clover-rules__note">这五条是放假前一天，米老师念、小朋友一起点头定下的。字是老师写的，小手指印是每个人自己按的。第一条是大暑那天添上去的，因为班里有人在井边差点趴了下去。</p>
            <ol class="rules-list">
              ${classRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/7">读《大暑：一口井的凉》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="name-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/joye.webp')}" alt="于佳宜：齐肩黑发、左侧别着黄色星星发卡、背姜黄色小书包的小女孩" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('star')} 名字的故事</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>为什么叫于佳宜</p>
            <h2 id="name-title">“佳”是美好，“宜”是刚刚好</h2>
            <p class="clover-rules__note">爸爸说，他希望女儿开心多一点点，也不用太多，刚刚好就好。英文名 Joye，是暑期体验课上老师听到“Joy”时写下来的。到了五岁，她已经会把这个名字一笔一画写在小本子的封面上，虽然“宜”字的两点总是写到纸外面去。</p>
            <a class="text-link" href="https://zideer.github.io/joye-k1s1/#/stories/1">去小班读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>暑假读完了，大班还在前面。豆豆还会长大，蝉壳还在书架上，杜一菲的画本翻到了新的一页，张申浦还是跑得最快也最急的那一个。现在，先把这 20 个夏日读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事目录</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};

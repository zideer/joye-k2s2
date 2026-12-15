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
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 中一班 · 2023—2024 学年下学期</p>
      <h1 class="hero__title">你好，春天！<br /><span class="hero__name">我是于佳宜。</span></h1>
      <p class="hero__subtitle">这个学期，家里来了一只叫豆豆的小狗，幼儿园里有一篮需要照顾的蛋宝宝。我们在春分立鸡蛋，在谷雨种豆子，在运动会上看爸爸跑完最后一棒。三岁半的问题还没问完，我先掉了一颗牙。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从开学那天读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>35</strong><span>篇成长日记</span></div>
        <div><strong>5</strong><span>个故事章节</span></div>
        <div><strong>6</strong><span>位中一班朋友</span></div>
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
        <img src="${asset(placeholder)}" alt="初春的幼儿园门口，佳宜背着姜黄色书包走上台阶，米老师在二楼走廊招手，墙边的梅花开了一树" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 中班下学期</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('heart')} 豆豆来了</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“春天长一寸，我也长一寸。”</p>
        <span>—— 于佳宜，3 岁 7 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个学期</p>
    <h2>从“豆豆来了”，到“夏天说再见”</h2>
    <p class="semester-intro__lead">2024 年 2 月 26 日到 7 月 5 日。开学时，教室里还贴着过年的红窗花；放假前，我已经学会牵着豆豆的绳子走路。中间隔着的，是 35 个普通又不太普通的日子。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>2024 年 2 月 — 7 月</p></div>
      <div><span>年龄</span><p>3 岁 7 个月 → 3 岁 11 个月</p></div>
      <div><span>家里的变化</span><p>豆豆来了 · 我掉牙了</p></div>
      <div><span>大事件</span><p>护蛋活动 · 春季运动会 · 六一演出</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个开始换牙的小女孩，学着照顾别人</h2>
        <p>她喜欢豆豆、蛋宝宝和窗台上的蚕。她会给妈妈做早餐，会蹲下来陪难过的朋友，也会在豆豆走丢的那个傍晚，一声一声地喊它的名字。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 3 岁 7 个月 → 3 岁 11 个月</figcaption>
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
      <img src="${asset(placeholder)}" alt="家中的地板上，一只白色卷毛、身上点缀橙色斑块的小泰迪狗仰着头，两条小眉毛像两个逗号" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('heart')} 第一章 · 第 01—07 篇</span>
        <h2>一只叫豆豆的小狗</h2>
        <p>春节后，妈妈从同事家抱回一只泰迪狗。白色卷毛上点缀着橙色的斑，两条小眉毛像两个逗号。它夜里会叫，打疫苗会发抖，也会在门口把尾巴摇成一把小扇子。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里多了一个成员</p>
        <h3>它学得很慢，我等了很久</h3>
        <p>教豆豆“坐下”，佳宜教了七天：第一天肉干被抢走，第二天它站得更直，第三天它绕着她走了一圈。第七天，它忽然把小屁股一按，“咚”，坐下了。后来它又学会了走左边、不追鸭子，也学会了在听见自己名字的时候跑回来。</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/2">先读第 02 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[2, 3, 4, 7, 21, 31]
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
    <p class="special-safety">${icon('leaf')} 出门要扣好牵引绳，听见“咔”一声才算扣上；狗拉的便便要捡起来；遇到不认识的狗，先问主人能不能摸。</p>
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
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家</p>
          <h2>妈妈上班，爸爸跑步，奶奶做饭，爷爷种菜</h2>
          <p>妈妈还在万达商场的坚果柜台后面，围裙口袋里装着我画的卡片。爸爸参加了春季运动会，跑最后一棒。奶奶在清明包青团，在立夏给我称体重。爷爷在阳台上种豆子，说“种树的人，心里有以后”。</p>
          <a class="text-link" href="#/stories/20">读《母亲节的早餐》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(mom.image)}" alt="${escapeHTML(mom.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 妈妈 · 琦王花生的坚果柜台</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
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
        <h2>米老师还在，娜塔莎老师也在</h2>
        <p>米老师抱来一篮生鸡蛋，说“先学会轻轻地走路”。娜塔莎老师教大家说 spring、egg 和 snail，说的时候用手比一个小小的圆。</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">中一班班主任</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/characters#teacher-mi">看看米老师 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">外教老师</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/stories/14">读《春雨里的蜗牛》 ${icon('arrowRight')}</a>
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
        <h2>五个人，五种慢下来的方式</h2>
        <p>有人安静地照顾蛋宝宝，有人把蛋壳一层层收好，有人给蛋宝宝缝了一床小被子。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 这个学期，于家还住进了一位新成员：一只叫豆豆的泰迪狗。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>中班下学期，分成五段小路</h2>
      <p>从豆豆来到家里，到夏天站在门口。每一段都有自己的天气、问题和长大一点点的地方。</p>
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

const featuredIds = [2, 11, 18];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>35 篇小日记</p>
        <h2>从开学第一天的梅花，到暑假前的一声“再见”</h2>
        <p>一只小狗、一个蛋宝宝、一条蚕、一场运动会。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="35 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从“春天在门口”开始</strong>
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
        <span>分别关于一只小狗、一个摔碎的蛋，和一次最后一名</span>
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

const eggAndSportsFeature = () => `
  <section class="section mall-feature" id="events">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的两件大事</p>
      <h2>一篮生鸡蛋，和一条没有系好的鞋带</h2>
      <p>护蛋的三天，教室里的脚步都变慢了。春季运动会那天，爸爸跑了最后一棒，全场为他一个人喊加油。</p>
    </div>
    <div class="mall-feature__grid">
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset(placeholder)}" alt="教室的桌上放着一篮生鸡蛋，孩子们胸前挂着用纸盒和软布做的小蛋窝，慢慢地沿着地上的线走" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('heart')} 护蛋活动</span>
          <h3>我叫它“小圆”</h3>
          <p>米老师抱来一篮生鸡蛋，说这三天我们要当爸爸妈妈。吃饭带着，午睡带着，连去洗手间之前也要先把它安顿好。我给蛋宝宝画了两只闭着的眼睛，杨依鹿给它缝了一床小被子。</p>
          <a class="text-link" href="#/stories/9">读《蛋宝宝住进我的口袋》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset(placeholder)}" alt="幼儿园操场上的家长接力赛，爸爸穿着浅蓝色连帽衫跑最后一棒，佳宜站在跑道边举着两只手喊加油" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('star')} 春季运动会</span>
          <h3>最后一名，也是跑完了</h3>
          <p>爸爸报了家长接力赛，每天晚饭后在小区里练交接棒。比赛那天他跑最后一棒，鞋带开了也没有停下来。全场的小朋友一起喊加油，喊的不是第一名。</p>
          <a class="text-link" href="#/stories/18">读《爸爸的春季运动会》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
    <div class="mall-feature__note">
      <span>${icon('leaf')} 两件小事里的大道理</span>
      <p>护蛋教我们：照顾一样东西，要一直想着它。运动会教我们：跑得慢不要紧，跑完才要紧。这两句话，都比“你真棒”更有用。</p>
    </div>
  </section>
`;

const grandpaFeature = () => {
  const grandpa = grownupById('grandpa');
  return `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset(placeholder)}" alt="春天傍晚的小区，爷爷坐在梧桐树下摇蒲扇，佳宜在砖路上跳绳，影子被夕阳拉得很长" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的绿色小马扎</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的春天</p>
          <h2>“日子有了记号，就不白过”</h2>
          <p>春分那天，爷爷在楼下给我量影子，四十三厘米，写在一个小本子上。他说，一天量一次，你就看得见白天在长大。清明他带我放一只比自己还大的旧风筝；夏至他坐在树下摇蒲扇，说从明天起，夜晚会一天比一天长。</p>
          <p>他在阳台上种葱和小番茄，把种菜叫作“给泥土发工资”。他说：“种树的人，心里有以后。”${escapeHTML(grandpa.description.split('。')[1] ?? '')}。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>旧鸭舌帽 · 绿色小马扎 · 一个记天气的本子</p></div>
            <div><span>我们的约定</span><p>每天量一次影子，记一个数字</p></div>
          </div>
          <a class="text-link" href="#/chapters/3">走进第 3 章 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 放风筝要选没有电线、没有树的开阔地方。线绷紧的时候不要用手直接抓，风大时要慢慢收，最好有大人帮忙。</p>
    </section>
  `;
};

const cultureFeature = () => {
  const items = [
    {
      image: placeholder,
      alt: '清明前的厨房，奶奶在案板上揉青绿色的糯米面团，佳宜踮着脚往面团里加艾草汁',
      kicker: '清明',
      title: '绿要一点一点加',
      text: '奶奶说，艾草汁加急了就深了，深了就苦。青团要的是清香，不是苦味。',
      href: '#/stories/13'
    },
    {
      image: placeholder,
      alt: '立夏午后的小院，奶奶提着一杆老秤，佳宜坐在秤钩下挂着的竹篮里，脚离地一点',
      kicker: '立夏',
      title: '称一称我有多重',
      text: '三十八斤。奶奶说，立夏称一称，一夏天不瘦。后来我们斗蛋，我的蛋破了。',
      href: '#/stories/19'
    },
    {
      image: placeholder,
      alt: '端午的厨房，奶奶在包粽子，桌上摆着泡好的糯米、红枣和青绿的粽叶，佳宜手里拿着一只包歪的粽子',
      kicker: '端午',
      title: '三只漏米的粽子',
      text: '我包的粽子全漏了，奶奶说单独煮，给我吃。豆豆闻了闻，打了个很响的喷嚏。',
      href: '#/stories/27'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
          <h2>一团青绿，一杆老秤，一束艾草</h2>
          <p>这个春天，节日不是日历上的两个字。它们是手上的动作，是鼻子里的味道，是奶奶说的那些老话。</p>
        </div>
        <a class="text-link" href="#/culture">打开传统文化专题 ${icon('arrowRight')}</a>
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
      <p class="special-safety">${icon('sun')} 艾草、老秤、粽叶和热锅都由大人来用。小朋友可以帮着剥豆子、折粽叶、洗手，但不碰刀、不碰开水。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2024-02-26', title: '开学第一天，春天在门口', text: '走廊的窗花还没撕，二楼的梅花开了一树。', href: '#/stories/1' },
    { date: '2024-02-28', title: '豆豆来了', text: '一只鞋盒那么大的泰迪狗，眉毛像两个逗号。', href: '#/stories/2' },
    { date: '2024-03-26', title: '蛋宝宝住进我的口袋', text: '米老师抱来一篮生鸡蛋，说这三天我们当爸爸妈妈。', href: '#/stories/9' },
    { date: '2024-03-28', title: '方嘉桐的蛋宝宝碎了', text: '一摊蛋黄在瓷砖上摊开，像一个小小的太阳。', href: '#/stories/11' },
    { date: '2024-04-04', title: '清明：青团、风筝和一场小雨', text: '爷爷说，清明总要下雨，替人把想念洗一洗。', href: '#/stories/13' },
    { date: '2024-04-21', title: '门框上的新线', text: '门框上多了一道新线，五厘米。', href: '#/stories/16' },
    { date: '2024-04-30', title: '爸爸的春季运动会', text: '鞋带开了，他没有停下来。', href: '#/stories/18' },
    { date: '2024-06-01', title: '六一：舞台上的小星星', text: '在台下的人群里，我找到了妈妈。', href: '#/stories/26' },
    { date: '2024-07-05', title: '再见，中班', text: '成长册的最后一页是空白的，米老师说留给大班。', href: '#/stories/35' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的时间线</p>
        <h2>从“豆豆来了”，到“再见，中班”</h2>
        <p>一个三岁多的小孩，走过一个春天和一个开头很热的夏天。</p>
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
      <p>佳宜会舍不得一只蛋宝宝，会在朋友难过时先笑了一下、后来又去道歉，会在豆豆走丢的傍晚哭得说不出话。故事不急着讲道理，只把一个三岁多的小孩的一天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、中一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从一个小小孩的小事出发</h3>
        <p>一只狗学会坐下、一个蛋壳碎在地上、一根没有系好的鞋带。成长很少惊天动地，它更多藏在一个下午、一句“我吃一口，看它一眼”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>每篇后面有“写作小课堂”</h3>
        <p>每篇故事的感想之后，都有一栏写作技巧：用了哪种修辞，句子好在哪里。孩子可以照着例子，写自己的小狗、自己的蛋宝宝。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）和 K2-S2（中班下学期）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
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
        ${eggAndSportsFeature()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
      </div>
    </div>
  `
};

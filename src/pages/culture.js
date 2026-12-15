import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const placeholder = 'images/placeholder.svg';

const crafts = [
  {
    id: 'qingtuan',
    kicker: '清明',
    title: '一团青绿，一团糯米香',
    image: placeholder,
    alt: '清明前的厨房，奶奶在案板上揉青绿色的糯米面团，佳宜踮着脚往面团里加艾草汁，窗外下着小雨',
    stories: [13],
    lead: '艾草汁是绿色的。加一点，面团是浅浅的青；再加一点，就绿得像刚下过雨的草地。',
    paragraphs: [
      '清明前，奶奶把新鲜的艾草洗净、焯水，再放到石臼里捣。捣出来的汁是深绿色的，带着一点青草和药的味道。她说，青团的绿不能一次加够，要一点一点揉进去，急了就深了，深了就苦。',
      '糯米粉要用温水调，一边倒一边搅，搅成絮状再揉成团。面团揉到不粘手，揪一小块，捏成小碗，放进豆沙，收口，搓圆。奶奶的手腕一转，一个青团就好了，圆得像一枚小小的绿月亮。',
      '蒸笼上汽以后，青团一个个靠在一起，颜色从浅绿变成油亮的深绿。奶奶在每一个上面刷一层薄薄的油，说这样不粘叶，也好看。佳宜守着蒸笼数数，数到一百下，香味就从缝里钻出来了。',
      '青团凉一点才好吃。佳宜咬第一口时，豆沙是烫的，她张着嘴哈气，奶奶笑她：“心急吃不了好青团。”'
    ],
    activities: ['看看艾草的样子，闻一闻它的味道', '用绿色黏土和一粒小豆子，做一个“青团”', '数一数：一笼能放几个？'],
    safety: '艾草汁、蒸笼和热锅都由大人操作。小朋友可以揉面、放豆沙，但不碰刀、不靠近蒸气，刚出笼的青团要先晾一晾。'
  },
  {
    id: 'lixia',
    kicker: '立夏',
    title: '一杆老秤，和两个碰在一起的蛋',
    image: placeholder,
    alt: '立夏午后的小院，奶奶提着一杆老秤，佳宜坐在秤钩下挂着的竹篮里，脚尖刚好离开地面',
    stories: [19],
    lead: '立夏这天，奶奶从柜子顶上取下一杆老秤。秤杆上有细细的星点，像一条被刻过的小路。',
    paragraphs: [
      '立夏称人，是奶奶小时候就有的讲究。她说，立夏称一称，一夏天不瘦。竹篮挂在秤钩上，佳宜坐进去，两只手抓着篮边，脚尖一离地，就忍不住笑。奶奶眯着眼睛挪秤砣，说：“三十八斤。”然后在日历上记下来。',
      '称完人，就是斗蛋。每个人挑一个煮鸡蛋，装进彩线编的小网兜，挂在脖子上。斗的时候，两个人各握一个蛋，蛋头对蛋头，轻轻一碰，谁的先裂谁就输。',
      '张申浦的蛋最硬，连着赢了四个人，走路都挺着胸。佳宜的蛋第一次碰就裂了一道缝。她愣了一会儿，把蛋剥开，分成两半，一半给了旁边还没赢过的杜一菲。',
      '奶奶说，斗蛋不是为了赢，是为了记住：蛋壳很薄，里面很软。人也一样。'
    ],
    activities: ['让大人帮你称一次体重，记在日历上', '用毛线编一个装蛋的小网兜', '观察：鸡蛋是大头硬，还是小头硬？'],
    safety: '老秤和秤砣很重，要由大人提。煮鸡蛋、剥蛋壳时注意别烫手，蛋壳碎片要收好，不丢在地上。'
  },
  {
    id: 'duanwu',
    kicker: '端午',
    title: '一束艾草，三只漏米的粽子',
    image: placeholder,
    alt: '端午的厨房，奶奶在包粽子，桌上摆着泡好的糯米、红枣和青绿的粽叶，佳宜手里拿着一只包歪的粽子',
    stories: [27],
    lead: '端午前几天，门口就挂上了一束艾草。走过去的时候，衣袖会带起一阵苦苦的、清清凉凉的香。',
    paragraphs: [
      '粽叶要提前泡软，泡到能弯起来不裂。奶奶把两片叶子叠在一起，卷成一个尖尖的漏斗，装米、放枣，再把上面的叶子折下来盖住，用棉线一圈一圈扎紧。她包得很快，一分钟一个，棱角分明。',
      '佳宜包得很慢。第一个粽子米放太多，叶口合不上；第二个线没扎紧，一提起来就散了；第三个总算包住了，可是歪歪的，像个站着打瞌睡的小胖子。奶奶说：“这三个单独煮，给你吃。”',
      '端午还要系五彩绳。五种颜色的线并在一起，在手腕上绕两圈，打个结。奶奶说，要等到下雨才解下来，让雨水把它带走。佳宜每天都要看看手腕，盼着下一场雨。',
      '电视里在放龙舟。鼓声一响，几条船同时冲出去，桨叶一齐落水，水花溅得很高。爷爷说，划龙舟的人要听鼓，鼓快就快，鼓慢就慢，“一个人快没有用，一条船快才有用”。'
    ],
    activities: ['闻一闻艾草，把它画下来', '用彩线编一根自己的五彩绳', '看一段龙舟比赛，数一数船上有几个人'],
    safety: '煮粽子要用大锅和滚水，全部由大人操作。棉线、粽叶不要缠在手指上，五彩绳要系松一点，睡觉前取下来。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 中一班的春天</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>第 ${String(index + 1).padStart(2, '0')} 个节日</p>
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
    { id: 8, name: '春分', text: '白天和黑夜一样长。爷爷在楼下的砖地上立鸡蛋，鸡蛋站住了，影子是四十三厘米。' },
    { id: 15, name: '谷雨', text: '雨生百谷。阳台上的豆子泡了一夜，鼓出一个小小的白芽，像伸出来的一只脚。' },
    { id: 22, name: '小满', text: '麦子的颗粒开始饱满，但还没有熟透。爷爷说，小满就是“差一点点”，差一点点也很好。' },
    { id: 29, name: '夏至', text: '一年里白天最长的一天。太阳落得最晚，蝉叫得最响，影子缩到最短。' }
  ];
  return `
    <section class="section spring-feature" id="solar">
      <div class="spring-feature__grid">
        <figure class="spring-feature__image">
          <img src="${asset(placeholder)}" alt="春分的傍晚，小区楼下的砖地上，爷爷蹲着用铅笔量鸡蛋的影子，佳宜在旁边举着小本子" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('sun')} 爷爷的节气小本子</figcaption>
        </figure>
        <div class="spring-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>第四个专题 · 二十四节气</p>
          <h2>春天不是一天来的，是二十四天一天一天来的</h2>
          <p>爷爷有一个小本子，记天气，也记影子。春分那天他量了一次，谷雨那天又量了一次，夏至再量一次。数字加加减减，一年就在纸上走了一圈。</p>
          <ul class="rules-list">
            ${terms
              .map(
                (term) => `<li><span>${term.name}</span><p>${term.text} <a class="text-link" href="#/stories/${term.id}">读这一篇 ${icon('arrowRight')}</a></p></li>`
              )
              .join('')}
          </ul>
          <a class="text-link" href="#/chapters/5">走进夏天的第 5 章 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const relatedStories = () => {
  const ids = [13, 19, 27, 8, 15];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>五个关于节气和节日的故事</h2>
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
  description: '清明青团、立夏称人斗蛋、端午艾草粽子，还有春分到夏至的四个节气：中班下学期的传统文化小专题，记录佳宜和中一班的朋友们怎样看、怎样做、怎样安全地参与。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
            <h1>一团青绿，一杆老秤，<br />一束艾草。</h1>
            <p class="special-hero__lead">这个春天，中一班的教室里有三种味道：青团的艾草香、立夏煮鸡蛋的热气，还有端午门口那一束苦苦的清凉。它们不是课本上的名词，是奶奶的手、一杆老秤，和一次耐心的等待。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#qingtuan">清明</a>
              <a href="#lixia">立夏</a>
              <a href="#duanwu">端午</a>
              <a href="#solar">节气</a>
            </nav>
            <a class="button button--primary" href="#/stories/13">从青团开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset(placeholder)}" alt="清明前的厨房，奶奶在案板上揉青绿色的糯米面团，佳宜踮着脚往面团里加艾草汁" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一团青绿，一笼春天</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">传统文化不一定在很远的地方。它可能在奶奶的案板上，在柜子顶上那杆老秤上，也在门口一束被风吹动的艾草里。</p>
          <p>这个专题把第 8、13、15、19、22、27、29 篇放在一起，记录中一班怎样过清明、立夏和端午，也怎样跟着爷爷的小本子，从春分一直走到夏至。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${solarSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“传统文化”</h2>
            <p>不把传统写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以闻、可以揉、可以问；蒸笼、滚水、老秤和刀具，由大人来。故事里的每一种味道，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};

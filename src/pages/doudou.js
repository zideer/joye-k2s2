import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const stops = [
  {
    id: 'name',
    kicker: '第一站 · 名字',
    title: '两条像逗号的眉毛',
    image: 'images/placeholder.svg',
    alt: '春节后的客厅地板上，佳宜盘腿坐着，一只白色卷毛、身上有橙色斑块的小泰迪狗正仰头看她，两条小眉毛像两个逗号',
    paragraphs: [
      '春节刚过，妈妈从同事家抱回一只小狗。它只有一只鞋盒那么大，白色的卷毛上点缀着许多橙色的斑块，像有人把一小块一小块的橘子皮贴在了它身上。',
      '最特别的是它的两条小眉毛：短短的，弯弯的，一高一低，像两个小逗号。佳宜看着它，忽然就想起了奶奶煮的赤豆汤里浮着的那几颗豆子——于是它有了名字：豆豆。',
      '名字这个东西很奇怪。没有名字的时候，它只是一只小狗；有了名字以后，它就成了“我们家的”。'
    ]
  },
  {
    id: 'day',
    kicker: '第二站 · 一天',
    title: '豆豆的一天，从一声细细的“嗯”开始',
    image: 'images/placeholder.svg',
    alt: '清晨的家中，窗帘缝里漏进一条光，豆豆站在卧室门口伸懒腰，前爪往前伸得很长，佳宜在床上坐起来看它',
    paragraphs: [
      '早上六点半，豆豆会在卧室门口发出一声很细的“嗯”。不是叫，是那种把鼻子伸进门缝里挤出来的声音。佳宜一听见就醒了。',
      '上午它在阳台上晒太阳，把自己摊成一条长长的、卷毛的地毯。中午它在沙发底下睡觉，只露出一个屁股。傍晚是它一天里最精神的时候，因为它知道：要下楼了。',
      '夜里它睡在佳宜床边。它怕黑，总要挨得近一点。佳宜的手垂下来，能碰到它的耳朵。'
    ]
  },
  {
    id: 'learn',
    kicker: '第三站 · 学会',
    title: '它学了七天，才学会“坐下”',
    image: 'images/placeholder.svg',
    alt: '客厅地毯上，佳宜蹲着举着一小块零食，豆豆仰着头，前爪离地，尾巴摇成一片模糊的影子',
    paragraphs: [
      '教豆豆“坐下”，佳宜教了七天。第一天它抢走了肉干，第二天它站得更直，第三天它绕着佳宜走了一圈。第七天，它忽然把小屁股往下一按，“咚”，坐下了。',
      '后来它又学会了几件事：听见扣子“咔”一声才算扣好；出门要走左边；不追湖里的鸭子；散步的时候可以停下来闻东西，但不能一直拽。',
      '它始终没有学会的是：不乱咬拖鞋。这件事佳宜已经放弃了。她说：“它可能觉得拖鞋是它的。”'
    ]
  },
  {
    id: 'fear',
    kicker: '第四站 · 害怕',
    title: '它也会怕',
    image: 'images/placeholder.svg',
    alt: '公园的小桥上，一只黑色大狗从对面走来，豆豆缩在佳宜的腿后面，头贴着她的小腿',
    paragraphs: [
      '豆豆怕黑，怕打雷，怕洗澡时哗哗的水声，也怕比自己大的狗。它害怕的时候不会叫，只会把尾巴夹起来，身子往后缩。',
      '有一天在公园的小桥上，对面来了一只黑色的大狗。豆豆一下子躲到佳宜的腿后面，喉咙里发出很细的“嘤”。佳宜把它抱起来，说：“不怕，我在。”',
      '爷爷说，狗也会怕。它怕的时候，只要知道你在，就会慢慢好起来。'
    ]
  },
  {
    id: 'promise',
    kicker: '第五站 · 约定',
    title: '扣子要听见“咔”一声',
    image: 'images/placeholder.svg',
    alt: '小区门口的路灯下，佳宜蹲下来检查豆豆的牵引绳扣子，豆豆安静地坐着，尾巴轻轻扫着地面',
    paragraphs: [
      '豆豆走丢过一次。那天它追着一只猫钻进灌木丛，绳子上的扣子开了。佳宜在小区里喊了几十遍它的名字，天一点一点黑下来。',
      '最后她蹲下来，把声音放低，一遍一遍地叫。灌木里传出一声很细的“嘤”。它一直在那儿，只是害怕，不敢出来。',
      '从那以后，她们有了一个约定：每次出门，先听扣子响一声。听到“咔”，才走。'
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
  { label: '名字', value: '豆豆', note: '因为两条眉毛像两个逗号，也因为奶奶的赤豆汤' },
  { label: '品种', value: '泰迪', note: '白色卷毛，身上点缀许多橙色斑块' },
  { label: '到家', value: '2024 年 2 月 28 日', note: '春节后，妈妈从同事家抱回来' },
  { label: '喜欢', value: '肉干、拖鞋、晒太阳、闻电线杆', note: '还有佳宜放学回来的那一声门响' },
  { label: '害怕', value: '黑、打雷、洗澡水、大狗', note: '怕的时候会躲到佳宜腿后面' },
  { label: '会的事', value: '坐下、走左边、听名字', note: '学了七天，一次比一次稳' }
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
  const ids = [2, 3, 4, 7, 21, 27, 31, 33];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>豆豆出场的故事</p>
          <h2>八个日子，一只小狗</h2>
        </div>
        <a class="text-link" href="#/stories?category=pets">按“豆豆与动物”分类翻 ${icon('arrowRight')}</a>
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
    '豆豆是于家的一只泰迪狗：白色卷毛、橙色斑块、两条像逗号的眉毛。这里记着它到家的第一天、它学会的第一件事，和它走丢又找回来的那个傍晚。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>豆豆的小窝 · 第 02—31 篇</p>
            <h1>它叫豆豆，<br />是我家的小狗</h1>
            <p class="special-hero__lead">春节后，妈妈从同事家抱回一只泰迪狗。它只有一只鞋盒那么大，白毛上点缀着橙色的斑，两条小眉毛像两个逗号。这个春天，它学会了坐下，学会了走左边，也学会了在听见自己名字的时候，跑回来。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2024 年 2 月 28 日到家</span>
              <span>${icon('book')} 泰迪 · 白色卷毛</span>
              <span>${icon('heart')} 于家的小成员</span>
            </div>
            <a class="button button--primary" href="#/stories/2">从它来的那天读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/placeholder.svg')}" alt="家中的地板上一只白色卷毛、带橙色斑块的泰迪小狗仰头看人，两条小眉毛像两个逗号" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('heart')} 豆豆 · 插画待补</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">一只小狗不会说话。它用鼻子闻，用尾巴摇，用一声很细的“嗯”告诉你它想下楼。</p>
          <p>这个专题把它这一个春天的事收在一起：名字的来历、一天的时刻、学会的几件事、害怕的几样东西，还有一个关于“咔”的约定。插图还没有画好，先把文字留在这里。</p>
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
            <a class="text-link" href="#/stories/31">读《豆豆走丢了》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/21">读《豆豆第一次去公园》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>和狗相处的小提醒</h2>
            <p>遇到不认识的狗，先问主人“我可以摸它吗”，再把手慢慢伸过去，让它先闻一闻；不要从背后突然摸，也不要在它吃饭、睡觉时打扰。出门一定扣好牵引绳，听见“咔”一声；狗拉的便便要捡起来。这些都写进了故事里：豆豆怕过大狗，也走丢过一次。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};

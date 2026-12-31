/* ============================================================
   St. Thérèse of Lisieux: Five Chapters of Encountering Jesus
   ============================================================ */
window.STORY_CHAPTERS = [
  {
    id: 1,
    numLabel: '第一章',
    title: '微笑的奇蹟',
    yearTag: '1883 • 法國利雪 ‧ 童年與聖母的微笑',
    theme: 'theme-dawn',
    badge: {
      icon: '🌟',
      name: '信賴之星',
      summary: '在軟弱與恐懼中，經驗天主藉聖母的微笑賜下平安。'
    },
    steps: [
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'chibi_front.png',
        aura: 'warm',
        text: '1873 年，小德蘭出生在法國一個充滿愛與祈禱的家庭。然而四歲半那年，摯愛的母親離世，讓年幼的她心裡留下深深的思念。'
      },
      {
        type: 'line',
        speaker: '小德蘭（十歲）',
        sprite: 'emo_sad.png',
        aura: 'blue',
        text: '十歲那年，我生了一場奇特又嚴重的病，全身發抖、無法入睡……我覺得自己好渺小、好害怕，連話都快說不出來了。'
      },
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'act_pray.png',
        aura: 'gold',
        text: '姊姊們在床邊圍著聖母雕像流淚祈禱。小德蘭望著房間裡那尊純白的聖母像，在心底悄悄呼求天上的母親與耶穌。'
      },
      {
        type: 'minigame',
        gameType: 'starlight',
        title: '✨ 互動體驗：拾起信心之光',
        instruction: '點擊（或按空白鍵）收集 6 顆祈禱星光，陪伴生病的小德蘭仰望聖母與耶穌！',
        targetCount: 6,
        items: ['🙏 姐姐的禱聲', '💫 母親的祝福', '🕊️ 微小的信賴', '🕯️ 床畔的燭光', '🌸 溫柔的盼望', '☀️ 耶穌的臨在']
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'emo_joy.png',
        aura: 'rose',
        reaction: '✨ 奇蹟般的微笑！',
        text: '就在那一刻，聖母雕像突然散發出無法言喻的美麗光芒，朝我綻放出最溫柔的微笑！我所有的痛苦與恐懼，瞬間就消失了！'
      },
      {
        type: 'choice',
        speaker: '心靈小抉擇',
        sprite: 'act_think.png',
        prompt: '痊癒後的小德蘭深深體會到：天主離她好近。如果是你，會想對溫柔的耶穌說什麼呢？',
        options: [
          {
            label: '「耶穌，我把心裡最小的害怕都交給祢。」',
            replySprite: 'emo_happy.png',
            replySpeaker: '小德蘭',
            replyText: '是的！耶穌從不嫌棄我們軟弱；當我們像小孩子一樣撲向祂的懷抱，祂就親自成為我們的力量。',
            roses: 2
          },
          {
            label: '「耶穌，我想從今天開始，每天為祢做一件小事。」',
            replySprite: 'act_flower.png',
            replySpeaker: '小德蘭',
            replyText: '好美的心願！即使我們還是小小的人，只要帶著愛去做每件小事，耶穌都會露出最喜悅的微笑。',
            roses: 2
          }
        ]
      }
    ],
    reflection: {
      img: 'emo_happy.png',
      title: '與耶穌相遇（一）：軟弱中的溫柔擁抱',
      quote: '「一切都是恩寵。」',
      body: '十歲的病癒讓小德蘭明白，天主不是高高在上的嚴厲審判者，而是會俯身微笑、擁抱脆弱孩童的慈愛救主。',
      badgeText: '🌟 獲得神嬰小道徽章：【信賴之星】'
    }
  },
  {
    id: 2,
    numLabel: '第二章',
    title: '勇敢叩門',
    yearTag: '1887–1888 • 羅馬朝聖與利雪加爾默羅修院',
    theme: 'theme-rome',
    badge: {
      icon: '🕊️',
      name: '勇氣之鑰',
      summary: '十五歲勇敢向教宗祈求，為愛耶穌踏進加爾默羅修院。'
    },
    steps: [
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'act_pray.png',
        aura: 'gold',
        text: '1886 年聖誕夜，十三歲的小德蘭領受了「完全歸化」的恩寵。耶穌治癒了她的愛哭與敏感，在她心中點燃了「拯救靈魂、全心愛耶穌」的烈火。'
      },
      {
        type: 'line',
        speaker: '小德蘭（十五歲）',
        sprite: 'chibi_side.png',
        aura: 'warm',
        text: '我好想馬上進入利雪的加爾默羅隱修院，把整個生命獻給耶穌！可是修院院長和主教都說：「妳才十五歲，年紀太小了！」'
      },
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'emo_sad.png',
        aura: 'blue',
        text: '換作別人也許就放棄了，但小德蘭跟著敬愛的父親長途跋涉來到羅馬。即使旁人規定「不可對教宗開口說話」，她依然鼓起全部勇氣跪在教宗良十三世腳前！'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'act_pray.png',
        aura: 'rose',
        reaction: '💧 勇敢的眼淚',
        text: '「聖父！為了慶祝您的晉鐸金慶，請准許我在十五歲進入加爾默羅修院吧！只要您願意，大家都會答應的！」'
      },
      {
        type: 'minigame',
        gameType: 'pilgrimage',
        title: '👣 互動體驗：前往修院的小步履',
        instruction: '點擊按鈕（或按右方向鍵／空白鍵），陪十五歲的小德蘭走過 5 步信德之路，走向加爾默羅修院！',
        milestones: [
          { icon: '🏠', label: '告別利雪溫馨家園' },
          { icon: '⛪', label: '聖誕夜的歸化恩寵' },
          { icon: '🏛️', label: '羅馬跪求教宗良十三世' },
          { icon: '🙏', label: '靜靜等候天主的旨意' },
          { icon: '🌹', label: '1888 年 4 月踏入修院大門！' }
        ]
      },
      {
        type: 'choice',
        speaker: '心靈小抉擇',
        sprite: 'chibi_front.png',
        prompt: '教宗溫柔地說：「如果天主願意，妳就能進去。」等待了幾個月後，主教終於破例批准！你覺得小德蘭進修院最重要的目的為何？',
        options: [
          {
            label: '「為了單純愛耶穌，並為世界各地的靈魂和神父祈禱。」',
            replySprite: 'act_flower.png',
            replySpeaker: '小德蘭',
            replyText: '答對了！我踏進這道看似狹小的修院大門時，心裡明白：我是為愛耶穌、為拯救靈魂而來的！',
            roses: 3
          },
          {
            label: '「為了躲開外面的世界，尋找清靜舒適的生活。」',
            replySprite: 'act_comfort.png',
            replySpeaker: '小德蘭',
            replyText: '其實修院裡冬冷夏熱、克苦重重呢！讓我甘心留下的不是舒適，而是對耶穌最真摯的愛。',
            roses: 2
          }
        ]
      }
    ],
    reflection: {
      img: 'chibi_side.png',
      title: '與耶穌相遇（二）：為愛踏出的勇敢一步',
      quote: '「如果天主願意，妳就能進去。」',
      body: '愛耶穌不是等到我們「夠大、夠完美」才開始。十五歲的小德蘭憑著單純信賴，勇敢叩響了屬於她的聖召之門。',
      badgeText: '🕊️ 獲得神嬰小道徽章：【勇氣之鑰】'
    }
  },
  {
    id: 3,
    numLabel: '第三章',
    title: '神嬰小道與微小玫瑰',
    yearTag: '1893–1895 • 利雪加爾默羅修院日常',
    theme: 'theme-garden',
    badge: {
      icon: '🌹',
      name: '微小玫瑰',
      summary: '發現「神嬰小道」，把每個日常小犧牲化作獻給耶穌的花朵。'
    },
    steps: [
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'act_think.png',
        aura: 'warm',
        text: '在修院裡，小德蘭過著平凡無奇的生活。身為默默無聞的年輕修女，她知道自己無法像大聖人那樣周遊世界或成就轟轟烈烈的偉業。'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'emo_sad.png',
        aura: 'blue',
        text: '我好渺小，怎麼爬得上成聖的陡峭階梯呢？於是我翻開聖經，竟然看見耶穌溫柔的回答：「誰若微小，請到我這裡來！」'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'emo_joy.png',
        aura: 'gold',
        reaction: '💡 發現天國電梯！',
        text: '啊！原來我不用自己拚命爬樓梯——耶穌的雙臂就是帶我升上天國的「電梯」！這條既短又直的路，就是「神嬰小道」！'
      },
      {
        type: 'choice',
        speaker: '修院裡的小考驗',
        sprite: 'emo_anger.png',
        prompt: '在寒冷的洗衣房裡，一位脾氣急躁的修女不小心把冰冷的髒水濺了小德蘭滿臉！心中瞬間湧起委屈，小德蘭該怎麼做呢？',
        options: [
          {
            label: '忍住不擦臉、不抱怨，反而給她一個最溫暖的微笑，把這份小犧牲獻給耶穌。',
            replySprite: 'act_comfort.png',
            replySpeaker: '小德蘭',
            replyText: '太棒了！那位修女一直以為我特別喜歡她呢！原來每一個吞下的小委屈，都是耶穌最珍愛的玫瑰花。',
            roses: 3
          },
          {
            label: '立刻皺起眉頭提醒她小心一點，並默默走開避開她。',
            replySprite: 'act_think.png',
            replySpeaker: '小德蘭',
            replyText: '我一開始也會有點生氣呀！但一想到耶穌在十字架上的溫柔，我就決定把這口氣轉化成一個微笑，悄悄送給耶穌。',
            roses: 2
          }
        ]
      },
      {
        type: 'minigame',
        gameType: 'scatter',
        title: '🌹 互動體驗：盛撒微小玫瑰花',
        instruction: '點擊浮起的 6 個平凡日常小事（或按空白鍵），將每一個微小的愛與犧牲化作玫瑰花獻給耶穌！',
        deeds: [
          '📌 悄悄拾起地上的針',
          '😊 給煩躁姊妹一個微笑',
          '🫧 默默忍受冰冷的洗衣水',
          '🙏 為遠方傳教士輕聲祈禱',
          '🤐 不為自己受的委屈辯解',
          '🤍 睡前把一切交託耶穌'
        ]
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'act_flower.png',
        aura: 'rose',
        reaction: '🌹 滿滿的玫瑰花！',
        text: '我看見每一朵小花都升到耶穌身邊了！沒有什麼事太微不足道——只要懷著愛去撿起一根針，也能拯救一個靈魂！'
      }
    ],
    reflection: {
      img: 'act_flower.png',
      title: '與耶穌相遇（三）：在微小事上遇見祂',
      quote: '「耶穌不看我們所做事情的大小，只看我們懷著多少愛去做。」',
      body: '小德蘭雖然無法行驚天動地的大事，卻把生活裡每一次忍耐、微笑與祈禱變成玫瑰花瓣，教會了全世界最平易近人的成聖之路。',
      badgeText: '🌹 獲得神嬰小道徽章：【微小玫瑰】'
    }
  },
  {
    id: 4,
    numLabel: '第四章',
    title: '在教會的心中，我將成為愛',
    yearTag: '1895–1897 • 寫作《一朵小白花》與暗夜信德',
    theme: 'theme-candle',
    badge: {
      icon: '🪶',
      name: '愛火羽筆',
      summary: '在病痛與暗夜中寫下不朽靈修名著，宣告「我的聖召就是愛」。'
    },
    steps: [
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'act_write.png',
        aura: 'warm',
        text: '服從院長的吩咐，小德蘭在忙碌與微弱的燭光下，一筆一劃寫下自己的靈魂回憶錄——這本小冊子就是後來感動億萬人的《一朵小白花》。'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'act_think.png',
        aura: 'gold',
        text: '我曾渴望當傳教士、當司鐸、當殉道者，卻因身為弱小修女而感嘆。直到某天，我讀到聖保祿《格林多前書》第十三章愛的頌歌……'
      },
      {
        type: 'minigame',
        gameType: 'journal',
        title: '🪶 互動體驗：寫下《一朵小白花》愛之宣言',
        instruction: '依序點擊 4 段發光的金色手稿（或按空白鍵），幫小德蘭寫下她與耶穌相遇最震撼的領悟！',
        verses: [
          '① 我明白了教會有一顆心，這顆心燃燒著愛火。',
          '② 唯有愛，才能推動教會內所有的肢體前行。',
          '③ 啊，耶穌，我的愛！我終於找到了我的聖召！',
          '④ 我的聖召就是愛——在教會的心中，我將成為愛！'
        ]
      },
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'emo_sad.png',
        aura: 'blue',
        text: '1896 年復活節前夕，小德蘭開始咳血，罹患了當時無法醫治的肺結核。更煎熬的是，她同時陷入漫長的「信德暗夜」，彷彿感受不到天國的光亮。'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'act_cross.png',
        aura: 'rose',
        reaction: '✝️ 暗夜中的微笑',
        text: '即使身體劇痛、四周漆黑，我依然緊握十字架，默默保持靜默與喜樂。因為耶穌就坐在我的餐桌旁，我願為尚未認識祂的人獻上這份痛苦！'
      },
      {
        type: 'choice',
        speaker: '心靈小抉擇',
        sprite: 'act_cross.png',
        prompt: '當生命遇到低谷或「感覺不到天主」的暗夜時，小德蘭的芳表帶給我們什麼力量？',
        options: [
          {
            label: '「即使看不見光，依然信賴耶穌並把微笑留給身邊的人。」',
            replySprite: 'emo_happy.png',
            replySpeaker: '小德蘭',
            replyText: '是的！在黑夜裡依然選擇信賴與去愛，正是我們能獻給耶穌最珍貴的禮物。',
            roses: 3
          },
          {
            label: '「輕聲對耶穌說：主，我雖軟弱，但我仍然愛祢。」',
            replySprite: 'act_pray.png',
            replySpeaker: '小德蘭',
            replyText: '這句短短的祈禱已經足夠感動天主的心了！耶穌聽見每一個在暗處呼喚祂的聲音。',
            roses: 3
          }
        ]
      }
    ],
    reflection: {
      img: 'act_write.png',
      title: '與耶穌相遇（四）：黑夜裡不滅的愛火',
      quote: '「在我的慈母教會心中，我將成為愛！」',
      body: '小德蘭雖從未踏出修院遠行，她的祈禱與愛火卻擁抱整個世界；正因如此，教會尊奉她為「普世傳教主保」與「教會聖師」。',
      badgeText: '🪶 獲得神嬰小道徽章：【愛火羽筆】'
    }
  },
  {
    id: 5,
    numLabel: '第五章',
    title: '天上的玫瑰花雨',
    yearTag: '1897 年 9 月 30 日 • 24 歲的永恆承諾',
    theme: 'theme-heaven',
    badge: {
      icon: '👑',
      name: '玫瑰花雨之約',
      summary: '領受小德蘭臨終的玫瑰承諾，解鎖 SSR 聖像卡、祈禱文與歷史真容。'
    },
    steps: [
      {
        type: 'line',
        speaker: '旁白',
        sprite: 'act_cross.png',
        aura: 'gold',
        text: '1897 年 9 月 30 日傍晚，二十四歲的小德蘭凝視著手中的耶穌苦像，臉上綻放出不可思議的喜樂與光彩。'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'emo_happy.png',
        aura: 'rose',
        reaction: '✨ 永恆的相遇',
        text: '「我的天主……我愛祢！」這是我留在人間的最後一句話。但我的使命並沒有結束——相反地，現在才正要開始！'
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'act_flower.png',
        aura: 'gold',
        text: '我曾許下諾言：「我死後，我要降下一場玫瑰花雨！我要在天上廣施恩惠，幫助每一個特來祈助、渴望遇見耶穌的人。」'
      },
      {
        type: 'minigame',
        gameType: 'roserain',
        title: '🌧️🌹 終章祈禱：盛撒天上的玫瑰花雨',
        instruction: '點擊夜空 6 次（或按空白鍵），讓小德蘭向你、家人與全世界撒下祝福的玫瑰花雨！',
        blessings: [
          '🌹 願平安臨於你的家庭',
          '🕊️ 願溫柔醫治疲憊的心',
          '✨ 願日常小事閃耀愛火',
          '🙏 願遠方靈魂遇見耶穌',
          '💛 願謙誠與喜樂常伴你',
          '👑 聖女小德蘭，請為我們祈禱！'
        ]
      },
      {
        type: 'line',
        speaker: '小德蘭',
        sprite: 'chibi_front.png',
        aura: 'rose',
        reaction: '🎉 全珍藏解鎖！',
        text: '謝謝你陪我走完這段神嬰小道之旅！我把「SSR 聖像卡」、「向小德蘭祈禱文」和我的歷史照片都放進珍藏館送給你——願耶穌的愛永遠陪伴你！'
      }
    ],
    reflection: {
      img: 'act_cross.png',
      title: '與耶穌相遇（五）：一生的愛，化作不息的花雨',
      quote: '「請你盛撒你的玫瑰花雨，給那些特來向你祈助的人。」',
      body: '恭喜完成五章旅程！現在就打開「聖女小德蘭珍藏館」，翻轉欣賞閃耀的 SSR 聖像卡、誠心誦唸祈禱文，並瞻仰聖女的歷史真容吧。',
      badgeText: '👑 獲得終章徽章：【玫瑰花雨之約】＋ 解鎖全套珍藏！',
      isFinale: true
    }
  }
];

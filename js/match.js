(function (CM) {
  "use strict";

  const MATCH_COMMENTS = {
    vi: [
      [
        "Chuẩn từng giọt!",
        "Hai màu khớp hệt nhau!",
        "Ủa, ai cho màu mẫu soi gương ở đây vậy?",
        "Định góp ý một câu mà soi mãi chẳng ra lỗi.",
        "Xin chữ ký lên cán dao được không ạ?",
        "Cho hỏi màu nào là mẫu? Hỏi thật đấy.",
        "Xin phép cất kính lúp. Khớp rồi!",
        "Pha thế này thì ban giám khảo biết bắt bẻ gì đây?",
        "Trời ơi xuất sắc quá, chắc chắn không phải ăn may đâu ha?",
        "Đỉnh nóc kịch trần, ban giám khảo xin phép đi pha trà đá.",
        "Mắt bạn gắn máy đo quang phổ hay gì vậy trời?",
        "Tuyệt vời đến mức tôi hơi nghi bạn dùng phần mềm soi mã HEX.",
        "Giống nhau như hai giọt nước, mỗi tội đây là hai giọt sơn.",
        "Không chê được chữ nào, dù bình thường tôi khó tính lắm luôn.",
        "Xin bái phục! Hay bạn pha hộ luôn đề vòng sau đi?",
        "Chuẩn không cần chỉnh, chỉnh nữa là lệch liền đó nha.",
        "Đẹp quá trời quá đất, nhìn mà tức vì không bắt bẻ được gì!",
        "Tưởng dễ lắm à? Ừ, qua tay bạn tự nhiên trông dễ thật.",
        "Hoàn hảo 100%, chắc tối qua ngủ mơ thấy công thức hả?",
        "Khen thật lòng luôn á, lần đầu tiên không cần nói giảm nói tránh.",
        "Màu mẫu vừa khóc vì tìm thấy bản sao hoàn hảo của đời mình.",
        "Thôi khỏi thi nữa, trao luôn cúp vàng cho bạn về sớm.",
        "Tỉ lệ đẹp như sách giáo khoa, sách còn phải xin phép chép lại.",
        "Mình không muốn khen quá đâu, nhưng mà đỉnh thật sự đấy!",
        "Cầm dao trộn như cầm đũa phép, quẹt cái ra luôn 100%.",
        "Trăm điểm không có nhưng, có nhưng cũng chẳng biết chê chỗ nào.",
        "Xịn thế này chắc là chơi lại lần thứ mấy rồi đúng không? Nói thật đi!",
        "Màu khớp đến mức máy chấm điểm tưởng mình bị đứng hình."
      ],
      [
        "Tinh mắt đấy, chỉ lệch chút thôi!",
        "Suýt trùng màu rồi!",
        "Đẹp lắm. Cái giọt cuối hơi thích gây chú ý thôi.",
        "Mới liếc thì giống, nhìn lâu thì… cũng gần lắm rồi.",
        "Tôi đã định cho điểm tuyệt đối. Rồi tôi đeo kính.",
        "Màu mẫu vừa phải nhìn lại bảng tên của mình.",
        "Xích lại một tẹo là hai màu mặc đồ đôi được rồi.",
        "Khen thật lòng nhé. Còn tí xíu kia để mai khen nốt.",
        "Ôi gần lắm rồi á, chỉ thiếu đúng một cái chớp mắt của sự hoàn hảo.",
        "Đẹp xuất sắc luôn, nếu không đặt cạnh màu mẫu thì chắc 100% rồi!",
        "Chín mươi mấy phần trăm lận, phần còn lại chắc để dành cho khiêm tốn.",
        "Gần như hoàn hảo, chỉ hơi lệch đúng chỗ người khó tính hay nhìn.",
        "Nhìn qua tưởng anh em sinh đôi, nhìn kỹ mới biết sinh khác năm.",
        "Giỏi lắm rồi nha, còn 1-2% kia coi như thuế sáng tạo đi.",
        "Chút xíu nữa thôi là hoàn hảo, tiếc ghê, suýt nữa được vỗ tay đứng dậy.",
        "Màu đẹp quá trời, nhưng mà màu mẫu vẫn giữ thái độ xã giao.",
        "Cố lên bạn ơi, chỉ còn cách 100% đúng một giọt 'biết thế lúc nãy'.",
        "Hơi lệch nhẹ một milimét tâm hồn, nhưng tổng thể vẫn rất sang nha!",
        "Thật ra giống lắm rồi, chỉ tại cái máy chấm nó sống nguyên tắc quá.",
        "Tạm chấp nhận được chữ 'suýt', mà 'suýt' thì chưa lấy được điểm tối đa.",
        "Cũng ra gì và này nọ đấy, mỗi tội giọt cuối hơi tự tin thái quá.",
        "Nếu tắt đèn đi thì hai màu giống nhau y đúc luôn đó!",
        "Mắt bạn tinh ghê, chỉ hơi ưu ái một tông màu hơn xíu thôi.",
        "Gần chạm đỉnh rồi, tiếc là đỉnh núi hôm nay hơi trơn.",
        "Khá khen cho sự nỗ lực! Tiếc là đề bài không chấm điểm nỗ lực.",
        "Chơi hệ tâm linh thêm tí nữa là khéo khớp 100% rồi đấy.",
        "Đẹp không tì vết… trừ đúng một vết nhỏ xíu ở chỗ so màu.",
        "Chúc mừng bạn gia nhập câu lạc bộ 'biết thế đừng thêm giọt cuối'."
      ],
      [
        "Đúng hướng rồi, thử chỉnh từng giọt nhé.",
        "Khá gần rồi! So hai màu thêm lần nữa nhé.",
        "Cùng họ màu đấy. Chắc ngồi khác mâm.",
        "Nhận ra nét gia đình rồi. Giọt nào giống bên ngoại thế?",
        "Màu mẫu gật đầu chào. Có quen, chưa thân.",
        "Đúng phố rồi đấy, tìm thêm số nhà nhé.",
        "Hai màu có hẹn. Một bên đến nhầm quán.",
        "Cho hai màu đứng sát lại xem bên nào cần đổi áo.",
        "Cũng có nét giống đó… nếu đứng xa ba mét và nheo mắt lại.",
        "Ý tưởng rất tốt, mỗi tội tay pha hơi đi theo tiếng gọi con tim.",
        "Cảm ơn bạn đã mang đến một góc nhìn mới mẻ cho màu mẫu.",
        "Màu này nhìn cũng ổn áp đấy, chỉ là ổn áp cho một bức tranh khác.",
        "Đúng tông rồi nha, chỉ hơi chệch nhẹ sang… hành tinh hàng xóm.",
        "Bạn pha rất có cá tính! Cá tính đến mức màu mẫu hơi ngại làm quen.",
        "Thôi cũng có cố gắng, ít ra hai màu vẫn cùng thuộc bảng tuần hoàn ánh sáng.",
        "Nửa giống nửa lạ, kiểu người quen cũ lâu năm không gặp.",
        "Nhìn kỹ thì thấy hai màu đang giữ khoảng cách an toàn với nhau.",
        "Khen cho tinh thần lạc quan của bạn khi bấm nút chấm điểm!",
        "Màu mẫu bảo: 'Chắc bạn nhớ nhầm mình hồi năm ngoái rồi.'",
        "Đẹp theo kiểu trừu tượng! Chỉ hơi khó giải thích với người ra đề.",
        "Có vẻ bạn thích màu này hơn màu đề bài đúng không? Nói nhỏ nghe nào.",
        "Tạm ổn cho vòng khởi động, giờ mình bắt đầu pha thật nha?",
        "Màu bạn pha rất dịu dàng, còn đề bài thì hơi nghiêm khắc quá đáng.",
        "Trông cũng na ná, giống như trà sữa ít đường với trà sữa 100% đường vậy.",
        "Cũng suýt thì nhận họ hàng, tiếc là xét nghiệm sắc độ chưa khớp.",
        "Đường còn dài, nhưng ít nhất bạn không đi lùi là mừng rồi!",
        "Gần tới đích rồi đó, chỉ cần quay đầu xe khoảng ba mươi độ thôi.",
        "Màu này mang đi sơn tường đẹp lắm, còn đi thi thì… thôi mình thử lại ha."
      ],
      [
        "Màu còn lệch khá xa. Thử so từng lọ với màu đích nhé.",
        "Chưa trúng màu rồi! Nhìn lại tỉ lệ từng màu nhé.",
        "Đẹp nha. Đề cho màu gì ấy nhỉ?",
        "Nếu đề là màu bên này thì mình thắng đậm.",
        "Màu mẫu nhắn: “Ủa, mình có hẹn mà?”",
        "Tác phẩm rất có chính kiến. Đề bài cũng vậy.",
        "Màu này xứng đáng có đề riêng. Đề này thì hơi khó nhận họ.",
        "Xin chúc mừng, bạn vừa tìm được màu cho vòng khác!",
        "Ôi sáng tạo quá trời! Tiếc là trò chơi lại chấm theo màu mẫu.",
        "Cảm ơn bạn đã dũng cảm đi ngược lại mọi quy luật của đề bài.",
        "Hai màu này đứng cạnh nhau nhìn như hai người lạ đi chung thang máy.",
        "Thật ngưỡng mộ sự tự tin của bạn lúc bấm nút Chấm điểm luôn á!",
        "Chắc bạn pha bằng trực giác? Trực giác hôm nay hơi đi chơi xa xíu.",
        "Màu mẫu vừa xin phép rời khỏi cuộc trò chuyện này.",
        "Không sao đâu, nghệ thuật chân chính thường hay bị hiểu lầm như vậy.",
        "Bạn pha màu này chắc để thử lòng kiên nhẫn của ban giám khảo đúng không?",
        "Đẹp theo một cách rất riêng… riêng đến mức không liên quan gì tới đề.",
        "Ủa lúc khuấy bạn có nhắm mắt thử thách bản thân không vậy?",
        "Ít ra bạn đã chứng minh được: cho đại nhiều giọt vẫn ra được một màu!",
        "Màu này nhìn rất có câu chuyện, tiếc là lạc sang bộ truyện khác rồi.",
        "Thôi đừng buồn, biết đâu ngày mai đề bài sẽ đổi ý theo màu của bạn.",
        "Chắc màn hình nhà bạn đang bật chế độ lọc ánh sáng xanh đúng không?",
        "Pha xong chắc bạn cũng bất ngờ lắm ha? Tôi cũng vậy nè.",
        "Xin lỗi đã làm phiền, nhưng hình như bạn đang chơi chế độ Pha tự do ở tab Match.",
        "Độ lệch này không tính bằng phần trăm nữa mà tính bằng cây số rồi.",
        "Màu rất nổi bật! Chỉ là nổi bật theo hướng… hoàn toàn đối lập.",
        "Không giống màu mẫu chút nào, nhưng khen cho tinh thần dám nghĩ dám pha!",
        "Thôi mình bấm Chơi lại nhẹ nhàng như chưa có chuyện gì xảy ra nhé?"
      ]
    ],
    en: [
      [
        "Spot on, down to the last drop!",
        "The two shades match perfectly!",
        "Which one is the sample again? Seriously.",
        "I brought a magnifier. Waste of a trip.",
        "Could you sign my palette knife?",
        "Oh good, the swatch has found its twin.",
        "I had a whole critique ready. There goes that.",
        "Even the judge ran out of nitpicks.",
        "Whoa, 100%! Totally skill and definitely not pure luck, right?",
        "Flawless. The judges are quietly packing up their notebooks.",
        "Do you have a spectrophotometer built into your eyeballs?",
        "So exact I’m half-convinced you peeked at the HEX code.",
        "Identical twins—one just happens to be wet paint.",
        "Not a single flaw, and trust me, I looked really hard for one.",
        "Respect. Want to mix the next round for us too?",
        "Perfection! Don’t you dare add one more drop.",
        "Suspiciously good. How many retries did that take? Be honest.",
        "You made that look effortless, which is mildly annoying.",
        "100%! Did the recipe visit you in a dream last night?",
        "Genuine applause—for once I don’t need polite phrasing.",
        "The target color just teared up finding its soulmate.",
        "Pack it up, folks, give this artist the trophy already.",
        "Textbook proportions. Even the textbook wants to copy your notes.",
        "I hate admitting it, but that mix is ridiculously good.",
        "Swirling that knife like a magic wand—bam, 100%.",
        "Zero complaints. Not even a tiny passive-aggressive 'almost.'",
        "The scoring engine froze for a second wondering if it copied itself.",
        "Pure magic. Please teach my eyes whatever trick you just used."
      ],
      [
        "Sharp eye! Just a shade off.",
        "So close to a perfect match!",
        "Lovely. That last drop does like attention.",
        "I nearly gave it full marks. Then I put my glasses on.",
        "The sample just checked its own name tag.",
        "One tiny adjustment and they can swap outfits.",
        "Almost twins. I can spot the mischievous one.",
        "I’ll save the last bit of applause for the last drop.",
        "So close! Just one blink away from perfection.",
        "Gorgeous! As long as nobody puts it next to the target, it’s 100%.",
        "Ninety-something percent—saving that last sliver for humility, I see.",
        "Nearly flawless, except right where nitpicky people always look.",
        "Looks like twins at a glance, cousins upon closer inspection.",
        "Great job! Let’s call that missing 2% an 'artistic signature.'",
        "Ouch, just shy of a standing ovation. Still very classy though!",
        "Super pretty mix, though the target is still keeping things polite.",
        "Just one 'I knew I shouldn’t have added that' drop away from 100%.",
        "Off by a millimeter of soul, yet still undeniably chic.",
        "Honestly, they’re basically identical—the grading algorithm is just dramatic.",
        "So close to 'nailed it,' yet stuck in the 'almost' waiting room.",
        "Very impressive, though that final drop had main-character syndrome.",
        "Turn the lights off and nobody will ever know the difference!",
        "Great instincts—just slightly biased toward one jar.",
        "Almost at the summit, pity the last step was a bit slippery.",
        "A for effort! Too bad the score only counts pigment.",
        "One tiny nudge and you’d have fooled even the palette.",
        "Spotless… aside from that one tiny spot we’re ignoring.",
        "Welcome to the 'wish I hadn’t added that last drop' club."
      ],
      [
        "Getting close. Try adjusting one drop at a time.",
        "Nearly there! Compare the two shades again.",
        "Family resemblance. Different table at the reunion.",
        "Right street. Now for the house number.",
        "They’ve met, but they’re not on first-name terms.",
        "The swatches had a date. One got the café wrong.",
        "These two could pass for cousins.",
        "Hold them together. Who needs a change of outfit?",
        "They really do look alike… from across the room if you squint.",
        "Great concept! Your hand just followed its heart instead of the target.",
        "Thank you for offering such a bold reinterpretation of the prompt.",
        "Lovely shade! It would really shine in a completely different painting.",
        "Right neighborhood, slightly parked in the neighbor’s driveway.",
        "So much personality! The target seems a little shy around it.",
        "At least both colors exist in the visible light spectrum. That’s a start!",
        "Half familiar, half stranger—like bumping into an old classmate.",
        "Look closely: the two swatches are politely keeping social distance.",
        "I truly admire your optimism when you clicked Done.",
        "The target says: 'I think you’re remembering how I looked last year.'",
        "Abstract! Very brave, though slightly hard to defend to the judges.",
        "Be honest—you just liked this color better than the prompt, didn’t you?",
        "Solid warm-up round! Ready to mix the actual target now?",
        "Such a gentle mix. Shame the target is in a stricter mood.",
        "Similar, in the same way iced tea is similar to espresso.",
        "Almost related, though the pigment DNA test came back inconclusive.",
        "Still a way to go, but hey, at least you’re not going backwards!",
        "Almost there—just a casual 30-degree U-turn needed.",
        "Great wall paint! For this match round though… maybe another try?"
      ],
      [
        "Still a way off. Compare each paint with the target.",
        "Missed the shade this time. Take another look at the proportions.",
        "Gorgeous. Remind me what the target was?",
        "A clear winner for a completely different target.",
        "The sample called. It thought you had plans.",
        "An independent artistic vision. Very independent.",
        "This shade deserves a challenge of its own.",
        "Keep that one for a different round!",
        "So creative! Pity the game insists on grading against the sample.",
        "Thank you for bravely defying every single hint of the target.",
        "These two look like strangers sharing an awkward elevator ride.",
        "I genuinely respect the confidence it took to hit Done.",
        "Mixing by pure intuition today? Intuition seems to be on vacation.",
        "The target swatch has politely left the chat.",
        "Don’t worry, true avant-garde artists are rarely understood at first.",
        "Did you mix this just to test the judge’s blood pressure?",
        "Unique in its own special way… completely unrelated to the prompt.",
        "Wait—did you do a blindfolded challenge for this round?",
        "At least you proved that random drops definitely make a color!",
        "A shade with a story! Just from an entirely different book.",
        "Cheer up—maybe tomorrow’s target will change its mind to match yours.",
        "Quick check: is your screen’s night-shift filter turned all the way up?",
        "Bet you were surprised by the result too. Same here!",
        "Sorry to interrupt, but I think Free-Mix mode is one tab over.",
        "This gap isn’t measured in percentages anymore—it’s in zip codes.",
        "Very bold! Boldly sprinting in the exact opposite direction.",
        "Zero resemblance, 100% commitment to chaos. Respect.",
        "Let’s quietly hit Retry and pretend this mix never happened."
      ]
    ]
  };

  const {
    BASE_PAINTS,
    JAR_ORDER,
    CONFIG,
    EDIT_LABELS,
    AUTO_MIX_LABELS,
    STRINGS,
    SEASONS,
    SEASON_FAMILIES,
    HINT_LABELS,
    MATCH_STRINGS,
    MATCH_ABOUT,
    lc,
    esc,
    hex2rgb,
    toHex,
    rgbToAbsorbance,
    deltaE,
    mixColors,
    nameOf,
    store,
    resolveInitialLang,
    loadHandedness,
    saveHandedness,
    loadPalettes,
    buildKeepMask,
    removeSavedColors,
    createPaintField,
    createRenderer,
    createKnifeController,
    createAudioEngine,
    baseCanvas,
    createSeasonPopover,
    createPaletteSheet,
    createSwatchBook,
    createMenuModals,
    createToast,
    createCopyHex,
    bindCopyDelegation,
    createGlossController,
    createKnifeSizeController,
    createPhotoPicker,
    applySeasonPaints,
    setPaintHexList,
    scoreOf,
    createTargetGenerator,
    bestReach,
    isPerfectRecipe,
    pickPaintsForHex,
    decodeChallenge,
    createShareChallengeModal,
    createCustomHexModal,
    createRanking,
    freshId,
    runTossHalf,
    flyToSlot,
    playPerfectFx,
    playTargetSheen,
    wipeTargetSwatch,
    drawRestoration,
    exportRestorationPng
  } = CM;

  const RECIPE_LABELS = {
    vi: "Công thức chuẩn", en: "Target recipe", ja: "目標色の配合", zh: "目标配方", zht: "目標配方",
    ko: "목표색 배합", es: "Receta objetivo", pt: "Receita da cor", fr: "Recette cible", de: "Zielrezept",
    it: "Ricetta del colore", ru: "Рецепт цели", id: "Resep target", th: "สูตรสีเป้าหมาย", tr: "Hedef renk tarifi"
  };
  const MINE_RECIPE_LABELS = {
    vi: "Công thức của bạn", en: "Your recipe", ja: "あなたの配合", zh: "你的配方", zht: "你的配方",
    ko: "내 배합", es: "Tu receta", pt: "Sua receita", fr: "Votre recette", de: "Dein Rezept",
    it: "La tua ricetta", ru: "Ваш рецепт", id: "Resep Anda", th: "สูตรของคุณ", tr: "Senin tarifin"
  };
  const DELTA_RECIPE_LABELS = {
    vi: ["thừa {n} giọt", "thiếu {n} giọt"], en: ["{n} extra", "{n} short"],
    ja: ["{n}滴多い", "{n}滴不足"], zh: ["多 {n} 滴", "少 {n} 滴"], zht: ["多 {n} 滴", "少 {n} 滴"],
    ko: ["{n}방울 초과", "{n}방울 부족"], es: ["sobran {n}", "faltan {n}"], pt: ["sobram {n}", "faltam {n}"],
    fr: ["{n} en trop", "{n} en moins"], de: ["{n} zu viel", "{n} zu wenig"], it: ["{n} in più", "{n} in meno"],
    ru: ["лишнее: {n}", "не хватает: {n}"], id: ["kelebihan {n}", "kurang {n}"], th: ["เกิน {n} หยด", "ขาด {n} หยด"],
    tr: ["{n} damla fazla", "{n} damla eksik"]
  };

  const RESTORE_SCENE_COUNT = 5;
  function createRestorationRound(paints, scene) {
    const makePatch = () => {
      const first = JAR_ORDER[Math.floor(Math.random() * JAR_ORDER.length)];
      const rest = JAR_ORDER.filter((i) => i !== first);
      const second = rest[Math.floor(Math.random() * rest.length)];
      const rec = { [first]: 1, [second]: 1 + Math.floor(Math.random() * 3) };
      const rgb = mixColors(rec, paints);
      return { rgb, rec, hex: toHex(rgb).toUpperCase() };
    };
    const p0 = makePatch();
    let p1 = makePatch();
    for (let i = 0; i < 16 && deltaE(p0.rgb, p1.rgb) < 12; i++) {
      p1 = makePatch();
    }
    const patches = [p0, p1];
    return {
      scene: ((scene % RESTORE_SCENE_COUNT) + RESTORE_SCENE_COUNT) % RESTORE_SCENE_COUNT,
      step: 0,
      patches,
      repairs: [],
      scores: [],
      get rgb() { return this.patches[this.step].rgb; },
      get rec() { return this.patches[this.step].rec; },
      get hex() { return this.patches[this.step].hex; }
    };
  }

  function extendChainTarget(baseCounts, paints, prevRgb, forceHalf = null) {
    const base = {};
    let total = 0;
    for (const k in baseCounts) {
      if (baseCounts[k] > 0) {
        base[k] = baseCounts[k];
        total += baseCounts[k];
      }
    }
    if (!total) {
      const a = JAR_ORDER[0];
      const b = JAR_ORDER[1];
      base[a] = 1;
      base[b] = 1;
      total = 2;
    }
    const baseRgb = prevRgb || mixColors(base, paints);
    const canHalf = Object.values(base).every((v) => Number.isInteger(v));
    const shouldHalf = forceHalf !== null ? (!!forceHalf && canHalf) : (canHalf && (total > 5 || (total >= 3 && Math.random() < 0.45)));
    let best = null;
    let bestGap = -1;
    for (let attempt = 0; attempt < 24; attempt++) {
      const recipe = {};
      for (const k in base) recipe[k] = shouldHalf ? base[k] * 0.5 : base[k];
      const pool = JAR_ORDER.filter((i) => !recipe[i]);
      const src = pool.length ? pool : JAR_ORDER;
      const p1 = src[Math.floor(Math.random() * src.length)];
      const addDrops = total > 4 && !shouldHalf ? 2 : 1 + Math.floor(Math.random() * 2);
      recipe[p1] = (recipe[p1] || 0) + addDrops;
      if (attempt % 3 === 1) {
        const rest = src.filter((i) => i !== p1);
        if (rest.length) {
          const p2 = rest[Math.floor(Math.random() * rest.length)];
          recipe[p2] = (recipe[p2] || 0) + 1;
        }
      }
      const rgb = mixColors(recipe, paints);
      if (!isPerfectRecipe(rgb, recipe, paints)) continue;
      const gap = deltaE(baseRgb, rgb);
      if (gap > bestGap) {
        bestGap = gap;
        best = { rgb, rec: recipe, hex: toHex(rgb).toUpperCase(), halved: shouldHalf, base: { ...base } };
      }
      if (gap >= 14) break;
    }
    if (best) return best;
    const p = JAR_ORDER[Math.floor(Math.random() * JAR_ORDER.length)];
    const fallbackRec = {};
    for (const k in base) fallbackRec[k] = shouldHalf ? base[k] * 0.5 : base[k];
    fallbackRec[p] = (fallbackRec[p] || 0) + 2;
    const rgb = mixColors(fallbackRec, paints);
    return { rgb, rec: fallbackRec, hex: toHex(rgb).toUpperCase(), halved: shouldHalf, base: { ...base } };
  }

  function createBlendRound(paints) {
    const makeSample = () => {
      for (let t = 0; t < 16; t++) {
        const pool = [...JAR_ORDER];
        const pick = () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        const k = Math.random() < 0.7 ? 2 : 3;
        const rec = {};
        for (let i = 0; i < k; i++) {
          rec[pick()] = i === 0 && k === 2 && Math.random() < 0.35 ? 2 : 1;
        }
        const rgb = mixColors(rec, paints);
        const notSingle = paints.every((p) => deltaE(rgb, p.rgb) >= 8);
        if (notSingle || t === 15) {
          return { rec, rgb, hex: toHex(rgb).toUpperCase() };
        }
      }
    };
    let best = null;
    let bestScore = -1;
    for (let attempt = 0; attempt < 32; attempt++) {
      const a = makeSample();
      const b = makeSample();
      const gapAB = deltaE(a.rgb, b.rgb);
      if (gapAB < 18) continue;
      const ratioA = attempt % 4 === 1 ? 2 : 1;
      const ratioB = 1;
      const rec = {};
      for (const k in a.rec) rec[k] = (rec[k] || 0) + a.rec[k] * ratioA;
      for (const k in b.rec) rec[k] = (rec[k] || 0) + b.rec[k] * ratioB;
      const rgb = mixColors(rec, paints);
      if (!isPerfectRecipe(rgb, rec, paints)) continue;
      const minGap = Math.min(deltaE(a.rgb, rgb), deltaE(b.rgb, rgb));
      if (minGap > bestScore) {
        bestScore = minGap;
        best = {
          a: { rec: a.rec, rgb: a.rgb, hex: a.hex, ratio: ratioA },
          b: { rec: b.rec, rgb: b.rgb, hex: b.hex, ratio: ratioB },
          rgb,
          rec,
          hex: toHex(rgb).toUpperCase()
        };
      }
      if (minGap >= 14) break;
    }
    if (best) return best;
    const recA = { [JAR_ORDER[0]]: 1, [JAR_ORDER[2]]: 1 };
    const recB = { [JAR_ORDER[1]]: 1, [JAR_ORDER[5]]: 1 };
    const rgbA = mixColors(recA, paints);
    const rgbB = mixColors(recB, paints);
    const rec = {};
    for (const k in recA) rec[k] = (rec[k] || 0) + recA[k];
    for (const k in recB) rec[k] = (rec[k] || 0) + recB[k];
    const rgb = mixColors(rec, paints);
    return {
      a: { rec: recA, rgb: rgbA, hex: toHex(rgbA).toUpperCase(), ratio: 1 },
      b: { rec: recB, rgb: rgbB, hex: toHex(rgbB).toUpperCase(), ratio: 1 },
      rgb,
      rec,
      hex: toHex(rgb).toUpperCase()
    };
  }

  function createChainRound(paints) {
    const pool = [...JAR_ORDER];
    const pick = () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    const firstRec = { [pick()]: 1, [pick()]: 1 };
    const firstRgb = mixColors(firstRec, paints);
    const t0 = { rgb: firstRgb, rec: firstRec, hex: toHex(firstRgb).toUpperCase(), halved: false };
    const t1 = extendChainTarget(firstRec, paints, firstRgb, false);
    return { targets: [t0, t1], leg: 0, scores: [] };
  }

  function generateRescueRound(paints, rescueLimit = 3) {
    const pick = (pool) => pool[Math.floor(Math.random() * pool.length)];
    let best;
    for (let attempt = 0; attempt < 32; attempt++) {
      const first = pick(JAR_ORDER);
      const second = pick(JAR_ORDER.filter((pi) => pi !== first));
      const initial = { [first]: 1, [second]: 1 };
      const recipe = { ...initial };
      for (let i = 0; i < rescueLimit; i++) {
        const pi = pick(JAR_ORDER);
        recipe[pi] = (recipe[pi] || 0) + 1;
      }
      const rgb = mixColors(recipe, paints);
      const before = scoreOf(rgb, mixColors(initial, paints)).pct;
      if (!best || before < best.before) best = { initial, before, rgb, rec: recipe, hex: toHex(rgb).toUpperCase() };
      if (before <= 85) break;
    }
    return best;
  }

  function computeMatchHint({ target, counts, totalDabs, meanRGB, paints, rescue, dropsLeft }) {
    if (rescue && dropsLeft <= 0) return { type: "done" };
    if (!totalDabs || !meanRGB) {
      let bestPi = 0, bestD = Infinity, bestPct = 0;
      for (let pi = 0; pi < 9; pi++) {
        const d = deltaE(target.rgb, paints[pi].rgb);
        if (d < bestD) {
          bestD = d;
          bestPi = pi;
          bestPct = scoreOf(target.rgb, paints[pi].rgb).pct;
        }
      }
      return { type: "start", pi: bestPi, nextPct: bestPct };
    }
    const curD = deltaE(target.rgb, meanRGB);
    const curPct = scoreOf(target.rgb, meanRGB).pct;
    if (curPct >= 100 && !rescue) return { type: "perfect", curPct };
    if (rescue) {
      const rem = Math.max(1, Math.min(3, Math.round(dropsLeft)));
      let bestD = Infinity, bestCombo = null;
      const picked = [];
      function search(start, left) {
        if (left === 0) {
          const c = { ...counts };
          for (const pi of picked) c[pi] = (c[pi] || 0) + 1;
          const d = deltaE(target.rgb, mixColors(c, paints));
          if (d < bestD) {
            bestD = d;
            bestCombo = picked.slice();
          }
          return;
        }
        for (let pi = start; pi < 9; pi++) {
          picked.push(pi);
          search(pi, left - 1);
          picked.pop();
        }
      }
      search(0, rem);
      if (bestCombo && bestCombo.length) {
        const uniq = [...new Set(bestCombo)];
        let bestNextPi = uniq[0], bestNextD = Infinity, bestNextPct = curPct;
        for (const pi of uniq) {
          const c = { ...counts, [pi]: (counts[pi] || 0) + 1 };
          const rgb = mixColors(c, paints);
          const d = deltaE(target.rgb, rgb);
          if (d < bestNextD) {
            bestNextD = d;
            bestNextPi = pi;
            bestNextPct = scoreOf(target.rgb, rgb).pct;
          }
        }
        return {
          type: "add",
          pi: bestNextPi,
          curPct,
          nextPct: bestNextPct
        };
      }
    }
    let bestPi = -1, bestD = curD, bestPct = curPct;
    for (let pi = 0; pi < 9; pi++) {
      const c = { ...counts, [pi]: (counts[pi] || 0) + 1 };
      const rgb = mixColors(c, paints);
      const d = deltaE(target.rgb, rgb);
      if (d < bestD) {
        bestD = d;
        bestPi = pi;
        bestPct = scoreOf(target.rgb, rgb).pct;
      }
    }
    if (bestPi >= 0 && bestD < curD - 0.15) {
      return { type: "add", pi: bestPi, curPct, nextPct: bestPct };
    }
    if (!rescue && totalDabs > 0.6) {
      let bestHalfPi = -1, bestHalfD = curD, bestHalfPct = curPct;
      for (let pi = 0; pi < 9; pi++) {
        const c = {};
        for (const k in counts) if (counts[k] > 0) c[k] = counts[k] * 0.5;
        c[pi] = (c[pi] || 0) + 1;
        const rgb = mixColors(c, paints);
        const d = deltaE(target.rgb, rgb);
        if (d < bestHalfD) {
          bestHalfD = d;
          bestHalfPi = pi;
          bestHalfPct = scoreOf(target.rgb, rgb).pct;
        }
      }
      if (bestHalfPi >= 0 && bestHalfD < curD - 0.25) {
        return { type: "halfAdd", pi: bestHalfPi, curPct, nextPct: bestHalfPct };
      }
    }
    return { type: "close", curPct };
  }

  function renderRecipeColumns({ box, revealed, target, currentRgb, counts, recipeActions, paints, lang, mt, rescue, chain }) {
    box.hidden = !revealed;
    if (box.hidden) { box.replaceChildren(); return; }
    if (!isPerfectRecipe(target.rgb, target.rec, paints)) {
      box.hidden = true;
      box.replaceChildren();
      return;
    }
    function column(label, percent) {
      const panel = document.createElement("div");
      panel.className = "recipeColumn";
      const title = document.createElement("strong");
      title.textContent = label + " · " + percent + "%";
      panel.append(title);
      return panel;
    }
    const reference = column(RECIPE_LABELS[lang] || RECIPE_LABELS.en, 100);
    const mine = column(MINE_RECIPE_LABELS[lang] || MINE_RECIPE_LABELS.en, scoreOf(target.rgb, currentRgb).pct);
    box.replaceChildren(reference, mine);
    const deltaText = DELTA_RECIPE_LABELS[lang] || DELTA_RECIPE_LABELS.en;
    const marked = new Set();
    function showParts(panel, parts) {
      parts.forEach((n, index) => {
        if (!n) return;
        const paint = paints[JAR_ORDER[index]];
        const part = document.createElement("span");
        const dot = document.createElement("i");
        dot.style.backgroundColor = paint.hex;
        part.append(dot, (paint[lang] || paint.en) + " ×" + (Math.round(n * 100) / 100));
        const pi = JAR_ORDER[index];
        const delta = (counts[pi] || 0) - (target.rec[pi] || 0);
        // Mark the net difference once, even when a color appears in several steps.
        if (!marked.has(pi) && (panel === mine ? delta > 0 : delta < 0)) {
          const label = document.createElement("small");
          const amount = Math.abs(delta).toLocaleString(lang === "zht" ? "zh-TW" : lang, { maximumSignificantDigits: 16 });
          label.textContent = deltaText[delta > 0 ? 0 : 1].replace("{n}", amount);
          part.className = delta > 0 ? "extra" : "missing";
          part.append(label);
          marked.add(pi);
        }
        panel.append(part);
      });
    }
    // Group additions between operations; this preserves the mixture even after repeated halving.
    const added = new Array(JAR_ORDER.length).fill(0);
    if (rescue) mine.append("+ ");
    for (const action of recipeActions) {
      if (typeof action === "number") {
        added[JAR_ORDER.indexOf(action)] += 1;
      } else if (Array.isArray(action)) {
        added[JAR_ORDER.indexOf(action[0])] += action[1];
      } else {
        showParts(mine, added);
        added.fill(0);
        mine.append(action === "half" ? " → " + mt("half") + " " : " → ");
      }
    }
    showParts(mine, added);
    if (chain) {
      const startLeg = Math.max(0, chain.leg - 2);
      if (startLeg > 0) reference.append("… → ");
      for (let leg = startLeg; leg <= chain.leg; leg++) {
        const curTarget = chain.targets[leg];
        const previous = curTarget.base || chain.targets[leg - 1]?.rec || {};
        const full = curTarget.rec;
        const halved = !!curTarget.halved;
        if (leg > startLeg) reference.append(halved ? " → " + mt("half") + " → " : " → ");
        else if (startLeg > 0 && halved) reference.append(mt("half") + " → ");
        showParts(reference, JAR_ORDER.map((i) => Math.max(0, (full[i] || 0) - (previous[i] || 0) / (halved ? 2 : 1))));
      }
      return;
    }
    const amounts = JAR_ORDER.map((i) => (target.rec[i] || 0) - (rescue?.initial[i] || 0));
    const fractional = amounts.some((n) => n % 1);
    if (fractional) showParts(reference, amounts.map((n) => n % 1 ? 1 : 0));
    if (fractional) reference.append(" → " + mt("half") + " → ");
    else if (rescue) reference.append("+ ");
    showParts(reference, amounts.map(Math.floor));
  }

  Object.assign(CM, {
    createRestorationRound,
    createBlendRound,
    createChainRound,
    extendChainTarget,
    generateRescueRound,
    computeMatchHint,
    renderRecipeColumns
  });

  function createMatchScreen({
    state: state2,
    field: field2,
    renderer: renderer2,
    knife: knife2,
    audio: audio2,
    t: t2,
    mt: mt2,
    getLang: getLang2,
    seasonPopover: seasonPopover2,
    getTarget: getStandardTarget,
    onSeasonChange,
    onNextStage,
    onPrepNext,
    onScore,
    getStats,
    onSaveMixedColor,
    getCustomTagLabel,
    formatChallengeBadge,
    layoutCanvas: layoutCanvas2,
    knifeSizeCtrl
  }) {
    const appEl = document.getElementById("app");
    const canvasEl2 = document.getElementById("dish");
    const dishBoxEl = document.getElementById("dishBox");
    const targetEl = document.getElementById("mTarget");
    const hintMsgEl = document.getElementById("hintMsg");
    const seasonBtnWrap = document.getElementById("mSeasonBtn");
    const jarsEl = document.getElementById("jars");
    const rkBoxEl = document.getElementById("rkBox");
    const resEl = document.getElementById("mRes");
    const coachEl = document.getElementById("coach");
    const coachTxtEl = document.getElementById("coachTxt");
    const undoBtn = document.getElementById("undoBtn");
    const washBtn = document.getElementById("washBtn");
    const autoMixBtn = document.getElementById("autoMixBtn");
    const halfBtn = document.getElementById("halfBtn");
    const doneBtn = document.getElementById("doneBtn");
    const editBtn = document.getElementById("editBtn");
    const retryBtn = document.getElementById("retryBtn");
    const nextBtn = document.getElementById("nextBtn");
    const rescueToggle = document.getElementById("rescueToggle");
    const rescueStatus = document.getElementById("rescueStatus");
    const rescueLimit = 3;
    const startingDabs = 2;
    let rescue = null;
    const rescueLabels = {
      vi: ["Cứu màu pha sai", "Về Match thường", "Giọt còn lại", "Trước", "Sau"],
      en: ["Color rescue", "Back to regular Match", "Drops left", "Before", "After"],
      ja: ["色を直す","通常モードへ","残りの滴","修正前","修正後"],
      zh: ["拯救配色","返回普通模式","剩余滴数","调整前","调整后"],
      zht: ["拯救配色","返回一般模式","剩餘滴數","調整前","調整後"],
      ko: ["색 고치기","일반 모드로","남은 방울","수정 전","수정 후"],
      es: ["Rescatar el color","Volver al modo normal","Gotas restantes","Antes","Después"],
      pt: ["Resgatar a cor","Voltar ao modo normal","Gotas restantes","Antes","Depois"],
      fr: ["Rattraper la couleur","Revenir au jeu normal","Gouttes restantes","Avant","Après"],
      de: ["Farbe retten","Zum normalen Spiel","Übrige Tropfen","Vorher","Nachher"],
      it: ["Recupera il colore","Torna al gioco normale","Gocce rimaste","Prima","Dopo"],
      ru: ["Спасти цвет","В обычный режим","Осталось капель","До","После"],
      id: ["Perbaiki warna","Kembali ke mode biasa","Sisa tetes","Sebelum","Sesudah"],
      th: ["กู้สีที่ผสมผิด","กลับโหมดปกติ","หยดที่เหลือ","ก่อน","หลัง"],
      tr: ["Rengi kurtar","Normal moda dön","Kalan damla","Önce","Sonra"]
    };
    const rescueText = () => rescueLabels[getLang2()] || rescueLabels.en;
    const restoreToggle = document.getElementById("restoreToggle");
    const restorePanel = document.getElementById("restorePanel");
    const restoreSteps = document.getElementById("restoreSteps");
    const artwork = document.getElementById("restoreArt");
    const comparison = document.getElementById("restoreCompare");
    const restoreSaveBtn = document.getElementById("restoreSaveBtn");
    const divider = comparison.querySelector("input");
    let restoration = null;
    const restoreCopy = {
      vi: ["Ca phục chế","Pha màu để vá phần tranh bị khuyết.","Bản vá","Tranh gốc","Đồi chiều","Cánh buồm","Tĩnh vật gốm","Cửa sổ thu","Đêm trăng biển","Mảng","Mảng tiếp","Tải tranh PNG","Tranh mới"],
      en: ["Art restoration","Mix the missing patch from the surrounding colors.","Your repair","Original","Evening hills","The sail","Ceramic still life","Autumn window","Moonlit sea","Patch","Next patch","Save PNG","New painting"],
      ja: ["絵画修復","周囲の色を見て欠けた部分を補おう。","修復後","原画","夕暮れの丘","帆","陶器の静物","秋の窓辺","月夜の海","箇所","次の箇所","PNG保存","新しい絵"],
      zh: ["画作修复","参照周围颜色调配缺块。","补色","原画","暮色山丘","船帆","静物陶罐","秋日窗景","月夜海面","缺块","下一块","保存PNG","新画作"],
      zht: ["畫作修復","參照周圍顏色調配缺塊。","補色","原畫","暮色山丘","船帆","靜物陶罐","秋日窗景","月夜海面","缺塊","下一塊","儲存PNG","新畫作"],
      ko: ["그림 복원","주변 색을 보고 빈 곳을 채우세요.","복원","원본","저녁 언덕","돛","도자기 정물","가을 창가","달밤의 바다","부분","다음 부분","PNG 저장","새 그림"],
      es: ["Restaurar un cuadro","Mezcla el color que falta mirando alrededor.","Tu parche","Original","Colinas al ocaso","La vela","Bodegón cerámico","Ventana de otoño","Mar bajo la luna","Parte","Siguiente parte","Guardar PNG","Nuevo cuadro"],
      pt: ["Restaurar um quadro","Misture a cor que falta observando o entorno.","Reparo","Original","Colinas ao entardecer","A vela","Natureza-morta","Janela de outono","Mar ao luar","Parte","Próxima parte","Salvar PNG","Nova pintura"],
      fr: ["Restauration","Retrouvez la couleur de la partie manquante.","Retouche","Original","Collines du soir","La voile","Nature morte","Fenêtre d'automne","Mer au clair de lune","Zone","Zone suivante","Enregistrer PNG","Nouveau tableau"],
      de: ["Bildrestaurierung","Mische den Farbton der fehlenden Stelle.","Reparatur","Original","Abendhügel","Das Segel","Keramik-Stillleben","Herbstfenster","Mondmeer","Stelle","Nächste Stelle","PNG speichern","Neues Bild"],
      it: ["Restauro","Ricrea il colore della parte mancante.","Ritocco","Originale","Colline al tramonto","La vela","Natura morta","Finestra d'autunno","Mare al chiaro di luna","Parte","Parte successiva","Salva PNG","Nuovo quadro"],
      ru: ["Реставрация","Подберите цвет утраченного фрагмента.","Заплата","Оригинал","Вечерние холмы","Парус","Керамика","Осеннее окно","Лунное море","Фрагмент","Следующий фрагмент","Скачать PNG","Новая картина"],
      id: ["Restorasi lukisan","Campur warna bagian yang hilang.","Tambalan","Asli","Bukit senja","Layar","Vas keramik","Jendela musim gugur","Laut purnama","Bagian","Bagian berikut","Simpan PNG","Lukisan baru"],
      th: ["ซ่อมภาพวาด","ผสมสีเติมส่วนที่ขาดหายไป","สีที่ซ่อม","ต้นฉบับ","เนินเขายามเย็น","ใบเรือ","เครื่องปั้นดินเผา","หน้าต่างฤดูใบไม้ร่วง","ทะเลคืนจันทร์","จุดที่","จุดถัดไป","บันทึก PNG","ภาพใหม่"],
      tr: ["Tablo onarımı","Çevresine bakarak eksik kısmın rengini karıştır.","Onarım","Özgün","Akşam tepeleri","Yelken","Seramik natürmort","Sonbahar penceresi","Mehtaplı deniz","Bölüm","Sonraki bölüm","PNG kaydet","Yeni tablo"]
    };
    const createRestoration = (scene) => createRestorationRound(state2.paints, scene);
    function matchComment(pct) {
      const tier = pct === 100 ? 0 : pct >= 90 ? 1 : pct >= 70 ? 2 : 3;
      const lines = (MATCH_COMMENTS[getLang2()] || MATCH_COMMENTS.en)[tier];
      return lines[state2.current.seed % lines.length];
    }
    function renderRestoration() {
      const words = restoreCopy[getLang2()] || restoreCopy.en;
      restoreToggle.textContent = restoration ? "↩ " + rescueText()[1] : "🖼 " + words[0];
      restoreToggle.setAttribute("aria-pressed", String(!!restoration));
      restorePanel.hidden = !restoration;
      if (!restoration) return;
      const title = words[4 + restoration.scene];
      const patchLbl = words[9] || "Patch";
      const saveLbl = words[11] || "Save PNG";
      artwork.setAttribute("aria-label", title + " · " + words[0]);
      if (restoreSteps) {
        restoreSteps.innerHTML = [0, 1].map((i) => {
          const sc = restoration.scores[i];
          const dotHex = restoration.repairs[i] || (sc != null ? restoration.patches[i].hex : "");
          const dot = dotHex ? `<i style="background:${dotHex}"></i>` : "";
          return `<span class="rStep" aria-current="${i === restoration.step ? "step" : "false"}">${dot}${esc(patchLbl)} ${i + 1}/2${sc == null ? "" : " · " + sc + "%"}</span>`;
        }).join("");
      }
      const scored = state2.revealed;
      const mix = scored ? state2.current.rgb : null;
      const finishedAll = scored && restoration.step === 1 && restoration.scores.length >= 2;
      comparison.hidden = !scored;
      comparison.firstElementChild.textContent = words[2];
      comparison.lastElementChild.textContent = words[3];
      divider.setAttribute("aria-label", words[2] + " / " + words[3]);
      if (restoreSaveBtn) {
        restoreSaveBtn.hidden = !finishedAll;
        restoreSaveBtn.textContent = "💾 " + saveLbl;
      }
      let capText;
      if (finishedAll) {
        const avg = Math.round((restoration.scores[0] + restoration.scores[1]) / 2);
        capText = `${title} · ${mt2("avg")} ${avg}%`;
      } else if (scored) {
        capText = `${title} · ${patchLbl} ${restoration.step + 1}/2 · ${mt2("match")} ${scoreOf(restoration.rgb, mix).pct}%`;
      } else {
        capText = `${title} · ${patchLbl} ${restoration.step + 1}/2 · ${words[1]}`;
      }
      if (scored) {
        const pct = finishedAll ? (restoration.scores[0] + restoration.scores[1]) / 2 : restoration.scores[restoration.step];
        capText += " · " + matchComment(pct);
      }
      document.getElementById("restoreCaption").textContent = capText;
      drawRestoration(artwork, restoration, scored ? toHex(mix) : null, Number(divider.value));
    }
    divider.addEventListener("input", renderRestoration);
    if (restoreSaveBtn) {
      restoreSaveBtn.addEventListener("click", () => {
        if (!restoration || restoration.scores.length < 2) return;
        const lang = getLang2();
        const words = restoreCopy[lang] || restoreCopy.en;
        const title = words[4 + restoration.scene];
        const avgPct = Math.round((restoration.scores[0] + restoration.scores[1]) / 2);
        const savedPlayer = store.get("cm_match_player", null);
        exportRestorationPng({
          work: restoration,
          title,
          avgPct,
          playerName: savedPlayer && savedPlayer.name ? savedPlayer.name : "",
          lang
        });
        audio2.stickyClick(0.35);
      });
    }
    restoreToggle.addEventListener("click", () => {
      if (busy || pendingDrops || rescue || chain || blend) return;
      cancelAutoMix();
      pointer.down = false;
      restoration = restoration ? null : createRestoration(Math.floor(Math.random() * RESTORE_SCENE_COUNT));
      appEl.classList.toggle("restoring", !!restoration);
      newRound();
    });
    const chainToggle = document.getElementById("chainToggle");
    const chainProgress = document.getElementById("chainProgress");
    let chain = null;
    const chainLabels = {
      vi: ["Chuỗi liên tục","Pha tiếp từ màu đang có trên khay. Có thể bỏ một nửa.","Chuỗi mới","Đích tiếp"],
      en: ["Endless chain","Keep your mix to build the next shade. You can discard half.","New chain","Next target"],
      ja: ["エンドレス連鎖","混ぜた色から次の色を作ろう。半分捨ててもOK。","新しい連鎖","次の目標"],
      zh: ["无限接龙","用盘中现有混色继续调下一色，也可弃掉一半。","新接龙","下一目标"],
      zht: ["無限接龍","沿用盤中混色繼續調下一色，也可倒掉一半。","新接龍","下一目標"],
      ko: ["무한 연쇄","섞은 색을 이어서 다음 색을 만드세요. 절반 덜기 가능.","새 연쇄","다음 목표"],
      es: ["Cadena infinita","Usa tu mezcla para el siguiente tono. Puedes retirar la mitad.","Nueva cadena","Siguiente meta"],
      pt: ["Cadeia infinita","Use sua mistura para a próxima cor. Pode retirar metade.","Nova cadeia","Próximo alvo"],
      fr: ["Chaîne infinie","Gardez le mélange pour la couleur suivante. Retrait moitié possible.","Nouvelle chaîne","Cible suivante"],
      de: ["Endloskette","Mische aus deiner Farbe den nächsten Ton. Hälfte entfernen möglich.","Neue Kette","Nächstes Ziel"],
      it: ["Catena infinita","Usa la tua miscela per il colore dopo. Puoi toglierne metà.","Nuova catena","Prossima meta"],
      ru: ["Бесконечная цепь","Продолжайте с текущей смесью. Можно убрать половину.","Новая цепь","Следующая цель"],
      id: ["Rantai tanpa batas","Lanjutkan dari campuran yang ada. Boleh buang separuh.","Rantai baru","Target berikut"],
      th: ["ผสมต่อเนื่อง","ใช้สีในจานผสมต่อเป็นสีถัดไป แบ่งออกครึ่งหนึ่งได้","ชุดใหม่","เป้าหมายถัดไป"],
      tr: ["Sonsuz zincir","Mevcut karışımdan yeni renge devam et. Yarısını atabilirsin.","Yeni zincir","Sonraki hedef"]
    };
    const chainText = () => chainLabels[getLang2()] || chainLabels.en;
    const createChain = () => createChainRound(state2.paints);
    function renderChain() {
      chainToggle.textContent = chain ? "↩ " + rescueText()[1] : "🎯 " + chainText()[0];
      chainToggle.setAttribute("aria-pressed", String(!!chain));
      chainProgress.hidden = !chain;
      if (!chain) return;
      const start = Math.max(0, chain.leg - 4);
      const visible = chain.targets.slice(start, chain.leg + 1);
      chainProgress.innerHTML = (start > 0 ? "<span>…</span>" : "") + visible.map((target, offset) => {
        const i = start + offset;
        const score = chain.scores[i];
        return `<span class="leg" aria-current="${i === chain.leg ? "step" : "false"}"><i style="background:${target.hex}"></i>#${i + 1}${score == null ? "" : " · " + score + "%"}</span>`;
      }).join("");
      const count = chain.scores.length;
      if (count > 0) {
        const avg = chain.scores.reduce((sum, score) => sum + score, 0) / count;
        const bestLen = store.get("cm_chain_best", 0);
        const bestTag = bestLen > 1 ? ` · 🏆 ${bestLen}` : "";
        chainProgress.append(` ${mt2("avg")} ${avg.toFixed(1)}%${bestTag}`);
      }
      if (state2.revealed && chain.scores[chain.leg] != null) {
        chainProgress.append(" · " + matchComment(chain.scores[chain.leg]));
      }
    }
    chainToggle.addEventListener("click", () => {
      if (busy || pendingDrops || restoration || rescue || blend) return;
      cancelAutoMix();
      pointer.down = false;
      chain = chain ? null : createChain();
      appEl.classList.toggle("chaining", !!chain);
      newRound();
    });
    const blendToggle = document.getElementById("blendToggle");
    let blend = null;
    const blendLabels = {
      vi: ["Trộn 2 màu mẫu", "Đoán màu khi trộn 2 mẫu này rồi pha từ 9 lọ bên dưới"],
      en: ["Two-color blend", "Imagine the blend of these two samples and mix it from the 9 paints"],
      ja: ["2色ブレンド予想", "2色を混ぜた色を想像して、下の9色から作ろう"],
      zh: ["双色盲混", "想象这两色混合后的颜色，用下方9罐颜料调出"],
      zht: ["雙色盲混", "想像這兩色混合後的顏色，用下方9罐顏料調出"],
      ko: ["두 색 섞기 추측", "두 색을 섞은 결과를 상상해 아래 9가지 물감으로 만드세요"],
      es: ["Mezcla de dos colores", "Imagina la mezcla de ambos tonos y créala con los 9 botes"],
      pt: ["Mistura de duas cores", "Imagine a mistura dessas duas cores e faça com os 9 potes"],
      fr: ["Mélange de deux couleurs", "Imaginez le mélange de ces deux nuances et reproduisez-le"],
      de: ["Zwei-Farben-Rätsel", "Stell dir die Mischung beider Farben vor und mische sie"],
      it: ["Miscela di due colori", "Immagina il colore ottenuto mescolandoli e ricrealo"],
      ru: ["Загадка двух цветов", "Представьте смесь этих двух цветов и подберите её"],
      id: ["Tebak campur 2 warna", "Bayangkan hasil campuran dua warna ini lalu buat dari 9 cat"],
      th: ["ทายสีผสม 2 สี", "จินตนาการสีที่ผสมได้จาก 2 สีนี้ แล้วผสมจาก 9 กระปุกด้านล่าง"],
      tr: ["İki renk karışımı", "Bu iki rengin karışımını tahmin edip 9 boyadan oluştur"]
    };
    const blendText = () => blendLabels[getLang2()] || blendLabels.en;
    const createBlend = () => createBlendRound(state2.paints);
    if (blendToggle) {
      blendToggle.addEventListener("click", () => {
        if (busy || pendingDrops || restoration || rescue || chain) return;
        cancelAutoMix();
        pointer.down = false;
        blend = blend ? null : createBlend();
        appEl.classList.toggle("blending", !!blend);
        newRound();
      });
    }
    const getTarget = () => chain?.targets[chain.leg] || blend || restoration || rescue || getStandardTarget();
    const dropsLeft = () => startingDabs + rescueLimit - state2.totalDabs;

    const generateRescue = () => generateRescueRound(state2.paints, rescueLimit);
    rescueToggle.addEventListener("click", () => {
      if (busy || pendingDrops || restoration || chain || blend) return;
      cancelAutoMix();
      pointer.down = false;
      rescue = rescue ? null : generateRescue();
      appEl.classList.toggle("rescuing", !!rescue);
      newRound();
    });
    let pendingDrops = 0;
    const pendingSpots = [];
    const pendingDeposits = [];
    let history = [];
    const recipeActions = [];
    let busy = false;
    let autoMixing = false;
    let autoMixRaf = 0;
    let hintPi = -1;
    let hintTimer = 0;
    let revealFxTimer = 0;
    let coachMsg = "";
    let coachTimer = 0;
    const pointer = {
      down: false,
      parked: false,
      x: 0,
      y: 0,
      lx: 0,
      ly: 0,
      id: null,
      speed: 0,
      touch: 0,
      lastMove: 0,
      fx: 0,
      fy: 0,
      ang: -32
    };
    function isBusy() {
      return busy || pendingDrops > 0 || autoMixing;
    }
    function cancelAutoMix() {
      if (!autoMixing) return;
      autoMixing = false;
      cancelAnimationFrame(autoMixRaf);
      autoMixRaf = 0;
      knife2.state.ov = null;
      if (autoMixBtn) autoMixBtn.classList.remove("mixing");
      updateButtonsState();
      updateCoach();
    }
    function startAutoMix() {
      if (autoMixing || state2.revealed || pendingDrops || busy || !state2.totalDabs || state2.stirP >= 1) return;
      audio2.wake();
      renderer2.cancelSettle();
      pointer.down = false;
      coachEl.classList.remove("show");
      history.push(
        field2.snapshot({
          actionCount: recipeActions.length,
          counts: { ...state2.counts },
          totalDabs: state2.totalDabs,
          stirP: state2.stirP
        })
      );
      if (history.length > CONFIG.match.undoLimit) history.shift();
      autoMixing = true;
      if (autoMixBtn) autoMixBtn.classList.add("mixing");
      updateButtonsState();
      const { N, NY, SC, FA } = field2;
      let sx = 0, sy = 0, sw = 0, minX = N, maxX = 0, minY = NY, maxY = 0;
      for (let y = 0; y < NY; y += 2) {
        for (let x = 0; x < N; x += 2) {
          const a = FA[y * N + x];
          if (a > 0.15) {
            sx += x * a;
            sy += y * a;
            sw += a;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      const cx = sw ? sx / sw : N / 2;
      const cy = sw ? sy / sw : NY / 2;
      const rx = Math.max(14 * SC, Math.min(N * 0.24, (maxX - minX) * 0.44));
      const ry = Math.max(12 * SC, Math.min(NY * 0.22, (maxY - minY) * 0.44));
      const clampX = (v) => Math.max(6, Math.min(N - 6, v));
      const clampY = (v) => Math.max(6, Math.min(NY - 6, v));
      const startX = clampX(cx + rx * 0.65);
      const startY = clampY(cy);
      let prevX = startX;
      let prevY = startY;
      const t0 = performance.now();
      let lastNow = t0;
      let lastClick = 0;
      function step(now) {
        if (!autoMixing || state2.revealed || busy) {
          cancelAutoMix();
          return;
        }
        const elapsed = now - t0;
        const dt = Math.min(40, Math.max(1, now - lastNow));
        lastNow = now;
        const r = canvasEl2.getBoundingClientRect();
        if (elapsed < 140) {
          knife2.state.ov = {
            x: r.left + startX * renderer2.cs,
            y: r.top + startY * renderer2.cs,
            ang: -30,
            k: 0.35
          };
          autoMixRaf = requestAnimationFrame(step);
          return;
        }
        const ang = (elapsed - 140) * 0.0115;
        const radScale = 0.52 + 0.48 * Math.sin(ang * 0.65 + 0.4);
        const gx = clampX(cx + Math.cos(ang) * rx * radScale);
        const gy = clampY(cy + Math.sin(ang * 1.5) * ry * radScale);
        const dist = Math.hypot(gx - prevX, gy - prevY);
        const steps = Math.max(1, Math.ceil(dist / (2 * SC)));
        let touched = 0;
        for (let s = 1; s <= steps; s++) {
          const ax = prevX + (gx - prevX) * (s - 1) / steps;
          const ay = prevY + (gy - prevY) * (s - 1) / steps;
          const bx = prevX + (gx - prevX) * s / steps;
          const by = prevY + (gy - prevY) * s / steps;
          touched += field2.smudge(ax, ay, bx, by, state2.stirP, state2.meanAbs, !!state2.meanRGB, knife2.getBladeScale());
        }
        const vx = (gx - prevX) / Math.max(1, SC);
        knife2.state.ov = {
          x: r.left + gx * renderer2.cs,
          y: r.top + gy * renderer2.cs,
          ang: -32 + Math.max(-14, Math.min(14, vx * 2.2)),
          k: 0.85
        };
        knife2.state.paint = Math.min(1, knife2.state.paint + 0.03);
        if (touched > 0 && now - lastClick > 68) {
          lastClick = now;
          audio2.stickyClick(0.35 + Math.random() * 0.22);
        }
        prevX = gx;
        prevY = gy;
        const gain = Math.max(
          dist / (340 * SC * (1 + 0.08 * state2.totalDabs)),
          dt * 7.5e-4
        );
        state2.stirP = Math.min(1, state2.stirP + gain);
        if (state2.stirP >= 1 || elapsed > 2400) {
          state2.stirP = 1;
          autoMixing = false;
          autoMixRaf = 0;
          knife2.state.ov = null;
          if (autoMixBtn) autoMixBtn.classList.remove("mixing");
          audio2.tick();
          if (state2.meanRGB) {
            renderer2.startSettle(state2.meanAbs);
          }
          updateButtonsState();
          updateCoach();
          return;
        }
        autoMixRaf = requestAnimationFrame(step);
      }
      autoMixRaf = requestAnimationFrame(step);
    }
    function updateButtonsState() {
      const ready = state2.totalDabs > 0 && state2.stirP >= 1 && !pendingDrops && !busy && !autoMixing;
      doneBtn.disabled = !ready || (!!rescue && Math.abs(dropsLeft()) > 1e-6);
      halfBtn.disabled = !(ready && state2.totalDabs > 0.6);
      if (autoMixBtn) {
        autoMixBtn.disabled = !(
          CONFIG.match.autoMix !== false &&
          state2.totalDabs > 0 &&
          state2.stirP < 1 &&
          !pendingDrops &&
          !busy &&
          !autoMixing &&
          !state2.revealed
        );
      }
      const hb = document.getElementById("hintBtn");
      if (hb) {
        hb.disabled = state2.revealed || pendingDrops > 0 || busy || autoMixing || (!!rescue && dropsLeft() <= 1e-6);
        hb.classList.toggle("hide", CONFIG.match.hint === false || state2.revealed);
      }
      if (editBtn) {
        editBtn.disabled = !state2.revealed || pendingDrops > 0 || busy;
      }
    }
    const ht = (key) => (HINT_LABELS[getLang2()] || HINT_LABELS.en)[key] || HINT_LABELS.en[key] || "";
    function applyHintMark() {
      jarsEl.querySelectorAll(".jar").forEach((j) => {
        j.classList.toggle("hint", hintPi >= 0 && +j.dataset.pi === hintPi);
      });
    }
    function clearHint() {
      hintPi = -1;
      clearTimeout(hintTimer);
      applyHintMark();
      halfBtn.classList.remove("hint");
      doneBtn.classList.remove("hint");
      if (hintMsgEl) {
        hintMsgEl.hidden = true;
        hintMsgEl.innerHTML = "";
      }
    }
    const computeBestHint = () => computeMatchHint({
      target: getTarget(),
      counts: state2.counts,
      totalDabs: state2.totalDabs,
      meanRGB: state2.meanRGB,
      paints: state2.paints,
      rescue,
      dropsLeft: dropsLeft()
    });
    function showHint() {
      if (CONFIG.match.hint === false || state2.revealed || pendingDrops || busy || autoMixing) return;
      audio2.wake();
      clearHint();
      const h = computeBestHint();
      const lang2 = getLang2();
      let text = "";
      let dotHex = "";
      if (h.type === "done") {
        text = ht("done");
      } else if (h.type === "perfect") {
        text = ht("perfect");
        doneBtn.classList.add("hint");
      } else if (h.type === "start") {
        hintPi = h.pi;
        const p = state2.paints[h.pi];
        dotHex = p.hex;
        text = ht("start").replace("{p}", p[lang2] || p.en).replace("{pct}", h.nextPct);
      } else if (h.type === "add") {
        hintPi = h.pi;
        const p = state2.paints[h.pi];
        dotHex = p.hex;
        const diff = h.nextPct - h.curPct;
        text = diff > 0
          ? ht("add").replace("{p}", p[lang2] || p.en).replace("{d}", diff).replace("{pct}", h.nextPct)
          : ht("addCloser").replace("{p}", p[lang2] || p.en);
      } else if (h.type === "halfAdd") {
        hintPi = h.pi;
        const p = state2.paints[h.pi];
        dotHex = p.hex;
        halfBtn.classList.add("hint");
        text = ht("halfAdd").replace("{p}", p[lang2] || p.en).replace("{pct}", h.nextPct);
      } else {
        text = ht("close");
      }
      applyHintMark();
      if (hintMsgEl && text) {
        hintMsgEl.innerHTML = `${dotHex ? `<i class="hdot" style="background:${dotHex}"></i>` : "💡 "}<span>${esc(text)}</span>`;
        hintMsgEl.hidden = false;
      }
      audio2.hintSound();
      hintTimer = setTimeout(() => {
        if (hintMsgEl) hintMsgEl.hidden = true;
        halfBtn.classList.remove("hint");
        doneBtn.classList.remove("hint");
      }, 5000);
    }
    const renderReferenceRecipe = () => renderRecipeColumns({
      box: document.getElementById("referenceRecipe"),
      revealed: state2.revealed,
      target: getTarget(),
      currentRgb: state2.current && state2.current.rgb,
      counts: state2.counts,
      recipeActions,
      paints: state2.paints,
      lang: getLang2(),
      mt: mt2,
      rescue,
      chain
    });
    function updateControls() {
      const locked = state2.revealed;
      if (locked && !chain && !restoration) {
        const comment = resEl.querySelector(".resultComment");
        if (comment) comment.textContent = matchComment(scoreOf(getTarget().rgb, state2.current.rgb).pct);
      }
      renderReferenceRecipe();
      appEl.classList.toggle("locked", locked);
      washBtn.textContent = "🗑";
      washBtn.title = washBtn.ariaLabel = mt2("clear").replace(/^\S+\s/, "");
      undoBtn.textContent = "↩";
      undoBtn.title = undoBtn.ariaLabel = mt2("undo").replace(/^\S+\s/, "");
      if (autoMixBtn) {
        const autoLabel = AUTO_MIX_LABELS[getLang2()] || AUTO_MIX_LABELS.en;
        autoMixBtn.innerHTML = '<span class="amIco">🌀</span>';
        autoMixBtn.title = autoMixBtn.ariaLabel = autoLabel;
        autoMixBtn.classList.toggle("hide", locked || CONFIG.match.autoMix === false);
      }
      halfBtn.textContent = mt2("half");
      doneBtn.textContent = mt2("done");
      if (editBtn) {
        editBtn.textContent = "✏️ " + (EDIT_LABELS[getLang2()] || EDIT_LABELS.en);
        editBtn.classList.toggle("hide", !locked || CONFIG.match.editAfterDone === false);
      }
      retryBtn.textContent = chain ? chainText()[2] : mt2("again");
      const restoreWords = restoreCopy[getLang2()] || restoreCopy.en;
      nextBtn.textContent = chain
        ? chainText()[3]
        : restoration
          ? (restoration.step === 0 ? (restoreWords[10] || "Next patch") : (restoreWords[12] || "New painting"))
          : mt2("next");
      undoBtn.classList.toggle("hide", locked);
      washBtn.classList.toggle("hide", locked || !!chain);
      halfBtn.classList.toggle("hide", locked || !!rescue);
      doneBtn.classList.toggle("hide", locked);
      retryBtn.classList.toggle("hide", !locked);
      nextBtn.classList.toggle("hide", !locked);
      updateButtonsState();
    }
    function updateCoach() {
      if (coachMsg) {
        coachTxtEl.textContent = coachMsg;
        coachEl.classList.add("show");
        return;
      }
      coachTxtEl.textContent = t2("coach");
      coachEl.classList.toggle(
        "show",
        state2.totalDabs >= 2 && !pendingDrops && state2.stirP < 0.08 && !pointer.down && !autoMixing && !state2.revealed
      );
    }
    function coachSay(text) {
      coachMsg = text;
      updateCoach();
      clearTimeout(coachTimer);
      coachTimer = setTimeout(() => {
        coachMsg = "";
        updateCoach();
      }, 1800);
    }
    function drawLocalStats() {
      const stats = getStats ? getStats() : { n: 0, sum: 0 };
      if (!stats.n) {
        rkBoxEl.classList.remove("on");
        rkBoxEl.innerHTML = "";
        return;
      }
      const avg = (Math.round(stats.sum / stats.n * 10) / 10).toFixed(1) + "%";
      rkBoxEl.innerHTML = `<div class="rkLine"><span>${mt2("avg")} <b>${avg}</b></span><span class="cntTag">(${stats.n})</span></div>`;
      rkBoxEl.classList.add("on");
    }
    function renderSeasonButton() {
      seasonPopover2.close();
      seasonBtnWrap.innerHTML = seasonPopover2.buttonHTML(state2.mSeason);
    }
    function renderTarget() {
      renderChain();
      renderRestoration();
      renderSeasonButton();
      if (blendToggle) {
        blendToggle.textContent = blend ? "↩ " + rescueText()[1] : "🧪 " + blendText()[0];
        blendToggle.setAttribute("aria-pressed", String(!!blend));
      }
      rescueToggle.textContent = rescue ? "↩ " + rescueText()[1] : "🎨 " + rescueText()[0];
      rescueToggle.setAttribute("aria-pressed", String(!!rescue));
      rescueStatus.hidden = !rescue;
      if (rescue) updateCounts();
      const T0 = getTarget();
      const nm = nameOf(T0.rgb)[getLang2()];
      const customTag = T0.custom ? `<span class="myTag">${T0.challenge ? "💌" : "🎨"} ${esc(T0.challenge && formatChallengeBadge ? formatChallengeBadge(T0.challenge) : getCustomTagLabel())}</span>` : "";
      const hintHtml = CONFIG.match.hint !== false
        ? `<button type="button" id="hintBtn">💡 ${esc(ht("btn"))}</button>`
        : "";
      if (blend) {
        const ratioBadge = (r) => (blend.a.ratio !== blend.b.ratio || r > 1) ? `<span class="blendRatio">×${r}</span>` : "";
        const aName = nameOf(blend.a.rgb)[getLang2()] || nameOf(blend.a.rgb).en;
        const bName = nameOf(blend.b.rgb)[getLang2()] || nameOf(blend.b.rgb).en;
        targetEl.innerHTML =
          `<div class="tMain">` +
            `<div class="lb">${esc(blendText()[0])}</div>` +
            `<div class="blendPair">` +
              `<div class="blendItem"><i class="blendSwatch" style="background:${blend.a.hex}" title="${esc(aName)} (${blend.a.hex})">${ratioBadge(blend.a.ratio)}</i><span class="blendName">${esc(aName)}</span></div>` +
              `<span class="blendOp">+</span>` +
              `<div class="blendItem"><i class="blendSwatch" style="background:${blend.b.hex}" title="${esc(bName)} (${blend.b.hex})">${ratioBadge(blend.b.ratio)}</i><span class="blendName">${esc(bName)}</span></div>` +
              `<span class="blendOp">=</span>` +
              `<div class="blendItem"><span class="blendMystery">?</span><span class="blendName">?</span></div>` +
            `</div>` +
            `<div class="best">${esc(blendText()[1])}</div>` +
          `</div>${hintHtml}`;
      } else {
        targetEl.innerHTML = `<i class="sq" style="background:${T0.hex}"></i><div class="tMain"><div class="lb">${mt2("make")}</div><div class="nm">${nm}</div><span class="hx" data-copy="${T0.hex}">${T0.hex}</span><div class="best">${customTag}${mt2("best")} ${T0.best != null ? T0.best + "%" : "—"}</div></div>${hintHtml}`;
      }
      if (chain) {
        targetEl.querySelector(".lb").textContent = mt2("make") + " · #" + (chain.leg + 1);
        targetEl.querySelector(".best").textContent = chainText()[1];
      }
      const hb = document.getElementById("hintBtn");
      if (hb) hb.addEventListener("click", (e) => {
        e.stopPropagation();
        showHint();
      });
      updateControls();
    }
    function updateCounts() {
      const rem = rescue ? Math.max(0, Math.round(dropsLeft() * 100) / 100) : null;
      if (knifeSizeCtrl) knifeSizeCtrl.setMaxAllowed(rescue ? rem : null);
      if (rescue) {
        const labels = rescueText();
        rescueStatus.textContent = labels[0] + " · " + labels[3] + " " + rescue.before + "% · " +
          labels[2] + " " + rem + "/" + rescueLimit;
      }
      jarsEl.querySelectorAll(".jar").forEach((j) => {
        j.disabled = !!rescue && dropsLeft() <= 1e-6;
        const c = state2.counts[j.dataset.pi] || 0;
        const el = j.querySelector(".cnt");
        el.textContent = "×" + Math.round(c * 100) / 100;
        el.classList.toggle("on", c > 0);
      });
    }
    function buildJars() {
      jarsEl.innerHTML = "";
      JAR_ORDER.forEach((pi) => {
        const p = state2.paints[pi];
        const b = document.createElement("button");
        b.type = "button";
        b.className = "jar";
        b.dataset.pi = pi;
        b.innerHTML = `<div class="nm"></div><div class="bw"></div><div class="cnt"></div>`;
        const label = p[getLang2()] || p.en;
        b.querySelector(".nm").textContent = label;
        b.title = label;
        b.querySelector(".bw").appendChild(baseCanvas(p));
        b.addEventListener("click", () => addPaint(pi, b));
        jarsEl.appendChild(b);
      });
      updateCounts();
      applyHintMark();
    }
    function recomputeMean() {
      state2.meanRGB = mixColors(state2.counts, state2.paints);
      if (state2.meanRGB) {
        state2.meanAbs = rgbToAbsorbance(state2.meanRGB, 5e-3);
      }
    }
    function addPaint(pi, btn) {
      const amt = knifeSizeCtrl ? knifeSizeCtrl.getSize() : 1;
      if (state2.revealed || busy || (rescue && (dropsLeft() <= 1e-6 || amt > dropsLeft() + 1e-6))) {
        audio2.stickyClick(0.15);
        return;
      }
      cancelAutoMix();
      clearHint();
      audio2.wake();
      if (CONFIG.match.maxDabs > 0 && state2.totalDabs + amt > CONFIG.match.maxDabs + 1e-3) {
        coachSay(mt2("max10"));
        audio2.stickyClick(0.2);
        btn.classList.add("shake");
        setTimeout(() => btn.classList.remove("shake"), 400);
        return;
      }
      // Deposit any still-flying drops before capturing the next Undo snapshot so Undo stays in sync.
      for (const dep of pendingDeposits) {
        if (!dep.applied) {
          dep.applied = true;
          field2.deposit(dep.paint, dep.gx, dep.gy, dep.amount);
        }
      }
      history.push(
        field2.snapshot({
          actionCount: recipeActions.length,
          counts: { ...state2.counts },
          totalDabs: state2.totalDabs,
          stirP: state2.stirP
        })
      );
      if (history.length > CONFIG.match.undoLimit) history.shift();
      const [gx, gy] = field2.pickSpot(pendingSpots, state2.HS, amt);
      pendingSpots.push([gx, gy]);
      const dep = { paint: state2.paints[pi], gx, gy, amount: amt, applied: false };
      pendingDeposits.push(dep);
      recipeActions.push(amt === 1 ? pi : [pi, amt]);
      const isNew = !state2.counts[pi];
      state2.counts[pi] = Math.round(((state2.counts[pi] || 0) + amt) * 100) / 100;
      state2.totalDabs = Math.round((state2.totalDabs + amt) * 100) / 100;
      state2.stirP = isNew ? 0 : state2.stirP * 0.5;
      recomputeMean();
      updateCounts();
      updateButtonsState();
      updateCoach();
      const jr = btn.querySelector(".blob").getBoundingClientRect();
      const cr = canvasEl2.getBoundingClientRect();
      const tx = cr.left + gx * renderer2.cs;
      const ty = cr.top + gy * renderer2.cs;
      const d = document.createElement("div");
      d.className = "drop";
      d.style.background = state2.paints[pi].hex;
      const sx = jr.left + jr.width / 2 - 9;
      const sy = jr.top + jr.height * 0.25 - 9;
      d.style.left = sx + "px";
      d.style.top = sy + "px";
      document.body.appendChild(d);
      pendingDrops++;
      const mx = (sx + tx) / 2;
      const my = Math.min(sy, ty) - 60;
      const ds = Math.max(0.6, Math.min(1.45, Math.sqrt(amt)));
      const anim = d.animate(
        [
          { transform: `translate(0,0) scale(${(0.6 * ds).toFixed(2)})` },
          { transform: `translate(${mx - sx}px,${my - sy}px) scale(${(1.1 * ds).toFixed(2)})`, offset: 0.5 },
          { transform: `translate(${tx - sx - 9}px,${ty - sy - 9}px) scale(${(1.3 * ds).toFixed(2)},${(0.8 * ds).toFixed(2)})` }
        ],
        { duration: 420, easing: "cubic-bezier(.45,0,.55,1)" }
      );
      anim.onfinish = () => {
        d.remove();
        pendingDrops--;
        const idx = pendingSpots.findIndex((p) => p[0] === gx && p[1] === gy);
        if (idx >= 0) pendingSpots.splice(idx, 1);
        const dIdx = pendingDeposits.indexOf(dep);
        if (dIdx >= 0) pendingDeposits.splice(dIdx, 1);
        if (!dep.applied) {
          dep.applied = true;
          field2.deposit(dep.paint, gx, gy, dep.amount);
        }
        audio2.dabSound();
        updateButtonsState();
        updateCoach();
      };
    }
    function hideResult() {
      clearTimeout(revealFxTimer);
      state2.revealed = false;
      resEl.classList.remove("show", "filled", "leave", "bump", "gold");
      updateControls();
    }
    function editCurrentMix() {
      if (busy || pendingDrops || !state2.revealed) return;
      audio2.wake();
      audio2.stickyClick(0.35);
      cancelAutoMix();
      clearHint();
      renderer2.cancelSettle();
      if (chain && chain.scores.length > chain.leg) {
        chain.scores.length = chain.leg;
      }
      hideResult();
      if (restoration) {
        if (restoration.scores.length > restoration.step) restoration.scores.length = restoration.step;
        if (restoration.repairs.length > restoration.step) restoration.repairs.length = restoration.step;
        renderRestoration();
        layoutCanvas2();
      } else {
        renderTarget();
      }
      updateCounts();
      updateButtonsState();
      updateCoach();
    }
    function revealResult() {
      if (state2.revealed || !state2.totalDabs || pendingDrops || state2.stirP < 1) return;
      clearHint();
      state2.revealed = true;
      state2.current = {
        rgb: state2.meanRGB.slice(),
        rec: { ...state2.counts },
        seed: Math.random() * 1e6 | 0
      };
      const T0 = getTarget();
      const mine = toHex(state2.current.rgb).toUpperCase();
      const sc = scoreOf(T0.rgb, state2.current.rgb);
      if (chain) {
        chain.scores[chain.leg] = sc.pct;
        const bestLen = store.get("cm_chain_best", 0);
        if (chain.scores.length > bestLen) store.set("cm_chain_best", chain.scores.length);
        audio2.starSound(sc.pct >= 90 ? 2 : sc.pct >= 70 ? 1 : 0);
        onScore(sc.pct, undefined, "chain");
        onSaveMixedColor(state2.current);
        renderTarget();
        return;
      }
      if (restoration) {
        restoration.scores[restoration.step] = sc.pct;
        restoration.repairs[restoration.step] = mine;
        divider.value = 50;
        renderRestoration();
        audio2.starSound(sc.pct >= 90 ? 2 : sc.pct >= 70 ? 1 : 0);
        onScore(sc.pct, undefined, "restoration");
        onSaveMixedColor(state2.current);
        updateControls();
        layoutCanvas2();
        return;
      }
      const lang2 = getLang2();
      const lum = (h) => {
        const c = hex2rgb(lc(h));
        return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
      };
      const half = (h) => `<div class="half${lum(h) > 0.72 ? " lt" : ""}" style="background:${h}"></div>`;
      const info = (hex, rgb) => `<div><div class="resultName">${nameOf(rgb)[lang2]}</div><button type="button" class="resultHex" data-copy="${hex}">${hex} ⧉</button></div>`;
      resEl.innerHTML = `<div class="duo">${half(T0.hex)}<div class="half slot"><i class="fill" style="background:${mine}"></i></div></div><div class="duoInfo">${info(T0.hex, T0.rgb)}${info(mine, state2.current.rgb)}</div><div class="later"><div class="pl">${mt2("match")}</div><div class="pct"><span id="mPct">0</span><small>%</small></div><div class="resultComment"></div><div><span id="mAdded">${mt2("added")}</span></div></div>`;
      if (rescue) {
        const [,,,before,after] = rescueText();
        resEl.querySelector(".pl").textContent = before + " " + rescue.before + "% → " + after;
      }
      resEl.style.setProperty("--rt", targetEl.offsetTop - 4 + "px");
      resEl.classList.remove("filled", "leave", "gold");
      resEl.classList.add("show");
      busy = true;
      flyToSlot({
        hex: mine,
        field: field2,
        renderer: renderer2,
        canvasEl: canvasEl2,
        resCardEl: resEl,
        done() {
          resEl.classList.add("filled");
          const pctEl = document.getElementById("mPct");
          const t0 = performance.now();
          function countUp(now) {
            const k = Math.min(1, (now - t0) / 700);
            if (pctEl) pctEl.textContent = String(Math.round(sc.pct * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(countUp);
          }
          requestAnimationFrame(countUp);
          clearTimeout(revealFxTimer);
          revealFxTimer = setTimeout(() => {
            if (!state2.revealed) return;
            if (sc.pct >= 100) {
              audio2.perfectSound();
              playPerfectFx({ resCardEl: resEl, target: T0, paints: state2.paints });
            } else {
              audio2.starSound(sc.pct >= 90 ? 2 : sc.pct >= 70 ? 1 : 0);
              playTargetSheen(resEl);
            }
          }, 720);
          setTimeout(() => {
            busy = false;
            updateButtonsState();
          }, 400);
        }
      });
      if (rescue || blend) {
        if (!T0.ranked) {
          T0.ranked = true;
          onScore(sc.pct, undefined, rescue ? "rescue" : "blend");
        }
      } else {
        const saved = store.get("cm_match_cur", null);
        if (saved?.roundId === T0.roundId && saved.ranked) T0.ranked = true;
        T0.best = Math.max(sc.pct, T0.best || 0, saved?.roundId === T0.roundId ? saved.best || 0 : 0);
        if (!T0.ranked) {
          onScore(sc.pct, T0.custom ? undefined : T0.roundId, T0.custom ? "custom" : "match");
          T0.ranked = true;
        }
        store.set("cm_match_cur", T0);
      }
      drawLocalStats();
      onSaveMixedColor(state2.current);
      if (!rescue && !blend) setTimeout(onPrepNext, 1200);
      updateControls();
    }
    function newRound() {
      if (pendingDrops) return;
      cancelAutoMix();
      clearHint();
      renderer2.settleFx = null;
      hideResult();
      field2.clear();
      state2.counts = {};
      state2.totalDabs = 0;
      state2.stirP = 0;
      state2.meanRGB = null;
      pointer.parked = false;
      knife2.resetPaint();
      history = [];
      recipeActions.length = 0;
      field2.dabScale = 0.85;
      if (rescue) {
        state2.counts = { ...rescue.initial };
        state2.totalDabs = startingDabs;
        recomputeMean();
        state2.stirP = 1;
      }
      renderTarget();
      buildJars();
      layoutCanvas2();
      if (rescue) {
        const startingPaint = { rgb: state2.meanRGB, abs: state2.meanAbs };
        for (let i = 0; i < startingDabs; i++) {
          field2.deposit(startingPaint, ...field2.pickSpot([], state2.HS));
        }
      }
      drawLocalStats();
      updateButtonsState();
      updateCoach();
    }
    function slideRound(advanceStage) {
      if (busy || pendingDrops) return;
      if (restoration) {
        if (!state2.revealed) return;
        if (advanceStage && restoration.step === 0) {
          restoration.step = 1;
          newRound();
          return;
        }
        if (!advanceStage) {
          restoration.step = 0;
          restoration.repairs = [];
          restoration.scores = [];
          newRound();
          return;
        }
      }
      if (chain) {
        if (!state2.revealed) return;
        if (advanceStage) {
          recipeActions.push("next");
          const prevTarget = getTarget();
          const baseCounts = Object.values(state2.counts).some((v) => v > 0) ? state2.counts : prevTarget.rec;
          const nextTarget = extendChainTarget(baseCounts, state2.paints, prevTarget.rgb);
          chain.leg++;
          chain.targets[chain.leg] = nextTarget;
          history = [];
          clearHint();
          hideResult();
          renderTarget();
          updateCoach();
        } else {
          chain = createChain();
          newRound();
        }
        return;
      }
      busy = true;
      audio2.wake();
      const oldHex = getTarget().hex;
      resEl.classList.add("leave");
      audio2.whooshSound(0);
      dishBoxEl.style.transition = "transform .42s cubic-bezier(.55,0,.9,.4),opacity .42s";
      dishBoxEl.style.transform = "translateX(-115%) rotate(-5deg)";
      dishBoxEl.style.opacity = ".4";
      setTimeout(() => {
        if (advanceStage && restoration) restoration = createRestoration((restoration.scene + 1) % RESTORE_SCENE_COUNT);
        else if (advanceStage && blend) blend = createBlend();
        else if (advanceStage && rescue) rescue = generateRescue();
        else if (advanceStage) onNextStage();
        resEl.classList.remove("leave");
        newRound();
        dishBoxEl.style.transition = "none";
        dishBoxEl.style.transform = "translateX(115%) rotate(5deg)";
        dishBoxEl.style.opacity = ".4";
        void dishBoxEl.offsetWidth;
        dishBoxEl.style.transition = "transform .55s cubic-bezier(.2,1.25,.35,1),opacity .3s";
        dishBoxEl.style.transform = "none";
        dishBoxEl.style.opacity = "1";
        audio2.whooshSound(1);
        if (getTarget().hex !== oldHex) wipeTargetSwatch(oldHex);
        setTimeout(() => {
          dishBoxEl.style.transition = "";
          busy = false;
        }, 600);
      }, 440);
    }
    seasonBtnWrap.addEventListener("click", (e) => {
      const b = e.target.closest(".sselBtn");
      if (!b) return;
      e.stopPropagation();
      seasonPopover2.toggleFamilies(b, {
        cur: state2.mSeason,
        pick(k) {
          if (k === state2.mSeason || isBusy()) return;
          onSeasonChange(k);
          newRound();
        }
      });
    });
    undoBtn.addEventListener("click", () => {
      cancelAutoMix();
      clearHint();
      if (pendingDrops || busy || !history.length) {
        audio2.stickyClick(0.2);
        return;
      }
      const snap = history.pop();
      recipeActions.length = snap.actionCount;
      field2.restore(snap);
      state2.counts = { ...snap.counts };
      state2.totalDabs = snap.totalDabs;
      state2.stirP = snap.stirP;
      recomputeMean();
      updateCounts();
      hideResult();
      updateButtonsState();
      updateCoach();
      audio2.stickyClick(0.35);
    });
    washBtn.addEventListener("click", () => {
      cancelAutoMix();
      if (isBusy()) return;
      audio2.wake();
      if (state2.totalDabs) audio2.stickyClick(0.35);
      newRound();
    });
    if (autoMixBtn) {
      autoMixBtn.addEventListener("click", () => startAutoMix());
    }
    halfBtn.addEventListener("click", () => {
      if (rescue || state2.revealed || pendingDrops || busy || !(state2.totalDabs > 0.6) || state2.stirP < 1) return;
      clearHint();
      audio2.wake();
      history.push(
        field2.snapshot({
          actionCount: recipeActions.length,
          counts: { ...state2.counts },
          totalDabs: state2.totalDabs,
          stirP: state2.stirP
        })
      );
      if (history.length > CONFIG.match.undoLimit) history.shift();
      busy = true;
      updateButtonsState();
      runTossHalf({
        field: field2,
        renderer: renderer2,
        canvasEl: canvasEl2,
        knife: knife2,
        audio: audio2,
        onComplete() {
          recipeActions.push("half");
          for (const k in state2.counts) state2.counts[k] *= 0.5;
          state2.totalDabs = Object.values(state2.counts).reduce((a, b) => a + b, 0);
          recomputeMean();
          updateCounts();
          busy = false;
          updateButtonsState();
        }
      });
    });
    doneBtn.addEventListener("click", () => {
      audio2.wake();
      if (state2.revealed || pendingDrops || busy) return;
      if (rescue && Math.abs(dropsLeft()) > 1e-6) return;
      if (!state2.totalDabs) {
        coachSay(mt2("needPaint"));
        doneBtn.classList.add("shake");
        setTimeout(() => doneBtn.classList.remove("shake"), 400);
        audio2.stickyClick(0.2);
        return;
      }
      pointer.down = false;
      state2.stirP = Math.max(state2.stirP, 1);
      revealResult();
      if (state2.revealed && state2.meanRGB) {
        renderer2.startSettle(state2.meanAbs);
      }
    });
    if (editBtn) editBtn.addEventListener("click", editCurrentMix);
    retryBtn.addEventListener("click", () => slideRound(false));
    nextBtn.addEventListener("click", () => slideRound(true));
    document.addEventListener("pointerdown", (e) => {
      if (pointer.down || state2.revealed || busy) return;
      if ((e.target.closest("#mTarget") && !(pointer.parked && e.target.closest(".sq"))) ||
          (e.target.closest("#restorePanel") && !(pointer.parked && e.target.closest("#restoreArt"))) ||
          e.target.closest(
        "dialog, button, input, a, .ov, .knifeSizeBar, header, #mSeasonRow, #sselPop, #hintMsg, #mRes, #cfMenu, #abOv, #palSheet, #langMenu"
      )) {
        return;
      }
      cancelAutoMix();
      e.preventDefault();
      audio2.wake();
      const r = canvasEl2.getBoundingClientRect();
      pointer.down = true;
      renderer2.cancelSettle();
      pointer.id = e.pointerId;
      pointer.fx = e.clientX - r.left;
      pointer.fy = e.clientY - r.top;
      pointer.ang = -32 * state2.HS;
      knife2.state.vx = 0;
      [pointer.x, pointer.y] = knife2.tipFrom(
        pointer.fx,
        pointer.fy,
        pointer.ang,
        renderer2.S,
        renderer2.CW,
        renderer2.CH
      );
      pointer.lx = pointer.x;
      pointer.ly = pointer.y;
      try {
        canvasEl2.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      coachEl.classList.remove("show");
    });
    window.addEventListener("pointermove", (e) => {
      if (!pointer.down || e.pointerId !== pointer.id) return;
      const r = canvasEl2.getBoundingClientRect();
      const fx = e.clientX - r.left;
      const fy = e.clientY - r.top;
      knife2.state.vx = knife2.state.vx * 0.7 + (fx - pointer.fx) / Math.max(1, renderer2.S) * 100 * 0.3;
      pointer.fx = fx;
      pointer.fy = fy;
      pointer.ang = -32 * state2.HS + Math.max(-14, Math.min(14, knife2.state.vx * 1.6));
      const [x, y] = knife2.tipFrom(
        fx,
        fy,
        pointer.ang,
        renderer2.S,
        renderer2.CW,
        renderer2.CH
      );
      const onDish = (px, py) => px >= 0 && px < r.width && py >= 0 && py < r.height;
      if (!onDish(x, y) || !onDish(pointer.x, pointer.y)) {
        pointer.x = x;
        pointer.y = y;
        pointer.touch = pointer.speed = 0;
        return;
      }
      const g0x = pointer.x / renderer2.cs;
      const g0y = pointer.y / renderer2.cs;
      const g1x = x / renderer2.cs;
      const g1y = y / renderer2.cs;
      const dist = Math.hypot(g1x - g0x, g1y - g0y);
      const steps = Math.max(1, Math.ceil(dist / (2 * field2.SC)));
      let touched = 0;
      for (let s = 1; s <= steps; s++) {
        const ax = g0x + (g1x - g0x) * (s - 1) / steps;
        const ay = g0y + (g1y - g0y) * (s - 1) / steps;
        const bx = g0x + (g1x - g0x) * s / steps;
        const by = g0y + (g1y - g0y) * s / steps;
        touched += field2.smudge(ax, ay, bx, by, state2.stirP, state2.meanAbs, !!state2.meanRGB, knife2.getBladeScale());
      }
      if (state2.totalDabs && touched > steps * 1.2 * field2.SC * field2.SC) {
        const before = state2.stirP;
        state2.stirP = Math.min(
          1,
          state2.stirP + dist / (620 * field2.SC * (1 + 0.12 * state2.totalDabs))
        );
        updateButtonsState();
        if (before < 1 && state2.stirP >= 1) {
          audio2.tick();
          updateCoach();
        }
      }
      pointer.speed = pointer.speed * 0.6 + dist / field2.SC * 0.4 * (touched > 0 ? 1 : 0.2);
      pointer.touch = touched / steps / (field2.SC * field2.SC);
      pointer.lastMove = performance.now();
      pointer.x = x;
      pointer.y = y;
    });
    const endPointer = (e) => {
      if (!pointer.down || e.pointerId !== pointer.id) return;
      pointer.parked = true;
      if (pointer.touch > 0.5) audio2.stickyClick(0.5);
      pointer.down = false;
      pointer.touch = 0;
      updateCoach();
    };
    window.addEventListener("pointerup", endPointer);
    window.addEventListener("pointercancel", endPointer);
    return {
      pointer,
      isBusy,
      newRound,
      slideRound,
      renderTarget,
      buildJars,
      drawLocalStats,
      updateControls,
      updateCoach
    };
  }


  if (typeof document !== "undefined" && document.getElementById("dish")) {
    let lang = resolveInitialLang();
  const getLang = () => lang;
  const t = (key) => (STRINGS[lang] || STRINGS.en)[key] ?? STRINGS.en[key] ?? key;
  const mt = (key) => (MATCH_STRINGS[lang] || MATCH_STRINGS.en)[key] ?? MATCH_STRINGS.en[key] ?? key;
  const paints = BASE_PAINTS.map((p) => {
    const rgb = hex2rgb(p.hex);
    return { ...p, rgb, abs: rgbToAbsorbance(rgb) };
  });
  const orig9 = paints.map((p) => ({ ...p, rgb: p.rgb.slice(), abs: p.abs.slice() }));
  let stage = store.get("cm_match_stage", 1);
  let curT = store.get("cm_match_cur", null);
  let mSeason = store.get("cm_match_season", "all");
  if (SEASONS.includes(mSeason)) {
    mSeason = SEASON_FAMILIES[Math.floor(SEASONS.indexOf(mSeason) / 3)];
  }
  if (mSeason !== "all" && !SEASON_FAMILIES.includes(mSeason)) mSeason = "all";
  let customPaintsActive = false;
  applySeasonPaints(paints, orig9, mSeason);
  const book = store.get("cm_free_book", []);
  const pals = loadPalettes(t("favName"));
  let customs = store.get("cm_custom", []);
  function addCustomColor(hex) {
    if (customs.some((c) => lc(c.hex) === lc(hex))) return;
    if (orig9.some((p) => deltaE(p.rgb, hex2rgb(hex)) < 2)) return;
    customs.unshift({ hex });
    if (customs.length > CONFIG.swatchBookLimit) {
      const mask = buildKeepMask(customs, state.pals);
      customs = customs.filter((_, i) => mask[i]);
    }
    store.set("cm_custom", customs);
  }
  const state = {
    paints,
    book,
    pals,
    mSeason,
    HS: loadHandedness(),
    counts: {},
    totalDabs: 0,
    stirP: 0,
    meanRGB: null,
    meanAbs: [0, 0, 0],
    revealed: false,
    current: null,
    bookPal: "all",
    tagMode: false,
    savePals() {
      store.set("cm_pals", state.pals);
    }
  };
  const targetGen = createTargetGenerator(paints);
  function ensureTarget() {
    if (curT && curT.custom && curT.stage === stage && (curT.season || "all") === state.mSeason) {
      if (!customPaintsActive && curT.paints) {
        setPaintHexList(paints, curT.paints, "q");
        customPaintsActive = true;
        targetGen.invalidateCache();
      }
      return curT;
    }
    if (customPaintsActive) {
      customPaintsActive = false;
      applySeasonPaints(paints, orig9, state.mSeason);
      targetGen.invalidateCache();
    }
    if (!curT || curT.stage !== stage || curT.free !== 6 || (curT.season || "all") !== state.mSeason || !Array.isArray(curT.rgb)) {
      curT = targetGen.consumePrecomputed(stage, state.mSeason) || targetGen.generate(stage, state.mSeason);
      curT.roundId = freshId();
      store.set("cm_match_cur", curT);
    } else if (!curT.roundId) {
      curT.roundId = freshId();
      store.set("cm_match_cur", curT);
    }
    return curT;
  }
  if (curT && curT.custom && curT.paints) {
    setPaintHexList(paints, curT.paints, "q");
    customPaintsActive = true;
  }
  // Recover old saves on their original palette before admitting the round.
  if (curT && !isPerfectRecipe(curT.rgb, curT.rec, paints)) {
    const rec = {};
    if (Array.isArray(curT.rgb)) bestReach(curT.rgb, JAR_ORDER.map(i => paints[i].hex), false, rec);
    if (isPerfectRecipe(curT.rgb, rec, paints)) {
      curT.rec = rec;
      store.set("cm_match_cur", curT);
    } else {
      const solved = curT.custom && /^#[0-9a-f]{6}$/i.test(curT.hex) && pickPaintsForHex(curT.hex, orig9);
      if (solved) {
        setPaintHexList(paints, solved.list, "q");
        customPaintsActive = true;
        Object.assign(curT, {rgb: hex2rgb(lc(curT.hex)), rec: solved.rec, paints: solved.list});
        store.set("cm_match_cur", curT);
      } else {
        curT = null;
        ensureTarget();
      }
    }
  }
  const showToast = createToast();
  const copyHex = createCopyHex(showToast, t);
  bindCopyDelegation(copyHex);

  let challengeParamRaw = "";
  try {
    challengeParamRaw = new URLSearchParams(location.search).get("q") || "";
  } catch (_) {}
  function clearChallengeQuery() {
    if (!challengeParamRaw) return;
    challengeParamRaw = "";
    try {
      const u = new URL(location.href);
      if (u.searchParams.has("q")) {
        u.searchParams.delete("q");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }
    } catch (_) {}
  }
  if (challengeParamRaw) {
    const ch = decodeChallenge(challengeParamRaw, orig9);
    if (ch) {
      setPaintHexList(paints, ch.list, "q");
      customPaintsActive = true;
      targetGen.invalidateCache();
      curT = {
        hex: ch.hex,
        rgb: ch.rgb,
        rec: ch.rec,
        stage,
        free: 6,
        season: state.mSeason,
        custom: true,
        paints: ch.list,
        best: null,
        challenge: { from: ch.from, msg: ch.msg }
      };
      store.set("cm_match_cur", curT);
    } else {
      clearChallengeQuery();
      setTimeout(() => {
        showToast(lang === "vi" ? "Link đố không hợp lệ hoặc màu ngoài dải 100%." : "Invalid or unachievable challenge link.");
      }, 250);
    }
  }
  const MATCH_GRIP_Y = 136;
  const MATCH_KNIFE_SCALE = 0.56;
  const audio = createAudioEngine();
  const field = createPaintField();
  const canvasEl = document.getElementById("dish");
  const wrapEl = document.getElementById("dishWrap");
  const boxEl = document.getElementById("dishBox");
  const renderer = createRenderer(canvasEl, wrapEl, boxEl, field);
  const glossCtrl = createGlossController({
    renderer,
    canvasEl,
    glossBtn: document.getElementById("glossBtn"),
    audio,
    getLang,
    enabled: CONFIG.match.mixGlossToggle !== false
  });
  const knife = createKnifeController(
    document.getElementById("knife"),
    document.getElementById("kPaint"),
    canvasEl,
    { gripY: MATCH_GRIP_Y, scaleFactor: MATCH_KNIFE_SCALE, baseBlade: 0.8 }
  );
  const knifeSizeCtrl = createKnifeSizeController({
    containers: [document.getElementById("knifeSizeBar")],
    knife,
    audio,
    getLang
  });
  function layoutCanvas() {
    renderer.layout(() => {
      const d = (MATCH_GRIP_Y - 2) * knife.scale(renderer.S) / renderer.cs;
      field.reachX = field.N - (Math.sin(32 * Math.PI / 180) * d + 8 / renderer.cs);
      field.reachY = field.NY - Math.cos(32 * Math.PI / 180) * d * 0.9;
    });
  }
  const seasonPopover = createSeasonPopover({ t, getLang, audio });
  const paletteSheet = createPaletteSheet({
    state,
    t,
    audio,
    onChange() {
      if (swatchBook.isOpen()) swatchBook.show();
    }
  });
  const swatchBook = createSwatchBook({
    state,
    t,
    getLang,
    audio,
    paletteSheet,
    seasonPopover,
    onDeleteColor({ hex, hexes, palId }) {
      const list = hexes && hexes.length ? hexes : hex ? [hex] : [];
      const res = removeSavedColors({ hexes: list, palId, book: state.book, customs, pals: state.pals });
      if (!res.removed) return;
      if (res.scope === "all") {
        state.book = res.book;
        customs = res.customs;
        store.set("cm_free_book", state.book);
        store.set("cm_custom", customs);
        store.set("cm_pals", state.pals);
        const msg = list.length === 1
          ? (lang === "vi" ? `Đã xóa màu ${list[0].toUpperCase()}` : `Deleted ${list[0].toUpperCase()}`)
          : (lang === "vi" ? `Đã xóa ${res.removed} màu` : `Deleted ${res.removed} colors`);
        showToast(msg);
      } else {
        store.set("cm_pals", state.pals);
        const palTitle = res.palId === "fav" ? t("favName") : res.palName;
        const msg = list.length === 1
          ? (lang === "vi" ? `Đã gỡ ${list[0].toUpperCase()} khỏi ${palTitle}` : `Removed ${list[0].toUpperCase()} from ${palTitle}`)
          : (lang === "vi" ? `Đã gỡ ${res.removed} màu khỏi ${palTitle}` : `Removed ${res.removed} colors from ${palTitle}`);
        showToast(msg);
      }
      audio.stickyClick(0.3);
    },
    onSelectFromBook() {
      return false;
    }
  });
  function applyCustomHexTarget(hex, paintList, rec) {
    clearChallengeQuery();
    setPaintHexList(paints, paintList, "q");
    customPaintsActive = true;
    targetGen.invalidateCache();
    curT = {
      hex,
      rgb: hex2rgb(lc(hex)),
      rec,
      stage,
      free: 6,
      season: state.mSeason,
      custom: true,
      paints: paintList,
      best: null
    };
    store.set("cm_match_cur", curT);
    matchScreen.slideRound(false);
  }
  const shareModal = createShareChallengeModal({
    getLang,
    audio,
    showToast,
    isBusy: () => matchScreen.isBusy(),
    getCurrentChallengeData() {
      const T0 = ensureTarget();
      return T0 ? { hex: T0.hex, paints: JAR_ORDER.map((i) => paints[i].hex) } : null;
    }
  });
  const photoPicker = createPhotoPicker({
    getLang,
    audio,
    getPaints: () => orig9,
    mode: "match",
    isBusy: () => matchScreen.isBusy(),
    solveExact: (hex) => pickPaintsForHex(hex, orig9),
    onPlayMatch: applyCustomHexTarget,
    onShareChallenge(hex, list) {
      shareModal.open({ hex, paints: list });
    }
  });
  const customHexModal = createCustomHexModal({
    orig9,
    getLang,
    audio,
    getCurrentTarget: ensureTarget,
    isBusy: () => matchScreen.isBusy(),
    onPlayCustomHex: applyCustomHexTarget,
    onShareCustomHex(hex, list) {
      shareModal.open({ hex, paints: list });
    }
  });
  const ranking = createRanking(getLang);
  const matchScreen = createMatchScreen({
    onScore: ranking.record,
    getStats: ranking.getStats,
    state,
    field,
    renderer,
    knife,
    audio,
    t,
    mt,
    getLang,
    seasonPopover,
    knifeSizeCtrl,
    getTarget: ensureTarget,
    onSeasonChange(nextSeason) {
      clearChallengeQuery();
      state.mSeason = nextSeason;
      store.set("cm_match_season", nextSeason);
      customPaintsActive = false;
      applySeasonPaints(paints, orig9, nextSeason);
      targetGen.invalidateCache();
      curT = null;
    },
    onNextStage() {
      clearChallengeQuery();
      stage++;
      store.set("cm_match_stage", stage);
      if (curT && curT.custom) {
        curT = null;
        customPaintsActive = false;
        applySeasonPaints(paints, orig9, state.mSeason);
        targetGen.invalidateCache();
      }
    },
    onPrepNext() {
      const T0 = ensureTarget();
      targetGen.prepNext(stage, state.mSeason, !!T0.custom);
    },
    onSaveMixedColor(current) {
      const hx = toHex(current.rgb);
      addCustomColor(hx);
      if (!state.book.length || lc(state.book[0].hex) !== lc(hx)) {
        state.book.unshift({
          hex: hx,
          seed: current.seed,
          q: stage,
          rec: Object.keys(current.rec).filter((k) => current.rec[k] > 0).map((k) => ({
            h: state.paints[k].hex,
            ja: state.paints[k].ja,
            en: state.paints[k].en,
            n: Math.round(current.rec[k] * 100) / 100
          }))
        });
        if (state.book.length > CONFIG.swatchBookLimit) {
          const mask = buildKeepMask(state.book, state.pals);
          state.book = state.book.filter((_, i) => mask[i]);
        }
        store.set("cm_free_book", state.book);
      }
    },
    getCustomTagLabel: () => customHexModal.getTagLabel(),
    formatChallengeBadge: (ch) => shareModal.formatBadge(ch),
    layoutCanvas
  });
  const menuModals = createMenuModals({
    state,
    t,
    getLang,
    setLang(nextLang) {
      lang = nextLang;
      store.set("cm_lang", lang);
      applyLang();
    },
    audio,
    onHandChange(isLeft) {
      state.HS = isLeft ? -1 : 1;
      saveHandedness(isLeft);
    },
    aboutData: MATCH_ABOUT,
    appName: CONFIG.match.appName
  });
  const toolsMenu = document.getElementById("matchTools");
  const toolsSummary = toolsMenu.querySelector("summary");
  function closeTools() {
    if (toolsMenu.contains(document.activeElement)) toolsSummary.focus();
    toolsMenu.open = false;
  }
  document.getElementById("matchToolList").addEventListener("click", e => {
    if (e.target.closest("button")) closeTools();
  }, true);
  document.addEventListener("pointerdown", e => {
    if (toolsMenu.open && !toolsMenu.contains(e.target)) closeTools();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && toolsMenu.open) closeTools();
  });
  function applyLang() {
    const modeLabels = {vi:"Chế độ chơi", en:"Game modes", ja:"ゲームモード", zh:"游戏模式", zht:"遊戲模式", ko:"게임 모드", es:"Modos de juego", pt:"Modos de jogo", fr:"Modes de jeu", de:"Spielmodi", it:"Modalità di gioco", ru:"Режимы игры", id:"Mode permainan", th:"โหมดเกม", tr:"Oyun modları"};
    document.getElementById("matchToolsLabel").textContent = modeLabels[lang] || modeLabels.en;
    document.documentElement.lang = lang === "zht" ? "zh-Hant" : lang;
    document.title = CONFIG.match.appName;
    document.querySelectorAll(".modeNav").forEach(nav => {
      nav.ariaLabel = lang === "vi" ? "Chế độ chơi" : "Game mode";
      nav.querySelector('[data-mode="mix"]').textContent = lang === "vi" ? "Pha tự do" : "Mix";
      nav.querySelector('[data-mode="match"]').textContent = lang === "vi" ? "Pha theo mẫu" : "Match";
    });
    document.querySelectorAll("[data-t]").forEach((el) => {
      el.textContent = t(el.dataset.t);
    });
    menuModals.paintMenu();
    glossCtrl.updateButton();
    knifeSizeCtrl.updateUI();
    ranking.render();
    customHexModal.paintButton();
    shareModal.paintButton();
    photoPicker.paintButton();
    matchScreen.renderTarget();
    matchScreen.drawLocalStats();
    matchScreen.buildJars();
    matchScreen.updateCoach();
    if (swatchBook.isOpen()) swatchBook.show();
  }
  function loop(now) {
    if (renderer.settleFx) renderer.tickSettle();
    knife.update({
      S: renderer.S,
      HS: state.HS,
      pointer: matchScreen.pointer,
      totalDabs: state.totalDabs,
      meanRGB: state.meanRGB
    });
    audio.stirAudio(now || performance.now(), matchScreen.pointer);
    if (!matchScreen.pointer.down) matchScreen.pointer.speed *= 0.8;
    if (field.dirty) {
      renderer.render();
      field.dirty = false;
    }
    requestAnimationFrame(loop);
  }
  window.addEventListener("resize", layoutCanvas);
  applyLang();
  matchScreen.newRound();
  document.body.classList.remove("cm-loading");
  requestAnimationFrame(loop);
  }
})(window.CM = window.CM || {});

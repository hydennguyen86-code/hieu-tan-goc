/* [Fable] Bilingual text. Every piece of content is a "Bi" object: { vi: '...', en: '...' }.
 * Both languages are always put in the DOM; CSS (html[data-lang]) decides what is visible:
 *   vi   -> Vietnamese only        both -> Vietnamese + smaller English        en -> English only
 * So switching language never re-renders a lesson and never loses widget state.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;

  var S = {
    appName:        { vi: 'Hiểu Tận Gốc', en: 'Learn From the Roots' },
    home:           { vi: 'Trang chủ', en: 'Home' },
    map:            { vi: 'Bản đồ kiến thức', en: 'Knowledge map' },
    mapShort:       { vi: 'Bản đồ', en: 'Map' },
    arenaShort:     { vi: 'Thành tích', en: 'Awards' },
    mistakesShort:  { vi: 'Lỗi hay sai', en: 'Mistakes' },   // the tab bar on phones and iPad portrait (css/mobile.css)
    review:         { vi: 'Ôn tập', en: 'Review' },
    parent:         { vi: 'Bố mẹ', en: 'Parents' },
    switchProfile:  { vi: 'Đổi người học', en: 'Switch learner' },
    learnerCreate:  { vi: 'Tạo hồ sơ người học', en: 'Create learner profile' },
    learnerLocal:   { vi: 'Mỗi hồ sơ lưu tiến độ riêng trong trình duyệt này.', en: 'Each profile keeps its own progress in this browser.' },
    learnerCancel:  { vi: 'Quay lại', en: 'Back' },
    learnerGrade:   { vi: 'Lớp đang học', en: 'Grade' },
    learnerChooseGrade: { vi: 'Chọn lớp', en: 'Choose a grade' },
    learnerInvalid: { vi: 'Nhập tên từ 1 đến 24 ký tự và chọn lớp từ 1 đến 12.', en: 'Enter a name of 1–24 characters and select a grade from 1 to 12.' },
    switchShort:    { vi: 'Đổi', en: 'Switch' },
    whoLearns:      { vi: 'Hôm nay ai học nào?', en: 'Who is learning today?' },
    grade:          { vi: 'Lớp {n}', en: 'Grade {n}' },
    hello:          { vi: 'Chào {name}!', en: 'Hi {name}!' },
    langVi:         { vi: 'Tiếng Việt', en: 'Vietnamese' },
    langBoth:       { vi: 'Việt + Anh', en: 'Viet + English' },
    langEn:         { vi: 'Tiếng Anh', en: 'English' },
    reviewToday:    { vi: 'Ôn tập hôm nay', en: "Today's review" },
    cardsDue:       { vi: 'Thẻ đang chờ con: {n}', en: 'Cards waiting: {n}' },
    noCardsDue:     { vi: 'Hôm nay chưa có thẻ nào cần ôn. Tuyệt vời!', en: 'No cards to review today. Great!' },
    nextDue:        { vi: 'Lần ôn tiếp theo: {d}', en: 'Next review: {d}' },
    startReview:    { vi: 'Ôn ngay', en: 'Review now' },
    continueLearn:  { vi: 'Học tiếp', en: 'Keep learning' },
    startLesson:    { vi: 'Bắt đầu', en: 'Start' },
    resumeLesson:   { vi: 'Học tiếp', en: 'Continue' },
    redoLesson:     { vi: 'Học lại', en: 'Study again' },
    gradeSoon:      { vi: 'Lớp này đang được soạn bài. Con quay lại sau nhé!', en: 'Lessons for this grade are on the way. Please come back later!' },
    gradeSoonTag:   { vi: 'sắp có', en: 'coming soon' },
    allDone:        { vi: 'Con đã học hết các bài đang mở. Hãy ôn tập để nhớ lâu nhé!', en: 'You finished every open lesson. Keep reviewing to remember!' },
    lessonsBySubject: { vi: 'Các bài học', en: 'Lessons' },
    openMap:        { vi: 'Xem bản đồ', en: 'Open the map' },
    minutes:        { vi: '{n} phút', en: '{n} min' },
    st_soon:        { vi: 'Đang soạn', en: 'Coming soon' },
    st_locked:      { vi: 'Chưa mở', en: 'Locked' },
    st_available:   { vi: 'Sẵn sàng', en: 'Ready' },
    st_started:     { vi: 'Đang học', en: 'In progress' },
    'st_needs-work': { vi: 'Cần luyện thêm', en: 'Needs practice' },
    st_passed:      { vi: 'Đã vững', en: 'Solid' },
    st_mastered:    { vi: 'Nhớ lâu', en: 'Mastered' },
    lockedBecause:  { vi: 'Con cần học vững bài này trước:', en: 'First get solid on:' },
    askParentUnlock: { vi: 'Hoặc nhờ bố mẹ mở khoá ở trang Bố mẹ.', en: 'Or ask a parent to unlock it on the Parents page.' },
    soonBody:       { vi: 'Bài này đang được soạn. Con quay lại sau nhé!', en: 'This lesson is being written. Come back later!' },
    mapLegend:      { vi: 'Chọn môn rồi mở “Xem liên hệ” để biết nên học bài nào trước.', en: 'Choose a subject and open “See connections” to find what to learn first.' },

    foundation:     { vi: 'Nền tảng', en: 'Foundation' },
    mapAllGrades:   { vi: 'Xem mọi lớp', en: 'Show all grades' },
    step_hook:      { vi: 'Đoán thử', en: 'Predict' },
    step_explore:   { vi: 'Khám phá', en: 'Explore' },
    step_why:       { vi: 'Vì sao?', en: 'Why?' },
    step_summary:   { vi: 'Sơ đồ', en: 'Big picture' },
    step_practice:  { vi: 'Luyện tập', en: 'Practice' },
    step_apply:     { vi: 'Thực tế', en: 'Real life' },
    step_review:    { vi: 'Ghi nhớ', en: 'Remember' },
    step_exam:      { vi: 'Thi thử', en: 'Practice test' },
    next:           { vi: 'Tiếp tục', en: 'Next' },
    back:           { vi: 'Quay lại', en: 'Back' },
    finish:         { vi: 'Hoàn thành', en: 'Finish' },
    backHome:       { vi: 'Về trang chủ', en: 'Back to home' },
    needPrediction: { vi: 'Con hãy chọn một dự đoán trước đã. Đoán sai cũng không sao!', en: 'Pick a prediction first. A wrong guess is totally fine!' },
    needTasks:      { vi: 'Con hãy thử hết các nhiệm vụ khám phá rồi đi tiếp nhé.', en: 'Try all the explore tasks before moving on.' },
    needAnswers:    { vi: 'Con hãy trả lời đúng các câu hỏi rồi đi tiếp nhé.', en: 'Answer the questions correctly before moving on.' },
    needCards:      { vi: 'Con hãy xem hết các thẻ ghi nhớ nhé.', en: 'Go through all the memory cards first.' },
    yourPrediction: { vi: 'Con đã dự đoán:', en: 'You predicted:' },
    predictionNote: { vi: 'Con đã đoán xong! Giờ ta cùng khám phá xem điều gì thật sự xảy ra.', en: "Noted! Now let's find out what really happens." },
    backToHook:     { vi: 'Quay lại câu hỏi đầu bài', en: 'Back to the opening question' },
    predictedRight: { vi: 'Dự đoán của con trùng với kết quả. Giờ con còn biết cả lí do nữa!', en: 'Your prediction matched. And now you know why!' },
    predictedOther: { vi: 'Dự đoán ban đầu của con khác kết quả. Vậy càng tốt, vì não nhớ lâu nhất những điều làm mình bất ngờ.', en: 'Your first guess was different. Good: brains remember surprises best.' },
    tasks:          { vi: 'Nhiệm vụ khám phá', en: 'Explore tasks' },
    taskAuto:       { vi: 'tự đánh dấu khi con làm được', en: 'ticks itself when you do it' },
    why_next:       { vi: 'Vì sao tiếp?', en: 'And then why?' },
    keyPoints:      { vi: 'Ý chính', en: 'Key ideas' },
    newWords:       { vi: 'Từ mới (bấm để xem)', en: 'New words (tap to open)' },
    terms:          { vi: 'Từ vựng khoa học', en: 'Science words' },
    termVi:         { vi: 'Tiếng Việt', en: 'Vietnamese' },
    termEn:         { vi: 'Tiếng Anh', en: 'English' },
    links:          { vi: 'Bài này nối với', en: 'This lesson connects to' },
    linkBefore:     { vi: 'Học trước', en: 'Before' },
    linkAfter:      { vi: 'Học tiếp', en: 'Next' },
    linkRelated:    { vi: 'Liên quan', en: 'Related' },
    thisLesson:     { vi: 'Bài này', en: 'This lesson' },
    check:          { vi: 'Kiểm tra', en: 'Check' },
    tryAgain:       { vi: 'Thử lại', en: 'Try again' },
    correct:        { vi: 'Đúng rồi!', en: 'Correct!' },
    notYet:         { vi: 'Chưa đúng.', en: 'Not yet.' },
    hint:           { vi: 'Gợi ý', en: 'Hint' },
    showHint:       { vi: 'Xem gợi ý', en: 'Show a hint' },
    explainWhy:     { vi: 'Vì sao:', en: 'Why:' },
    pickAll:        { vi: 'Chọn tất cả ý đúng', en: 'Select all that apply' },
    orderHelp:      { vi: 'Bấm mũi tên để sắp xếp theo đúng thứ tự', en: 'Use the arrows to put these in order' },
    classifyHelp:   { vi: 'Bấm một thẻ, rồi bấm vào nhóm của nó', en: 'Tap a card, then tap its group' },
    keptRight:      { vi: 'Các mục đúng đã được giữ lại. Con chỉ cần sửa các mục còn lại.', en: 'The items you got right are kept. Fix only the rest.' },
    keptItem:       { vi: 'Đã đúng, được giữ lại', en: 'Right, kept in place' },
    yourAnswer:     { vi: 'Đáp số của con', en: 'Your answer' },
    missed:         { vi: 'Con bỏ sót:', en: 'You missed:' },
    kind_explain:   { vi: 'Giải thích', en: 'Explain' },
    'kind_find-error': { vi: 'Tìm lỗi sai', en: 'Find the mistake' },
    'kind_what-if': { vi: 'Nếu đổi thì sao?', en: 'What if?' },
    'kind_real-world': { vi: 'Thực tế', en: 'Real world' },
    kind_connect:   { vi: 'Nối kiến thức', en: 'Connect ideas' },
    kind_predict:   { vi: 'Dự đoán', en: 'Predict' },
    kind_compute:   { vi: 'Tính nhẩm có lí do', en: 'Reasoned estimate' },
    stuckVideo:     { vi: 'Câu này khó nhỉ! Con xem thử một video giải thích theo cách khác nhé.', en: 'This one is tricky! Try a video that explains it another way.' },
    videos:         { vi: 'Video tham khảo', en: 'Reference videos' },
    videoNeedsNet:  { vi: 'Video mở trên YouTube ở thẻ mới, cần có mạng.', en: 'Videos open on YouTube in a new tab and need internet.' },
    videoSearch:    { vi: 'Tìm trên YouTube', en: 'YouTube search' },
    videoVerified:  { vi: 'Đã kiểm tra', en: 'Checked' },
    watch:          { vi: 'Xem', en: 'Watch' },
    phetTitle:      { vi: 'Mô phỏng PhET (cần mạng)', en: 'PhET simulation (needs internet)' },
    phetOpen:       { vi: 'Mở mô phỏng', en: 'Open the simulation' },
    phetNewTab:     { vi: 'Mở ở thẻ mới', en: 'Open in a new tab' },
    phetOffline:    { vi: 'Máy đang không có mạng nên chưa mở được mô phỏng PhET. Không sao, phần khám phá ở trên vẫn chạy được khi không có mạng.', en: 'This computer is offline, so the PhET simulation cannot load. No problem: the explore activity above works offline.' },
    phetSlow:       { vi: 'Mô phỏng tải hơi lâu. Nếu không thấy gì, con kiểm tra mạng hoặc bấm "Mở ở thẻ mới".', en: 'The simulation is slow to load. If nothing shows, check the internet or tap "Open in a new tab".' },
    numSign:        { vi: 'Đổi dấu (số âm)', en: 'Change sign (negative number)' },
    phetCredit:     { vi: 'Mô phỏng của PhET Interactive Simulations, University of Colorado Boulder, giấy phép CC BY-NC 4.0 (https://phet.colorado.edu).', en: 'Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY-NC 4.0 (https://phet.colorado.edu).' },
    mission:        { vi: 'Thử ở nhà', en: 'Try it at home' },
    missionDone:    { vi: 'Con đã thử rồi', en: 'I tried it' },
    cardsIntro:     { vi: 'Đây là các thẻ ghi nhớ của bài. Con tự trả lời trong đầu, lật thẻ, rồi chấm thật lòng. Thẻ sẽ quay lại đúng lúc con sắp quên.', en: 'These are the memory cards for this lesson. Answer in your head, flip, then grade yourself honestly. Each card comes back just before you would forget it.' },
    flip:           { vi: 'Lật thẻ', en: 'Flip the card' },
    rateHow:        { vi: 'Con nhớ thế nào?', en: 'How well did you remember?' },
    rate_again:     { vi: 'Quên', en: 'Forgot' },
    rate_hard:      { vi: 'Khó nhớ', en: 'Hard' },
    rate_good:      { vi: 'Nhớ', en: 'Good' },
    rate_easy:      { vi: 'Dễ ợt', en: 'Easy' },
    inDays:         { vi: '{n} ngày', en: '{n} d' },
    cardOf:         { vi: 'Thẻ {i}/{n}', en: 'Card {i}/{n}' },
    fromLesson:     { vi: 'Từ bài:', en: 'From:' },
    reviewDone:     { vi: 'Xong phần ôn hôm nay!', en: "Today's review is done!" },
    reviewStats:    { vi: 'Con đã ôn {n} thẻ, nhớ ngay {g} thẻ.', en: 'You reviewed {n} cards and remembered {g} right away.' },
    reviewAgainSoon: { vi: 'Thẻ này sẽ quay lại ở cuối lượt.', en: 'This card will come back at the end.' },
    forgotTwice:    { vi: 'Thẻ này con quên 2 lần rồi. Con xem lại bài hoặc xem một video nhé.', en: 'You forgot this card twice. Revisit the lesson or watch a video.' },
    reopenLesson:   { vi: 'Xem lại bài', en: 'Revisit the lesson' },
    lessonDone:     { vi: 'Con đã học xong bài!', en: 'Lesson complete!' },
    scoreLine:      { vi: 'Trả lời đúng ngay lần đầu: {c}/{n} câu', en: 'Right on the first try: {c}/{n} questions' },
    passedLine:     { vi: 'Con đã vững bài này.', en: 'You are solid on this lesson.' },
    notPassedLine:  { vi: 'Để mở bài tiếp theo, con cần trả lời đúng ngay lần đầu ít nhất {p}% số câu. Con luyện lại phần câu hỏi nhé, lần này sẽ tốt hơn.', en: 'You need at least {p}% right on the first try to unlock what comes next. Redo the questions; you will do better this time.' },
    redoPractice:   { vi: 'Luyện lại câu hỏi', en: 'Redo the questions' },
    unlockedNow:    { vi: 'Bài mới vừa mở:', en: 'Newly unlocked:' },
    cardsAdded:     { vi: '{n} thẻ đã vào lịch ôn. Hẹn gặp lại con sau vài ngày!', en: '{n} cards are now on your review schedule. See you in a few days!' },
    parentGate:     { vi: 'Khu vực dành cho bố mẹ', en: 'Parents only' },
    enter:          { vi: 'Vào', en: 'Enter' },
    progress:       { vi: 'Tiến độ', en: 'Progress' },
    lesson:         { vi: 'Bài', en: 'Lesson' },
    status:         { vi: 'Trạng thái', en: 'Status' },
    score:          { vi: 'Điểm', en: 'Score' },
    cards:          { vi: 'Thẻ', en: 'Cards' },
    unlock:         { vi: 'Mở khoá', en: 'Unlock' },
    relock:         { vi: 'Khoá lại', en: 'Lock again' },
    resetLesson:    { vi: 'Xoá tiến độ bài', en: 'Reset lesson' },
    unlockAll:      { vi: 'Mở khoá tất cả bài cho bé này', en: 'Unlock every lesson for this learner' },
    learnerCancel:  { vi: 'Quay lại', en: 'Back' },
    learnerName:    { vi: 'Tên bé', en: 'Learner name' },
    save:           { vi: 'Lưu', en: 'Save' },
    backup:         { vi: 'Sao lưu', en: 'Backup' },
    exportJson:     { vi: 'Xuất file JSON', en: 'Export JSON file' },
    importJson:     { vi: 'Nhập file JSON', en: 'Import JSON file' },
    importConfirm:  { vi: 'Nhập file sẽ THAY TOÀN BỘ tiến độ trên máy này.\nĐang có: {a} bài đã học, {b} thẻ.\nTrong file: {c} bài đã học, {d} thẻ.\nTiếp tục?', en: 'Importing REPLACES all progress on this computer.\nNow: {a} lessons started, {b} cards.\nIn the file: {c} lessons started, {d} cards.\nContinue?' },
    figScroll:      { vi: 'Vuốt ngang để xem hết hình', en: 'Swipe sideways to see the whole picture' },
    importOk:       { vi: 'Đã nhập dữ liệu.', en: 'Data imported.' },
    importBad:      { vi: 'File không hợp lệ: {e}', en: 'Invalid file: {e}' },
    resetProfile:   { vi: 'Xoá toàn bộ tiến độ của bé này', en: "Erase this learner's progress" },
    confirmReset:   { vi: 'Xoá thật chứ? Không khôi phục được (trừ khi đã sao lưu).', en: 'Really erase? This cannot be undone (unless you have a backup).' },
    storageWarn:    { vi: 'Trình duyệt không cho lưu dữ liệu, tiến độ sẽ mất khi đóng trang. Hãy dùng Xuất file JSON để sao lưu.', en: 'This browser blocks storage, so progress is lost when the page closes. Use Export JSON to back up.' },
    activity:       { vi: '14 ngày gần đây', en: 'Last 14 days' },
    reviewsCount:   { vi: 'lượt ôn', en: 'reviews' },
    dueNow:         { vi: 'Thẻ đến hạn hôm nay', en: 'Cards due today' },
    totalCards:     { vi: 'Tổng số thẻ', en: 'Total cards' },
    lessonsPassed:  { vi: 'Bài đã vững', en: 'Lessons solid' },
    contentIssues:  { vi: 'Lỗi nội dung (cho người soạn bài)', en: 'Content issues (for authors)' },
    howItWorks:     { vi: 'Cách app hoạt động', en: 'How the app works' },
    howBody:        { vi: 'Mỗi bài đi qua 7 bước: đoán thử, khám phá, vì sao, sơ đồ, luyện tập, thực tế, ghi nhớ. Bé "vững" một bài khi làm hết 7 bước và trả lời đúng ngay lần đầu ít nhất 70% câu hỏi; khi đó bài kế tiếp mới mở. Thẻ ghi nhớ quay lại theo thuật toán FSRS: giãn dần nếu bé nhớ, gần lại nếu bé quên. Dữ liệu chỉ nằm trên máy này.', en: 'Each lesson has 7 steps: predict, explore, why, big picture, practice, real life, remember. A lesson is "solid" when all 7 steps are done with at least 70% of questions right on the first try; only then does the next lesson unlock. Memory cards return on the FSRS schedule: further apart when remembered, sooner when forgotten. Data stays on this computer.' },
    notFound:       { vi: 'Không tìm thấy trang này.', en: 'Page not found.' },
    modelNote:      { vi: 'Mô hình đơn giản hoá', en: 'Simplified model' },
    tipNote:        { vi: 'Mẹo', en: 'Tip' },
    warnNote:       { vi: 'Cẩn thận', en: 'Careful' },
    mythNote:       { vi: 'Hay nhầm', en: 'Common mix-up' },
    realNote:       { vi: 'Ngoài đời', en: 'In real life' },
    firstOnly:      { vi: 'Chỉ lần trả lời đầu tiên được tính điểm. Làm lại là để con hiểu, không phải để đoán cho trúng.', en: 'Only your first answer counts for the score. Retrying is for understanding, not for guessing until it fits.' },
    readFirst:      { vi: 'Con đọc kĩ phần phân tích nhé...', en: 'Read the analysis carefully...' },
    readAck:        { vi: 'Con đã đọc và hiểu, thử lại', en: 'I read and understood it, try again' },
    yourChoice:     { vi: 'Con đã chọn:', en: 'You chose:' },
    gateTitle:      { vi: 'Trước khi thử lại', en: 'Before you try again' },
    gatePassed:     { vi: 'Con đã hiểu chỗ sai. Giờ con thử lại nhé, các lựa chọn đã được xáo trộn.', en: 'You understood the mistake. Now try again: the choices have been shuffled.' },
    gateFailed:     { vi: 'Chưa khớp với phần phân tích. Không sao, con đọc lại một lần nữa thật chậm nhé.', en: 'That does not match the analysis. No problem: read it once more, slowly.' },
    gateReread:     { vi: 'Đọc lại phân tích', en: 'Read the analysis again' },
    fastNote:       { vi: 'Con bấm nhanh quá, chưa kịp đọc hết câu hỏi. Lần bấm này chưa được chấm. Con đọc kĩ rồi chọn lại nhé.', en: 'That was too quick to have read the question. This click was not marked. Read carefully, then choose.' },
    fastAgain:      { vi: 'Con lại bấm nhanh rồi. Từ giờ, trước mỗi câu, con cho biết mình chắc đến đâu rồi mới chọn nhé.', en: 'Too quick again. From now on, say how sure you are before you choose.' },
    confAsk:        { vi: 'Con chắc câu này đến đâu?', en: 'How sure are you about this one?' },
    conf_sure:      { vi: 'Con chắc chắn', en: 'I am sure' },
    conf_maybe:     { vi: 'Con hơi chắc', en: 'Fairly sure' },
    conf_guess:     { vi: 'Con đang đoán', en: 'I am guessing' },
    mistakes:       { vi: 'Lỗi hay sai', en: 'My mistakes' },
    mistakesIntro:  { vi: 'Đây là những câu con từng làm sai, câu cần luyện nhất xếp trước. Sai không có gì xấu, mỗi lỗi con sửa được là một lần giỏi lên.', en: 'These are questions you got wrong, most urgent first. Mistakes are not bad: every one you fix makes you better.' },
    mistakesNone:   { vi: 'Chưa có lỗi nào được ghi lại. Con cứ học tiếp nhé!', en: 'No mistakes recorded yet. Keep learning!' },
    timesWrong:     { vi: 'Số lần sai: {n}', en: 'Times wrong: {n}' },
    stillOpen:      { vi: 'chưa sửa', en: 'not fixed yet' },
    stUnderstood:   { vi: 'đang sửa: mai hỏi lại', en: 'fixing: asked again tomorrow' },
    stDue:          { vi: 'hôm nay kiểm lại', en: 'check again today' },
    triedTimes:     { vi: 'đã thử {n} lần', en: 'tried {n} times' },
    drillTomorrow:  { vi: 'Mai luyện tiếp nhé', en: 'More practice tomorrow' },
    drillNothingToday: { vi: 'Hôm nay bài này không còn câu nào cần luyện. Mai app hỏi lại những câu con vừa sửa.', en: 'Nothing to practise in this lesson today. Tomorrow the app asks again the questions you just fixed.' },
    drillUnderstood: { vi: 'Con đã hiểu ra {n} câu. Mai app hỏi lại, đúng ngay là xoá hẳn.', en: 'You worked out {n} questions. The app asks again tomorrow; right first time clears them.' },
    allFixed:       { vi: 'đã sửa', en: 'fixed' },
    youPicked:      { vi: 'Con từng chọn:', en: 'You picked:' },
    drill:          { vi: 'Luyện lại', en: 'Practise again' },
    drillTitle:     { vi: 'Luyện lại lỗi của bài', en: 'Practising the mistakes of' },
    drillDone:      { vi: 'Xong phiên luyện! Con đã sửa được {n} lỗi ngay lần đầu.', en: 'Practice done! You fixed {n} mistakes on the first try.' },
    drillLeft:      { vi: 'Còn {n} câu chưa làm xong. Con làm tiếp lúc nào cũng được.', en: '{n} questions are not finished yet. Come back to them any time.' },
    seeWhy:         { vi: 'Xem lại phần giải thích', en: 'Review the explanation' },
    seeExam:        { vi: 'Mở lại đề thi thử', en: 'Open the practice test' },
    skills:         { vi: 'Sáu kĩ năng của con', en: 'Your six skills' },
    skillsNoData:   { vi: 'chưa đủ dữ liệu', en: 'not enough data yet' },
    skillTip:       { vi: 'Kĩ năng nên luyện thêm: **{s}**. {tip}', en: 'Skill to work on: **{s}**. {tip}' },
    skillsEmpty:    { vi: 'Con học thêm vài bài nữa để biểu đồ hiện lên nhé.', en: 'Finish a few more lessons to fill in the chart.' },
    effort:         { vi: 'Cách làm bài', en: 'How they work' },
    fastRate:       { vi: 'Tỉ lệ bấm bừa (bấm trước khi kịp đọc)', en: 'Blind-click rate (clicked before reading)' },
    gateRate:       { vi: 'Tỉ lệ hiểu phân tích ngay lần đầu', en: 'Understood the analysis first time' },
    fixedRate:      { vi: 'Tỉ lệ lỗi đã sửa được', en: 'Mistakes repaired' },
    mistakesBoth:   { vi: 'Tổng kết lỗi của hai anh em', en: 'Mistake summary for both learners' },
    exportMistakes: { vi: 'Xuất tổng kết lỗi', en: 'Export mistake summary' },
    commonWeak:     { vi: 'Điểm yếu chung (kĩ năng cả hai cùng thấp)', en: 'Shared weak spots (skills both are low on)' },
    noCommonWeak:   { vi: 'Chưa thấy điểm yếu chung (hoặc chưa đủ dữ liệu).', en: 'No shared weak spot yet (or not enough data).' },
    arena:          { vi: 'Thành tích', en: 'Achievements' },
    weekBoard:      { vi: 'Thi đua tuần này', en: "This week's contest" },
    weekFair:       { vi: 'Điểm tính theo **nỗ lực** (ngày học, bài vững, ôn tập, sửa lỗi, hiểu phân tích), không theo số câu, nên lớp 3 và lớp 7 thi công bằng. Bấm bừa bị trừ điểm.', en: 'Points come from EFFORT (days studied, lessons made solid, reviews, mistakes fixed, analyses understood), not question counts, so grade 3 and grade 7 compete fairly. Blind clicks lose points.' },
    fromCode:       { vi: 'từ mã', en: 'from code' },
    pDays: { vi: 'Ngày học: {n}', en: 'Study days: {n}' },
    pSolid: { vi: 'Bài vững mới: {n}', en: 'New solid lessons: {n}' },
    pReviews: { vi: 'Lượt ôn thẻ: {n}', en: 'Card reviews: {n}' },
    pFixed: { vi: 'Lỗi đã sửa: {n}', en: 'Mistakes fixed: {n}' },
    pUnderstood: { vi: 'Lần hiểu phân tích: {n}', en: 'Analyses understood: {n}' },
    pBlind: { vi: 'Lần bấm bừa: {n}', en: 'Blind clicks: {n}' },
    weekChallenges: { vi: 'Thử thách tuần', en: 'Weekly challenges' },
    codeTitle:      { vi: 'Mã thành tích (khi hai anh em học trên hai máy)', en: 'Achievement code (when you learn on two computers)' },
    codeHelp:       { vi: 'Chép mã của con sang máy của anh/em rồi nhập ở đó. Mã chỉ chứa điểm thi đua tuần này, và nhập mã không làm đổi tiến độ học của ai.', en: "Copy your code to your sibling's computer and enter it there. The code holds only this week's contest points; entering it never changes anyone's progress." },
    myCode:         { vi: 'Mã của con', en: 'Your code' },
    rivalCode:      { vi: 'Nhập mã của anh/em', en: "Enter your sibling's code" },
    copy:           { vi: 'Chép', en: 'Copy' },
    copied:         { vi: 'Đã chép mã.', en: 'Code copied.' },
    codeErr_format: { vi: 'Mã không đúng dạng. Con chép lại cả dòng bắt đầu bằng KL- nhé.', en: 'That is not a valid code. Copy the whole line starting with KL-.' },
    codeErr_checksum: { vi: 'Mã bị gõ sai một chỗ nào đó. Con kiểm tra lại nhé.', en: 'The code has a typo somewhere. Please check it.' },
    codeErr_own:    { vi: 'Đây là mã của chính con. Hãy nhập mã của anh/em.', en: "This is your own code. Enter your sibling's code." },
    codeErr_week:   { vi: 'Mã này của tuần khác. Nhờ anh/em lấy mã mới của tuần này.', en: 'This code is from another week. Ask for a fresh one from this week.' },
    badges:         { vi: 'Tủ huy hiệu', en: 'Badge cabinet' },
    badgesIntro:    { vi: 'Huy hiệu thưởng cho con khi con kiên trì và hiểu bài, không thưởng cho việc bấm nhanh.', en: 'Badges reward persistence and understanding, not fast clicking.' },
    aiTitle:        { vi: 'Trợ lí AI (tuỳ chọn)', en: 'AI assistant (optional)' },
    aiIntro:        { vi: 'App chạy đầy đủ không cần AI. Nếu bố mẹ dán API key của Claude, AI sẽ viết nhận định về lỗi của con. AI chỉ viết lời, không quyết định điểm số hay biểu đồ. Chỉ gửi dữ liệu học tập ẩn danh (lớp, nội dung câu hỏi, lựa chọn sai), không gửi tên.', en: "The app works fully without AI. If you paste a Claude API key, the AI writes observations about your child's mistakes. It only writes words; it never decides scores or charts. Only anonymous learning data is sent (grade, question text, wrong choices), never a name." },
    aiWarn:         { vi: 'Key được lưu trên **chính máy này** (máy của bé), không nằm trong file sao lưu hay mã thành tích. Hãy tạo một key riêng và đặt hạn mức chi tiêu thấp cho nó trong Console.', en: "The key is stored on THIS computer (your child's), never in backups or achievement codes. Create a separate key and give it a low spending limit in the Console." },
    aiExplainOpt:   { vi: 'Cho AI nhận xét khi bé tự giải thích bằng lời vì sao mình sai (tốn lượt gọi)', en: 'Let the AI comment when the child explains in their own words why they were wrong (uses calls)' },
    aiTest:         { vi: 'Kiểm tra kết nối', en: 'Test connection' },
    aiTesting:      { vi: 'Đang thử gọi...', en: 'Trying...' },
    aiOk:           { vi: 'Kết nối tốt. AI đã trả lời.', en: 'Connection works. The AI replied.' },
    aiDelete:       { vi: 'Xoá key', en: 'Delete key' },
    aiAnalysis:     { vi: 'Nhận định và việc nên làm tuần này', en: 'Observations and what to do this week' },
    aiRun:          { vi: 'Phân tích bằng AI', en: 'Analyse with AI' },
    aiMade:         { vi: 'AI viết', en: 'AI-written' },
    aiLocal:        { vi: 'Phân tích theo quy tắc (không dùng AI)', en: 'Rule-based analysis (no AI)' },
    aiCauses:       { vi: 'Nhận định:', en: 'Observations:' },
    aiActions:      { vi: 'Ba việc nên làm tuần này:', en: 'Three things to do this week:' },
    aiReview:       { vi: 'Bài nên ôn:', en: 'Lessons to revisit:' },
    aiChild:        { vi: 'Lời nhắn cho bé:', en: 'Message for the child:' },
    explainOwn:     { vi: 'Con thử viết 1–2 câu nói vì sao lựa chọn của con chưa đúng nhé (không bắt buộc).', en: 'Try writing 1–2 sentences: why was your choice not right? (optional)' },
    aiEngine:       { vi: 'AI dùng:', en: 'AI engine:' },
    aiEngine_auto:  { vi: 'AI trong máy (Qwen), lỗi thì dùng Claude', en: 'Local AI (Qwen), Claude if it fails' },
    aiEngine_local: { vi: 'Chỉ AI trong máy (Qwen)', en: 'Local AI only (Qwen)' },
    aiEngine_claude:{ vi: 'Chỉ Claude', en: 'Claude only' },
    aiEngineSaved:  { vi: 'Đã lưu lựa chọn AI.', en: 'AI choice saved.' },
    aiEngineNote:   { vi: 'AI trong máy chạy ngay trên máy chủ ở nhà: lời con viết không gửi ra ngoài, không tốn tiền. Lần gọi đầu có thể chậm khoảng 20 giây.', en: 'The local AI runs on the home server: what the child writes never leaves it and costs nothing. The first call can take about 20 seconds.' },
    openHelp:       { vi: 'Con viết 1–3 câu bằng lời của con. Ngại gõ thì nói cho bố mẹ nghe, rồi bấm "Con đã nói".', en: 'Write 1–3 sentences in your own words. Or say it out loud to a parent, then tap "I said it".' },
    openMine:       { vi: 'Câu trả lời của con', en: 'Your answer' },
    openShow:       { vi: 'Xem các ý chính', en: 'See the key points' },
    openSaid:       { vi: 'Con đã nói', en: 'I said it' },
    openShort:      { vi: 'Con viết thêm một chút nữa nhé, ít nhất một câu.', en: 'Write a little more, at least one sentence.' },
    openTick:       { vi: 'Câu trả lời của con có những ý nào? Tích vào ý con đã viết.', en: 'Which points are in your answer? Tick the ones you wrote.' },
    openTickSaid:   { vi: 'Bố mẹ tích vào những ý con đã nói.', en: 'Parent: tick the points your child said.' },
    openAsk:        { vi: 'Nhờ AI đọc câu trả lời', en: 'Ask the AI to read my answer' },
    openAiFail:     { vi: 'Chưa nhờ AI được. Con tự so với các ý chính nhé.', en: 'The AI is not available. Compare with the key points yourself.' },
    openDone:       { vi: 'Xong, xem câu mẫu', en: 'Done, show the model answer' },
    openThanks:     { vi: 'Con đã tự trả lời bằng lời của mình', en: 'You answered in your own words' },
    openWasSaid:    { vi: 'Con đã nói câu trả lời cho bố mẹ nghe.', en: 'You said your answer out loud.' },
    openScore:      { vi: 'Con có {got}/{n} ý chính:', en: 'You had {got}/{n} key points:' },
    openModel:      { vi: 'Câu trả lời mẫu', en: 'Model answer' },
    openParent:     { vi: 'Con tự trả lời bằng lời', en: 'Answers in their own words' },
    openNone:       { vi: 'Chưa có câu tự trả lời nào.', en: 'No free answers yet.' },
    explainSend:    { vi: 'Nhờ AI nhận xét', en: 'Ask the AI for feedback' },
    resumeLocked:   { vi: 'Lần trước con trả lời chưa đúng và chưa đọc xong phần phân tích. Con đọc lại câu hỏi thật kĩ rồi mới thử tiếp nhé.', en: 'Last time your answer was not right and you had not finished reading. Read the question again carefully before you retry.' },
    numBad:         { vi: 'Con hãy nhập một con số, ví dụ 12 hoặc 3,5.', en: 'Please type a number, for example 12 or 3.5.' },
    numAsk:         { vi: 'Con muốn ghi số nào?', en: 'Which number did you mean?' },
    pinSetupIntro:  { vi: 'Lần đầu vào, bố mẹ đặt một mã PIN (4 đến 8 chữ số) và một câu hỏi bí mật để lấy lại PIN khi quên.', en: 'First visit: choose a PIN (4 to 8 digits) and a secret question for recovering it.' },
    pinNew:         { vi: 'Mã PIN mới (4–8 chữ số)', en: 'New PIN (4–8 digits)' },
    pinAgain:       { vi: 'Nhập lại mã PIN', en: 'Repeat the PIN' },
    pinQuestion:    { vi: 'Câu hỏi bí mật (chỉ bố mẹ biết câu trả lời)', en: 'Secret question (only parents know the answer)' },
    pinAnswer:      { vi: 'Câu trả lời', en: 'Answer' },
    pinEnter:       { vi: 'Mã PIN của bố mẹ', en: "Parents' PIN" },
    pinForgot:      { vi: 'Quên mã PIN', en: 'Forgot the PIN' },
    pinQuestionIs:  { vi: 'Câu hỏi bí mật:', en: 'Secret question:' },
    pinReset:       { vi: 'Đặt mã PIN mới', en: 'Set the new PIN' },
    pinNote:        { vi: 'Mã PIN là rào chắn cho trẻ, không phải bảo mật thật.', en: 'The PIN is a barrier for children, not real security.' },
    pinErr_match:   { vi: 'Hai lần nhập PIN không giống nhau.', en: 'The two PINs do not match.' },
    pinErr_pin:     { vi: 'Mã PIN phải gồm 4 đến 8 chữ số.', en: 'The PIN must be 4 to 8 digits.' },
    pinErr_question: { vi: 'Câu hỏi bí mật cần ít nhất 5 kí tự.', en: 'The secret question needs at least 5 characters.' },
    pinErr_answer:  { vi: 'Câu trả lời cần ít nhất 3 kí tự.', en: 'The answer needs at least 3 characters.' },
    pinErr_wrong:   { vi: 'Mã PIN chưa đúng.', en: 'That PIN is not right.' },
    pinErr_answerWrong: { vi: 'Câu trả lời chưa đúng.', en: 'That answer is not right.' },
    pinErr_locked:  { vi: 'Sai quá nhiều lần. Hãy chờ một phút rồi thử lại.', en: 'Too many wrong tries. Wait a minute and try again.' },
    recoveredWarn:  { vi: 'Dữ liệu tiến độ trên máy này đã bị hỏng và app phải bắt đầu lại từ đầu. Bản hỏng đã được cất riêng. Nếu có file sao lưu, hãy Nhập file JSON.', en: 'The saved progress on this computer was damaged and the app had to start fresh. The damaged copy was set aside. If you have a backup, import it.' },
    widgetMissing:  { vi: 'Phần tương tác này chưa sẵn sàng.', en: 'This interactive part is not ready yet.' },
    // read-aloud, grades 1–2 (js/speak.js, docs/LOP1-LOP2.md)
    speakListen:    { vi: 'Nghe', en: 'Listen' },
    speakAgain:     { vi: 'Nghe lại', en: 'Listen again' },
    soundOff:       { vi: 'Tắt tiếng', en: 'Sound off' },
    soundOn:        { vi: 'Bật tiếng', en: 'Sound on' },
    speakMuted:     { vi: 'Đang tắt tiếng. Con vẫn làm bài được.', en: 'Sound is off. You can still do the lesson.' },
    speakNoVoice:   { vi: 'Máy này chưa có giọng đọc tiếng Việt. Nhờ bố mẹ đọc giúp con nhé.', en: 'This device has no voice for this language. Ask a grown-up to read with you.' },
    speakNoEngine:  { vi: 'Máy này chưa đọc thành tiếng được. Nhờ bố mẹ đọc giúp con nhé.', en: 'This device cannot read aloud. Ask a grown-up to read with you.' },
    speakError:     { vi: 'Tiếng đang bị lỗi. Con vẫn làm bài được, nhờ bố mẹ đọc giúp nhé.', en: 'The sound is not working. You can still go on; ask a grown-up to read.' },
    earlyRetry:     { vi: 'Thử lại', en: 'Try again' },
    earlyNextQ:     { vi: 'Câu tiếp', en: 'Next question' },
    earlyListenFirst: { vi: 'Con nghe hết câu hỏi rồi hãy chọn nhé.', en: 'Listen to the whole question first, then choose.' },
    earlyRight:     { vi: 'Đúng rồi!', en: 'That is right!' },
    earlyNotYet:    { vi: 'Chưa đúng.', en: 'Not yet.' },
    rate2_again:    { vi: 'Chưa nhớ', en: 'Not yet' },
    rate2_good:     { vi: 'Nhớ rồi', en: 'I remember' },
    voiceTitle:     { vi: 'Giọng đọc cho lớp 1–2', en: 'Read-aloud voice for grades 1–2' },
    voiceOk:        { vi: 'Máy này có giọng tiếng Việt: {name}.', en: 'This device has a Vietnamese voice: {name}.' },
    voiceNone:      { vi: 'Máy này chưa có giọng tiếng Việt. Bài lớp 1–2 vẫn học được nếu bố mẹ đọc cùng.', en: 'This device has no Vietnamese voice. Grade 1–2 lessons still work if a parent reads along.' },
    voiceNoEngine:  { vi: 'Trình duyệt này không có chức năng đọc thành tiếng.', en: 'This browser cannot read aloud.' },
    voiceTest:      { vi: 'Thử giọng', en: 'Test the voice' },
    voiceTestDone:  { vi: '{plain} (mã: {r})', en: '{plain} (code: {r})' },
    voiceR_end:     { vi: 'Đã đọc xong câu thử.', en: 'The test sentence was read to the end.' },
    voiceR_muted:   { vi: 'Bé đang chọn tắt tiếng.', en: 'The learner has the sound turned off.' },
    voiceR_novoice: { vi: 'Máy chưa có giọng tiếng Việt.', en: 'This device has no Vietnamese voice.' },
    voiceR_noengine: { vi: 'Trình duyệt này không đọc thành tiếng được.', en: 'This browser cannot read aloud.' },
    voiceR_error:   { vi: 'Giọng đọc báo lỗi.', en: 'The voice reported an error.' },
    voiceR_timeout: { vi: 'Giọng đọc không báo đã đọc xong; app tự bỏ qua.', en: 'The voice never said it had finished; the app moved on.' },
    voiceR_stopped: { vi: 'Lần đọc bị ngắt.', en: 'The reading was cut off.' },
    voiceSample:    { vi: 'Con đếm xem có mấy quả táo. Một, hai, ba. Có ba quả táo.', en: 'Let us count the apples. One, two, three. There are three apples.' },
    voiceHelp:      { vi: 'Cách thêm giọng tiếng Việt: trên iPad và iPhone vào Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói, Tiếng Việt. Trên Android vào Cài đặt, tìm "Chuyển văn bản thành giọng nói", chọn bộ đọc của Google và tải dữ liệu tiếng Việt (chưa thử trên máy Android thật). Trên Mac có sẵn giọng Linh.', en: 'To add a Vietnamese voice: on iPad and iPhone open Settings, Accessibility, Spoken Content, Voices, Vietnamese. On Android open Settings, search "Text-to-speech", choose the Google engine and download Vietnamese (not yet tried on a real Android device). Macs already have the voice Linh.' }
  };

  var MODES = ['vi', 'both', 'en'];
  var mode = 'both';
  var listeners = [];

  function fill(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? String(vars[k]) : m; });
  }

  /** KL.t('key', {n: 3}) -> Bi object. Unknown keys return the key itself so missing strings are visible. */
  function t(key, vars) {
    var s = S[key];
    if (!s) return { vi: key, en: key };
    return { vi: fill(s.vi, vars), en: fill(s.en, vars) };
  }

  /** Bi with variables filled, for content strings. */
  function fmt(bi, vars) { return { vi: fill(bi.vi, vars), en: fill(bi.en, vars) }; }

  /** Plain string in the primary visible language (vi unless mode is 'en'). For aria-labels, titles, canvas text. */
  function plain(bi, lang) {
    if (bi == null) return '';
    if (typeof bi === 'string') return bi;
    return (lang || (mode === 'en' ? 'en' : 'vi')) === 'en' ? bi.en : bi.vi;
  }

  /** Tiny safe inline markup: **bold**, *emphasis*, and \n for a line break. Never uses innerHTML. */
  function rich(str) {
    var frag = doc.createDocumentFragment();
    String(str).split('\n').forEach(function (line, i) {
      if (i > 0) frag.appendChild(doc.createElement('br'));
      var re = /\*\*(.+?)\*\*|\*(.+?)\*/g, last = 0, m;
      while ((m = re.exec(line))) {
        if (m.index > last) frag.appendChild(doc.createTextNode(line.slice(last, m.index)));
        var el = doc.createElement(m[1] != null ? 'strong' : 'em');
        el.textContent = m[1] != null ? m[1] : m[2];
        frag.appendChild(el);
        last = re.lastIndex;
      }
      if (last < line.length) frag.appendChild(doc.createTextNode(line.slice(last)));
    });
    return frag;
  }

  /** Strip the inline markup (for plain contexts). */
  function strip(str) { return String(str).replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1'); }

  /** Build <tag class="bi"><span class="vi" lang="vi">..</span><span class="en" lang="en">..</span></tag>. */
  function node(bi, tag, cls) {
    var el = doc.createElement(tag || 'span');
    el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof bi === 'string') bi = { vi: bi, en: bi };
    if (!bi) bi = { vi: '', en: '' };
    if (bi.en === bi.vi) {            // identical in both languages (symbols, units): always visible
      el.className += ' bi-same';
      var same = doc.createElement('span'); same.appendChild(rich(bi.vi)); el.appendChild(same);
      return el;
    }
    var vi = doc.createElement('span'); vi.className = 'vi'; vi.lang = 'vi'; vi.appendChild(rich(bi.vi));
    el.appendChild(vi);
    var en = doc.createElement('span'); en.className = 'en'; en.lang = 'en'; en.appendChild(rich(bi.en));
    el.appendChild(en);
    return el;
  }

  function setMode(m) {
    if (MODES.indexOf(m) < 0) m = 'both';
    mode = m;
    if (doc && doc.documentElement) {
      doc.documentElement.setAttribute('data-lang', m);
      doc.documentElement.lang = m === 'en' ? 'en' : 'vi';
    }
    listeners.slice().forEach(function (fn) { try { fn(m); } catch (e) { /* widget listener errors must not break the app */ } });
  }

  KL.i18n = {
    strings: S, MODES: MODES,
    t: t, fmt: fmt, plain: plain, rich: rich, strip: strip, node: node,
    setMode: setMode,
    getMode: function () { return mode; },
    /** Widgets that draw text on <canvas> subscribe here; returns an unsubscribe function. */
    onChange: function (fn) {
      listeners.push(fn);
      return function () { var i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); };
    }
  };
  KL.t = t;
})(typeof window !== 'undefined' ? window : globalThis);

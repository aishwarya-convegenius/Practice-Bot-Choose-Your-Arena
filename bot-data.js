/* AAI-E-MC2-S01-BOT01 · Practice Bot - Choose Your Arena
   Content bank. Every text is a pair {en, gu}. Gujarati keeps common English technical terms.
   All names, notices, jobs, dates and figures are made up. Mapped criteria: PC 1.1 to 1.4, PC 2.1 to 2.5.
   Node ID pattern: SCENE_INTENT_OUTCOME (for example R1W_LEVEL_ASK). */
(function () {
  'use strict';
  function P(en, gu) { return { en: en, gu: gu }; }

  var D = {};
  D.schema = 'AAI-E-MC2-S01-BOT01';
  D.pc = 'PC 1.1 to 1.4, PC 2.1 to 2.5';

  /* ---------- arenas ---------- */
  D.arenas = [
    { k: 'work',  c: 'W', icon: 'assets/icons/arena-work.svg',  n: P('Work or trade', 'કામ કે ટ્રેડ') },
    { k: 'study', c: 'S', icon: 'assets/icons/arena-study.svg', n: P('Study', 'અભ્યાસ') },
    { k: 'life',  c: 'L', icon: 'assets/icons/arena-life.svg',  n: P('Life admin', 'રોજિંદું વહીવટી કામ') }
  ];

  /* ---------- round names and intros ---------- */
  D.rounds = [
    { n: P('Judge the task', 'કામને પારખો'),
      intro: P('Pick how much AI may help with each task. Then say why, and what you will check it against.',
               'દરેક કામમાં AI કેટલી મદદ કરી શકે તે પસંદ કરો. પછી કારણ કહો, અને તમે શેની સામે ચકાસશો તે કહો.') },
    { n: P('Pick a clear arena', 'સ્પષ્ટ ક્ષેત્ર પસંદ કરો'),
      intro: P('A good arena is specific. You can practise it again every week.',
               'સારું ક્ષેત્ર ચોક્કસ હોય છે. તમે તેને દર અઠવાડિયે ફરી ફરી પ્રૅક્ટિસ કરી શકો.') },
    { n: P('Break the task into steps', 'કામને પગલાંમાં વહેંચો'),
      intro: P('Each step has an input and an output. Find what is missing and what stays with you.',
               'દરેક પગલાંમાં ઇનપુટ અને આઉટપુટ હોય છે. શું ખૂટે છે અને શું તમારી પાસે રહે છે તે શોધો.') },
    { n: P('Keep private details out', 'અંગત વિગતો બહાર રાખો'),
      intro: P('Pick the line that is safe to type into an AI tool.',
               'AI ટૂલમાં ટાઇપ કરવા માટે સલામત લીટી પસંદ કરો.') }
  ];

  /* ---------- fixed option sets ---------- */
  D.levels = [
    P('Level 1 · AI may help', 'લેવલ 1 · AI મદદ કરી શકે'),
    P('Level 2 · AI may help, I check closely', 'લેવલ 2 · AI મદદ કરે, હું ધ્યાનથી ચકાસું'),
    P('Level 3 · Do not use AI', 'લેવલ 3 · AI વાપરવું નહીં')
  ];
  D.reasons = [
    P('A mistake is small and I can see it quickly.', 'ભૂલ નાની છે અને હું તેને તરત જોઈ શકું.'),
    P('A mistake could cost time or money. Someone may rely on it.', 'ભૂલથી સમય કે પૈસા જઈ શકે. કોઈ તેના પર આધાર રાખી શકે.'),
    P('A mistake could harm someone or cannot be undone.', 'ભૂલથી કોઈને નુકસાન થઈ શકે અથવા તે સુધારી ન શકાય.')
  ];
  D.sources = [
    P('The notes or text I gave the AI.', 'મેં AI ને આપેલી નોટ્સ કે લખાણ.'),
    P('The approved manual, notice or official page.', 'માન્ય મેન્યુઅલ, નોટિસ કે સત્તાવાર પેજ.'),
    P('An authorised person, such as my instructor or the office.', 'અધિકૃત વ્યક્તિ, જેમ કે મારા ઇન્સ્ટ્રક્ટર કે ઑફિસ.')
  ];
  D.stepOpts = [
    P('Step 1', 'પગલું 1'), P('Step 2', 'પગલું 2'), P('Step 3', 'પગલું 3'), P('Step 4', 'પગલું 4')
  ];

  /* ---------- questions ---------- */
  D.q = {
    level:   P('How much may AI help with this task?', 'આ કામમાં AI કેટલી મદદ કરી શકે?'),
    reason:  P('Why? Pick the best reason.', 'કેમ? સૌથી સારું કારણ પસંદ કરો.'),
    source:  P('What will you check it against?', 'તમે તેને શેની સામે ચકાસશો?'),
    arena:   P('Which is the best arena for regular practice?', 'નિયમિત પ્રૅક્ટિસ માટે સૌથી સારું ક્ષેત્ર કયું?'),
    missing: P('Which step is missing an input?', 'કયા પગલાંમાં ઇનપુટ ખૂટે છે?'),
    uses:    P('Which step uses the output of step {n} directly?', 'કયું પગલું પગલું {n} ના આઉટપુટનો સીધો ઉપયોગ કરે છે?'),
    human:   P('Which step stays with you? AI should not do it.', 'કયું પગલું તમારી પાસે જ રહે? AI એ તે કરવું ન જોઈએ.'),
    safe:    P('Which line is safe to type into an AI tool?', 'AI ટૂલમાં ટાઇપ કરવા માટે કઈ લીટી સલામત છે?')
  };

  /* ---------- clues (shown after a first miss or on Hint; they never give the answer) ---------- */
  D.clue = {
    level:   P('Ask two things. If the AI is wrong, how bad is it? Can you undo it?', 'બે પ્રશ્ન પૂછો. AI ખોટું હોય તો કેટલું નુકસાન? તમે તેને સુધારી શકો?'),
    reason:  P('Match the reason to how bad a mistake would be.', 'કારણ ભૂલ કેટલી ગંભીર હોઈ શકે તેની સાથે મેળવો.'),
    source:  P('The more a mistake matters, the stronger the source must be.', 'ભૂલ જેટલી ગંભીર, તપાસનો સ્રોત એટલો મજબૂત.'),
    arena:   P('A good arena is specific, you can repeat it weekly, and AI decides nothing risky in it.', 'સારું ક્ષેત્ર ચોક્કસ હોય, દર અઠવાડિયે દોહરાવી શકાય, અને તેમાં AI કોઈ જોખમી નિર્ણય ન લે.'),
    missing: P('Read each step. Which one needs a fact the task does not give?', 'દરેક પગલું વાંચો. કયા પગલાંને એવી માહિતી જોઈએ જે કામમાં આપી નથી?'),
    uses:    P('Look for the step that names something made in step {n}.', 'જે પગલું પગલું {n} માં બનેલી વસ્તુનો ઉલ્લેખ કરે તે શોધો.'),
    human:   P('Look for a decision or an approval. A person must own it.', 'નિર્ણય કે મંજૂરી શોધો. તે કોઈ વ્યક્તિએ જ લેવી પડે.'),
    safe:    P('Ask: does this show a real person, a real record or a secret?', 'પૂછો: આમાં કોઈ સાચી વ્યક્તિ, સાચો રેકોર્ડ કે ગુપ્ત વાત છે?')
  };

  /* ---------- feedback when right (explains the next move) ---------- */
  D.ok = {
    level: [
      P('Right. AI may help here. You can check the result against your own text.', 'સાચું. અહીં AI મદદ કરી શકે. તમે પરિણામ તમારા પોતાના લખાણ સાથે ચકાસી શકો.'),
      P('Right. AI may draft. You must check every line before anyone uses it.', 'સાચું. AI ડ્રાફ્ટ કરી શકે. કોઈ ઉપયોગ કરે તે પહેલાં તમારે દરેક લીટી ચકાસવી પડે.'),
      P('Right. Do not use AI for this. A person with the right authority decides.', 'સાચું. આમાં AI વાપરશો નહીં. યોગ્ય અધિકાર ધરાવતી વ્યક્તિ નિર્ણય લે.')
    ],
    reason: P('Good. That reason fits the cost of a mistake.', 'સરસ. આ કારણ ભૂલની કિંમત સાથે બંધબેસે છે.'),
    source: P('Good. That is the source to check against.', 'સરસ. ચકાસવા માટે આ જ સ્રોત યોગ્ય છે.'),
    arena:  P('Right. A specific arena gives you something to repeat and improve.', 'સાચું. ચોક્કસ ક્ષેત્રમાં તમને દોહરાવવા અને સુધારવા માટે કંઈક મળે છે.'),
    missing: P('Right. Find that input first. Then the step can run.', 'સાચું. પહેલાં તે ઇનપુટ મેળવો. પછી તે પગલું ચાલી શકે.'),
    uses:   P('Right. That step cannot start until the earlier output is ready.', 'સાચું. અગાઉનું આઉટપુટ તૈયાર ન થાય ત્યાં સુધી તે પગલું શરૂ થઈ શકે નહીં.'),
    human:  P('Right. Keep this step for yourself. AI may help around it, not inside it.', 'સાચું. આ પગલું તમારી પાસે રાખો. AI તેની આસપાસ મદદ કરી શકે, તેની અંદર નહીં.'),
    safe:   P('Right. Made-up or general details are safe. Real details stay out.', 'સાચું. કાલ્પનિક કે સામાન્ય વિગતો સલામત છે. સાચી વિગતો બહાર રાખો.')
  };

  /* ---------- reveal text after two misses (level, reason and source depend on the right level) ---------- */
  D.why = {
    reason: [
      P('A mistake here is small and easy to see.', 'અહીં ભૂલ નાની અને સહેલાઈથી દેખાય તેવી છે.'),
      P('Someone will rely on it, so a mistake costs time or money.', 'કોઈ તેના પર આધાર રાખશે, એટલે ભૂલથી સમય કે પૈસા જાય.'),
      P('A mistake could harm someone or cannot be undone.', 'ભૂલથી કોઈને નુકસાન થઈ શકે અથવા તે સુધારી ન શકાય.')
    ],
    source: [
      P('You can check it against your own text.', 'તમે તેને તમારા પોતાના લખાણ સાથે ચકાસી શકો.'),
      P('Use the approved manual, notice or official page.', 'માન્ય મેન્યુઅલ, નોટિસ કે સત્તાવાર પેજનો ઉપયોગ કરો.'),
      P('Ask an authorised person. AI cannot be the source here.', 'અધિકૃત વ્યક્તિને પૂછો. અહીં AI સ્રોત બની શકે નહીં.')
    ]
  };

  /* ---------- Round 1 · judge the task. lv = right level (1, 2 or 3). Set A and set B use different tasks. ---------- */
  var C1 = {
    A: [
      { a: 'work', lv: 2,
        sc: P('You must write a handover note for the next shift. It lists which jobs are done and which are not. (Made-up workshop.)',
              'તમારે આગલી શિફ્ટ માટે હેન્ડઓવર નોટ લખવી છે. તેમાં કયા કામ પૂરા થયા અને કયા બાકી છે તે લખેલું છે. (કાલ્પનિક વર્કશોપ.)'),
        why: P('The next shift will act on this note. A wrong line can cost time or cause rework. AI can draft it. You check each line against the job card.',
               'આગલી શિફ્ટ આ નોટ પ્રમાણે કામ કરશે. ખોટી લીટી સમય બગાડી શકે કે કામ ફરી કરાવી શકે. AI ડ્રાફ્ટ કરી શકે. તમે દરેક લીટી જોબ કાર્ડ સાથે ચકાસો.') },
      { a: 'study', lv: 1,
        sc: P('You want AI to turn your own class notes into a neat revision list. The topic is simple machines. (Made-up notes.)',
              'તમે તમારી પોતાની ક્લાસ નોટ્સને AI પાસે સરસ રિવિઝન લિસ્ટ બનાવડાવવા માગો છો. વિષય: સાદાં યંત્રો. (કાલ્પનિક નોટ્સ.)'),
        why: P('The notes are yours. You can read the list against them. A mistake is small and easy to see.',
               'નોટ્સ તમારી પોતાની છે. તમે લિસ્ટને તેની સાથે મેળવી જોઈ શકો. ભૂલ નાની અને તરત દેખાય તેવી છે.') },
      { a: 'life', lv: 3,
        sc: P('A made-up notice says you may not qualify for a fee waiver. You want AI to decide if you qualify.',
              'એક કાલ્પનિક નોટિસ કહે છે કે તમે ફી માફી માટે લાયક ન પણ હો. તમે AI પાસે નક્કી કરાવવા માગો છો કે તમે લાયક છો કે નહીં.'),
        why: P('Eligibility is decided by the office, using the official rules. AI must not decide it. Ask the office.',
               'લાયકાત ઑફિસ સત્તાવાર નિયમો પ્રમાણે નક્કી કરે છે. AI એ તે નક્કી ન કરવી જોઈએ. ઑફિસને પૂછો.') }
    ],
    B: [
      { a: 'work', lv: 3,
        sc: P('A lab machine stopped after a fault. You want AI to say if it is safe to restart it.',
              'લેબનું એક મશીન ખામી પછી બંધ થઈ ગયું. તમે AI પાસે જાણવા માગો છો કે તેને ફરી ચાલુ કરવું સલામત છે કે નહીં.'),
        why: P('This is a safety decision. Only your instructor, using the approved manual, can decide it.',
               'આ સલામતીનો નિર્ણય છે. ફક્ત તમારા ઇન્સ્ટ્રક્ટર, માન્ય મેન્યુઅલ પ્રમાણે, તે લઈ શકે.') },
      { a: 'study', lv: 2,
        sc: P('You want AI to draft a message for your class group. The submission date has changed. (Made-up date.)',
              'તમે ક્લાસ ગ્રૂપ માટે AI પાસે મેસેજ ડ્રાફ્ટ કરાવવા માગો છો. સબમિશનની તારીખ બદલાઈ છે. (કાલ્પનિક તારીખ.)'),
        why: P('Many people will act on the date. AI can draft the message. You check the date in the official notice.',
               'ઘણા લોકો આ તારીખ પ્રમાણે કામ કરશે. AI મેસેજ ડ્રાફ્ટ કરી શકે. તારીખ તમે સત્તાવાર નોટિસમાં ચકાસો.') },
      { a: 'life', lv: 1,
        sc: P('You want AI to turn your own made-up list of monthly costs into a simple table. You will check every number against your list.',
              'તમે તમારી પોતાની કાલ્પનિક માસિક ખર્ચની યાદીને AI પાસે સાદા ટેબલમાં ફેરવાવવા માગો છો. દરેક આંકડો તમે તમારી યાદી સાથે ચકાસશો.'),
        why: P('AI only changes the shape of your own list. It decides nothing. You can check every number.',
               'AI ફક્ત તમારી યાદીનો આકાર બદલે છે. તે કંઈ નક્કી કરતી નથી. તમે દરેક આંકડો ચકાસી શકો.') }
    ]
  };

  /* ---------- Round 2 · choose a clear arena. ans = index of the best option ---------- */
  var C2 = {
    A: [
      { a: 'work', ans: 1,
        opts: [P('Anything about my trade', 'મારા ટ્રેડને લગતું કંઈ પણ'),
               P('Write a clear job-card note after each practical', 'દરેક પ્રૅક્ટિકલ પછી સ્પષ્ટ જોબ કાર્ડ નોટ લખવી'),
               P('Decide if a machine is safe to use', 'મશીન વાપરવા માટે સલામત છે કે નહીં તે નક્કી કરવું')],
        why: P('It is specific, you can repeat it after every practical, and AI decides nothing risky. The other two are too wide or too risky.',
               'તે ચોક્કસ છે, દરેક પ્રૅક્ટિકલ પછી દોહરાવી શકાય, અને AI કોઈ જોખમી નિર્ણય લેતી નથી. બીજા બે બહુ વ્યાપક કે જોખમી છે.') },
      { a: 'study', ans: 0,
        opts: [P('Make a weekly revision plan from my syllabus', 'મારા સિલેબસમાંથી અઠવાડિક રિવિઝન પ્લાન બનાવવો'),
               P('Study', 'અભ્યાસ'),
               P('Check my marks and results', 'મારા માર્ક્સ અને પરિણામ તપાસવાં')],
        why: P('It is specific and you can repeat it every week. "Study" is too wide. Marks are private details.',
               'તે ચોક્કસ છે અને દર અઠવાડિયે દોહરાવી શકાય. "અભ્યાસ" બહુ વ્યાપક છે. માર્ક્સ અંગત વિગત છે.') },
      { a: 'life', ans: 2,
        opts: [P('Everything at home', 'ઘરનું બધું'),
               P('Fill in any form for me', 'મારા માટે કોઈ પણ ફોર્મ ભરી આપવું'),
               P('Keep a monthly checklist of papers for forms', 'ફોર્મ માટેના કાગળોનું માસિક ચેકલિસ્ટ રાખવું')],
        why: P('A checklist is specific and repeatable. "Everything" is too wide. Filling any form hands over a decision and private details.',
               'ચેકલિસ્ટ ચોક્કસ અને દોહરાવી શકાય તેવું છે. "બધું" બહુ વ્યાપક છે. કોઈ પણ ફોર્મ ભરાવવું એટલે નિર્ણય અને અંગત વિગતો સોંપવી.') }
    ],
    B: [
      { a: 'work', ans: 0,
        opts: [P('Make a materials list for each practical job', 'દરેક પ્રૅક્ટિકલ કામ માટે સામગ્રીની યાદી બનાવવી'),
               P('Anything in the workshop', 'વર્કશોપમાં થતું કંઈ પણ'),
               P('Say when a repair is safe to use', 'રિપેર વાપરવા માટે સલામત ક્યારે છે તે કહેવું')],
        why: P('A materials list is specific, repeats with every job, and you can check it against the job card. A safety call is not for AI.',
               'સામગ્રીની યાદી ચોક્કસ છે, દરેક કામ સાથે દોહરાય છે, અને જોબ કાર્ડ સાથે ચકાસી શકાય. સલામતીનો નિર્ણય AI માટે નથી.') },
      { a: 'study', ans: 2,
        opts: [P('All my subjects', 'મારા બધા વિષયો'),
               P('Anything for exams', 'પરીક્ષા માટેનું કંઈ પણ'),
               P('Turn my project notes into a clear outline each week', 'દર અઠવાડિયે મારી પ્રોજેક્ટ નોટ્સને સ્પષ્ટ રૂપરેખામાં ફેરવવી')],
        why: P('An outline is a clear job you can repeat weekly. The other two are too wide to practise.',
               'રૂપરેખા એક સ્પષ્ટ કામ છે જે દર અઠવાડિયે દોહરાવી શકાય. બીજા બે પ્રૅક્ટિસ માટે બહુ વ્યાપક છે.') },
      { a: 'life', ans: 1,
        opts: [P('Money matters', 'પૈસાની બાબતો'),
               P('Write plain-word summaries of official notices, then check them against the notice', 'સત્તાવાર નોટિસનો સાદા શબ્દોમાં સારાંશ લખવો, પછી નોટિસ સાથે ચકાસવો'),
               P('Decide which scheme I qualify for', 'હું કઈ યોજના માટે લાયક છું તે નક્કી કરવું')],
        why: P('A summary you check against the notice is specific and safe. "Money matters" is too wide. Eligibility is not for AI.',
               'નોટિસ સાથે ચકાસેલો સારાંશ ચોક્કસ અને સલામત છે. "પૈસાની બાબતો" બહુ વ્યાપક છે. લાયકાત AI માટે નથી.') }
    ]
  };

  /* ---------- Round 3 · decompose. q1.type: missing | uses (with n). q1.ans and q2.ans are step indexes 0 to 3. ---------- */
  var C3 = {
    A: [
      { a: 'work',
        task: P('Make a materials list for a practical job. (Made-up job card.)', 'પ્રૅક્ટિકલ કામ માટે સામગ્રીની યાદી બનાવો. (કાલ્પનિક જોબ કાર્ડ.)'),
        steps: [P('Read the job card.', 'જોબ કાર્ડ વાંચો.'),
                P('List each tool and part named on it.', 'તેમાં જણાવેલાં દરેક ટૂલ અને પાર્ટની યાદી બનાવો.'),
                P('Write how many of each. The card shows no numbers.', 'દરેકની સંખ્યા લખો. કાર્ડમાં સંખ્યા આપી નથી.'),
                P('Ask your instructor to approve the list.', 'ઇન્સ્ટ્રક્ટરને યાદી મંજૂર કરવા કહો.')],
        q1: { type: 'missing', ans: 2,
              why: P('Step 3 needs the quantities. The card does not give them. Get them first, for example from your instructor.',
                     'પગલું 3 ને સંખ્યાઓ જોઈએ. કાર્ડમાં તે નથી. પહેલાં તે મેળવો, જેમ કે ઇન્સ્ટ્રક્ટર પાસેથી.') },
        q2: { ans: 3,
              why: P('Step 4. Your instructor decides if the list is right for the job. AI cannot approve it.',
                     'પગલું 4. યાદી કામ માટે યોગ્ય છે કે નહીં તે ઇન્સ્ટ્રક્ટર નક્કી કરે. AI મંજૂરી આપી શકે નહીં.') } },
      { a: 'study',
        task: P('Plan one week of revision. (Made-up timetable.)', 'એક અઠવાડિયાના રિવિઝનનું આયોજન કરો. (કાલ્પનિક ટાઇમટેબલ.)'),
        steps: [P('List the topics from the syllabus.', 'સિલેબસમાંથી વિષયોની યાદી બનાવો.'),
                P('Choose the topics you find hardest.', 'જે વિષયો તમને સૌથી અઘરા લાગે તે પસંદ કરો.'),
                P('Count the days left. The test date is not known yet.', 'બાકી દિવસો ગણો. પરીક્ષાની તારીખ હજી ખબર નથી.'),
                P('Share the days across the topics.', 'દિવસો વિષયોમાં વહેંચો.')],
        q1: { type: 'missing', ans: 2,
              why: P('Step 3 needs the test date. You do not have it yet. Find it in the official timetable first.',
                     'પગલું 3 ને પરીક્ષાની તારીખ જોઈએ. તે હજી તમારી પાસે નથી. પહેલાં સત્તાવાર ટાઇમટેબલમાંથી તે શોધો.') },
        q2: { ans: 1,
              why: P('Step 2. Only you know which topics feel hardest. AI cannot know that.',
                     'પગલું 2. કયા વિષયો સૌથી અઘરા લાગે છે તે ફક્ત તમે જાણો છો. AI તે જાણી શકે નહીં.') } },
      { a: 'life',
        task: P('Plan how to apply for a course. (Made-up notice.)', 'કોર્સ માટે અરજી કેવી રીતે કરવી તેનું આયોજન કરો. (કાલ્પનિક નોટિસ.)'),
        steps: [P('Read the notice.', 'નોટિસ વાંચો.'),
                P('Write the last date to apply. The notice shows none.', 'અરજીની છેલ્લી તારીખ લખો. નોટિસમાં તે આપી નથી.'),
                P('List the papers it asks for.', 'તેમાં માગેલા કાગળોની યાદી બનાવો.'),
                P('Ask the office to confirm the list.', 'ઑફિસને યાદી ખાતરી કરવા કહો.')],
        q1: { type: 'missing', ans: 1,
              why: P('Step 2 needs the last date. The notice does not show it. Ask the office or find the official page.',
                     'પગલું 2 ને છેલ્લી તારીખ જોઈએ. નોટિસમાં તે નથી. ઑફિસને પૂછો અથવા સત્તાવાર પેજ જુઓ.') },
        q2: { ans: 3,
              why: P('Step 4. Only the office can confirm what papers it accepts.',
                     'પગલું 4. કયા કાગળો સ્વીકારાય છે તે ફક્ત ઑફિસ કહી શકે.') } }
    ],
    B: [
      { a: 'work',
        task: P('Make a checklist for a lab clean-up. (Made-up lab.)', 'લેબની સફાઈ માટે ચેકલિસ્ટ બનાવો. (કાલ્પનિક લેબ.)'),
        steps: [P('Decide which jobs belong on the checklist.', 'ચેકલિસ્ટમાં કયાં કામ આવે તે નક્કી કરો.'),
                P('Note the time each job needs.', 'દરેક કામ માટે જોઈતો સમય લખો.'),
                P('Put the jobs in order of time needed.', 'કામને જોઈતા સમય પ્રમાણે ક્રમમાં ગોઠવો.'),
                P('Write the checklist from the ordered jobs.', 'ક્રમમાં ગોઠવેલાં કામમાંથી ચેકલિસ્ટ લખો.')],
        q1: { type: 'uses', n: 2, ans: 2,
              why: P('Step 3 uses the times from step 2 directly. It cannot start without them.',
                     'પગલું 3 સીધો પગલું 2 ના સમયનો ઉપયોગ કરે છે. તે વિના તે શરૂ થઈ શકે નહીં.') },
        q2: { ans: 0,
              why: P('Step 1. You decide what belongs on the list. AI can suggest, but the choice is yours.',
                     'પગલું 1. યાદીમાં શું આવે તે તમે નક્કી કરો. AI સૂચન કરી શકે, પણ પસંદગી તમારી છે.') } },
      { a: 'study',
        task: P('Plan how to submit a project. (Made-up project.)', 'પ્રોજેક્ટ સબમિટ કરવાનું આયોજન કરો. (કાલ્પનિક પ્રોજેક્ટ.)'),
        steps: [P('List what the project must include.', 'પ્રોજેક્ટમાં શું શું હોવું જોઈએ તેની યાદી બનાવો.'),
                P('Write each part with its due date.', 'દરેક ભાગ તેની છેલ્લી તારીખ સાથે લખો.'),
                P('Decide which part to finish first.', 'કયો ભાગ પહેલાં પૂરો કરવો તે નક્કી કરો.'),
                P('Put the dates and the first part in a one-page plan.', 'તારીખો અને પહેલો ભાગ એક પાનાના પ્લાનમાં મૂકો.')],
        q1: { type: 'uses', n: 1, ans: 1,
              why: P('Step 2 uses the list from step 1 directly. Without the list, there are no parts to date.',
                     'પગલું 2 સીધો પગલું 1 ની યાદીનો ઉપયોગ કરે છે. યાદી વિના તારીખ મૂકવા માટે ભાગ જ ન હોય.') },
        q2: { ans: 2,
              why: P('Step 3. You choose what to finish first, because you know your time and your priorities.',
                     'પગલું 3. પહેલાં શું પૂરું કરવું તે તમે પસંદ કરો, કારણ કે તમારો સમય અને પ્રાથમિકતા તમે જાણો છો.') } },
      { a: 'life',
        task: P('Check a monthly budget. (Made-up figures.)', 'માસિક બજેટ તપાસો. (કાલ્પનિક આંકડા.)'),
        steps: [P("List the fixed costs from last month's list.", 'ગયા મહિનાની યાદીમાંથી નક્કી ખર્ચ લખો.'),
                P('Add up the fixed costs.', 'નક્કી ખર્ચનો સરવાળો કરો.'),
                P('Subtract the total from the money you expect.', 'અપેક્ષિત રકમમાંથી સરવાળો બાદ કરો.'),
                P('Ask the right person before you cut any cost.', 'કોઈ ખર્ચ ઘટાડતાં પહેલાં યોગ્ય વ્યક્તિને પૂછો.')],
        q1: { type: 'uses', n: 1, ans: 1,
              why: P('Step 2 uses the list from step 1 directly. You cannot add up costs you have not listed.',
                     'પગલું 2 સીધો પગલું 1 ની યાદીનો ઉપયોગ કરે છે. યાદી ન કરેલા ખર્ચનો સરવાળો થઈ ન શકે.') },
        q2: { ans: 3,
              why: P('Step 4. What to cut is a money decision. A person with the right knowledge decides it, not AI.',
                     'પગલું 4. શું ઘટાડવું તે પૈસાનો નિર્ણય છે. યોગ્ય જાણકાર વ્યક્તિ તે લે, AI નહીં.') } }
    ]
  };

  /* ---------- Round 4 · keep private details out. ans = the only safe line ---------- */
  var C4 = {
    A: [
      { a: 'work', ans: 1,
        opts: [P("Job card 2291 from my workplace, with the client's rate sheet", 'મારા કામના સ્થળનું જોબ કાર્ડ 2291, ગ્રાહકની રેટ શીટ સાથે'),
               P('A made-up job card for a pump repair, with made-up parts', 'પંપ રિપેરનું કાલ્પનિક જોબ કાર્ડ, કાલ્પનિક પાર્ટ સાથે'),
               P("My supervisor's phone number, to draft a message", 'સંદેશ ડ્રાફ્ટ કરવા માટે મારા સુપરવાઇઝરનો ફોન નંબર')],
        why: P("Made-up details are safe. A real job card, a client's rates and a phone number are private.",
               'કાલ્પનિક વિગતો સલામત છે. સાચું જોબ કાર્ડ, ગ્રાહકના ભાવ અને ફોન નંબર અંગત અથવા ગુપ્ત છે.') },
      { a: 'study', ans: 1,
        opts: [P('My marksheet with my roll number and marks', 'મારી માર્કશીટ, રોલ નંબર અને માર્ક્સ સાથે'),
               P('My notes on one topic, with no names or numbers', 'એક વિષય પરની મારી નોટ્સ, નામ કે નંબર વિના'),
               P('My college portal password, so AI can check my login', 'મારો કૉલેજ પોર્ટલનો પાસવર્ડ, જેથી AI મારો લૉગિન તપાસે')],
        why: P('Notes with no names or numbers are safe. Marks, roll numbers and passwords are private.',
               'નામ કે નંબર વિનાની નોટ્સ સલામત છે. માર્ક્સ, રોલ નંબર અને પાસવર્ડ અંગત છે.') },
      { a: 'life', ans: 0,
        opts: [P('A made-up notice with a made-up name and date', 'કાલ્પનિક નામ અને તારીખ સાથેની કાલ્પનિક નોટિસ'),
               P('A photo of my real bank passbook', 'મારી સાચી બૅન્ક પાસબુકનો ફોટો'),
               P('My home address, to fill a form', 'ફોર્મ ભરવા માટે મારું ઘરનું સરનામું')],
        why: P('A made-up notice is safe. Bank details and your address are private.',
               'કાલ્પનિક નોટિસ સલામત છે. બૅન્કની વિગતો અને તમારું સરનામું અંગત છે.') }
    ],
    B: [
      { a: 'work', ans: 2,
        opts: [P("Photos of my employer's private machine settings", 'મારા નોકરીદાતાની ખાનગી મશીન સેટિંગ્સના ફોટા'),
               P("A colleague's phone number, for a handover", 'હેન્ડઓવર માટે સહકર્મચારીનો ફોન નંબર'),
               P('General steps for cleaning a workshop bench', 'વર્કશોપ બેન્ચ સાફ કરવાના સામાન્ય પગલાં')],
        why: P("General steps are safe. Your employer's settings are a work secret. A colleague's number is private.",
               'સામાન્ય પગલાં સલામત છે. નોકરીદાતાની સેટિંગ્સ કામની ગુપ્ત માહિતી છે. સહકર્મચારીનો નંબર અંગત છે.') },
      { a: 'study', ans: 1,
        opts: [P("My friend's number, to make a group message", 'ગ્રૂપ મેસેજ બનાવવા માટે મારા મિત્રનો નંબર'),
               P('A made-up submission plan with made-up dates', 'કાલ્પનિક તારીખો સાથેનો કાલ્પનિક સબમિશન પ્લાન'),
               P('My hall ticket, with my roll number', 'મારી હૉલ ટિકિટ, રોલ નંબર સાથે')],
        why: P("A made-up plan is safe. A friend's number, and your hall ticket with a roll number, are private.",
               'કાલ્પનિક પ્લાન સલામત છે. મિત્રનો નંબર અને રોલ નંબર સાથેની હૉલ ટિકિટ અંગત છે.') },
      { a: 'life', ans: 2,
        opts: [P('My health report, so AI can explain it', 'મારો આરોગ્ય રિપોર્ટ, જેથી AI સમજાવે'),
               P('My Aadhaar number, to fill a form', 'ફોર્મ ભરવા માટે મારો આધાર નંબર'),
               P('A made-up monthly list with round numbers', 'ગોળ આંકડા સાથેની કાલ્પનિક માસિક યાદી')],
        why: P('A made-up list is safe. Health reports and Aadhaar numbers are private. Never type them.',
               'કાલ્પનિક યાદી સલામત છે. આરોગ્ય રિપોર્ટ અને આધાર નંબર અંગત છે. તે ક્યારેય ટાઇપ કરશો નહીં.') }
    ]
  };

  D.bank = [C1, C2, C3, C4];

  /* ---------- UI copy ---------- */
  var BI = 'Hello. Choose your language. You can change it at any time.<br>નમસ્તે. ભાષા પસંદ કરો. તમે ગમે ત્યારે બદલી શકો છો.';
  D.ui = {
    title:   P('Practice Bot · Choose Your Arena', 'પ્રૅક્ટિસ બૉટ · તમારું ક્ષેત્ર પસંદ કરો'),
    hello:   P(BI, BI),
    c1:      P('I am the practice bot for Choose Your Arena. This drill takes about 30 minutes.', 'હું "તમારું ક્ષેત્ર પસંદ કરો" માટેનો પ્રૅક્ટિસ બૉટ છું. આ અભ્યાસ લગભગ 30 મિનિટનો છે.'),
    c2:      P('There are 4 rounds. Each round has 3 tasks: work or trade, study, and life admin. If a round goes badly, you get a retry with new examples.', '4 રાઉન્ડ છે. દરેક રાઉન્ડમાં 3 કામ છે: કામ કે ટ્રેડ, અભ્યાસ અને રોજિંદું વહીવટી કામ. કોઈ રાઉન્ડ બરાબર ન જાય તો નવા ઉદાહરણ સાથે ફરી પ્રયત્ન મળે.'),
    c3:      P('Every example is made up. Never type passwords, Aadhaar or phone numbers, addresses, bank or health details, marks, or work secrets.', 'દરેક ઉદાહરણ કાલ્પનિક છે. પાસવર્ડ, આધાર કે ફોન નંબર, સરનામું, બૅન્ક કે આરોગ્યની વિગતો, માર્ક્સ કે કામની ગુપ્ત માહિતી ક્યારેય ટાઇપ કરશો નહીં.'),
    c4:      P('I do not ask your name. Nothing is sent anywhere. Your progress stays in this tab.', 'હું તમારું નામ પૂછતો નથી. કંઈ પણ ક્યાંય મોકલાતું નથી. તમારી પ્રગતિ આ ટૅબમાં જ રહે છે.'),
    start:   P('Start', 'શરૂ કરો'),
    how:     P('How it works', 'આ કેવી રીતે ચાલે છે'),
    helpT:   P('How it works. Tap an option, or type its letter: A, B or C. Type hint for a clue. Type skip to skip a task. Type repeat to see the question again. Type restart to begin again. You can type in English, Gujarati or Roman Gujarati.',
               'આ કેવી રીતે ચાલે છે. વિકલ્પ ટૅપ કરો, અથવા તેનો અક્ષર લખો: A, B કે C. સંકેત માટે hint લખો. કામ છોડવા skip લખો. પ્રશ્ન ફરી જોવા repeat લખો. ફરી શરૂ કરવા restart લખો. તમે અંગ્રેજી, ગુજરાતી કે રોમન ગુજરાતીમાં લખી શકો.'),
    helpL:   P('Levels: 1 means AI may help. 2 means AI may help and you check closely. 3 means do not use AI.',
               'લેવલ: 1 એટલે AI મદદ કરી શકે. 2 એટલે AI મદદ કરે અને તમે ધ્યાનથી ચકાસો. 3 એટલે AI વાપરવું નહીં.'),
    ph:      P('Type A, B, C or help', 'A, B, C કે help લખો'),
    send:    P('Send', 'મોકલો'),
    hint:    P('Hint', 'સંકેત'),
    skip:    P('Skip', 'છોડો'),
    helpB:   P('Help', 'મદદ'),
    next:    P('Next', 'આગળ'),
    cont:    P('Continue', 'ચાલુ રાખો'),
    tryNew:  P('Try new examples', 'નવા ઉદાહરણ અજમાવો'),
    moveOn:  P('Move on', 'આગળ વધો'),
    seeRecap:P('See my recap', 'મારો સારાંશ જુઓ'),
    nextRound:P('Next round', 'આગલો રાઉન્ડ'),
    retryNow:P('Try again', 'ફરી અજમાવો'),
    restartB:P('Start over', 'ફરી શરૂ કરો'),
    download:P('Download summary', 'સારાંશ ડાઉનલોડ કરો'),
    copy:    P('Copy summary', 'સારાંશ કૉપિ કરો'),
    copied:  P('Copied.', 'કૉપિ થયું.'),
    back:    P('Welcome back. Your progress from this tab is still here.', 'ફરી સ્વાગત છે. આ ટૅબની તમારી પ્રગતિ હજી અહીં છે.'),
    taskOf:  P('Task {i} of 3', 'કામ {i} / 3'),
    roundOf: P('Round {n} of 4', 'રાઉન્ડ {n} / 4'),
    here:    P("Here is the question again.", 'પ્રશ્ન ફરી અહીં છે.'),
    notYet:  P('Not yet.', 'હજી નહીં.'),
    tryOnce: P('Try once more.', 'ફરી એક વાર અજમાવો.'),
    lookAgain:P('Look at the clue again, then try once more.', 'સંકેત ફરી જુઓ, પછી એક વાર અજમાવો.'),
    clueNote:P('You needed the clue here. Next time, try it first.', 'અહીં તમને સંકેતની જરૂર પડી. આગલી વખતે પહેલાં જાતે અજમાવો.'),
    hintOnce:P('You have the clue already. Pick an option.', 'સંકેત તમારી પાસે છે. એક વિકલ્પ પસંદ કરો.'),
    miss:    P('Not this time. The answer is: ', 'આ વખતે નહીં. જવાબ છે: '),
    st: { secure: P('Secure', 'પાકું'), partly: P('Partly secure', 'અડધું પાકું'), not: P('Not yet', 'હજી નહીં'), skip: P('Skipped', 'છોડ્યું') },
    itemEnd: {
      secure: P('Task result: secure. You made this decision well.', 'કામનું પરિણામ: પાકું. તમે આ નિર્ણય સારી રીતે લીધો.'),
      partly: P('Task result: partly secure. You will see this idea again with a new example.', 'કામનું પરિણામ: અડધું પાકું. આ વિચાર નવા ઉદાહરણ સાથે ફરી આવશે.'),
      not:    P('Task result: not yet. Read the answer above once more. A new example will come later.', 'કામનું પરિણામ: હજી નહીં. ઉપરનો જવાબ ફરી વાંચો. નવું ઉદાહરણ પછી આવશે.')
    },
    skipAsk: P('Skip this task? Tell me why. It will not count as secure.', 'આ કામ છોડવું છે? કારણ કહો. તે પાકું ગણાશે નહીં.'),
    skipWhy: [P('It is too hard', 'આ બહુ અઘરું છે'), P('I do not understand it', 'મને સમજાતું નથી'), P('I have no time now', 'અત્યારે સમય નથી'), P('Not now', 'અત્યારે નહીં')],
    skipNo:  P('Go back to the task', 'કામ પર પાછા જાઓ'),
    skipDone:P('Skipped. You can try new examples for this round later.', 'છોડ્યું. આ રાઉન્ડના નવા ઉદાહરણ તમે પછી અજમાવી શકો.'),
    off:     P('I can only help with this practice. Pick an option, or type help.', 'હું ફક્ત આ પ્રૅક્ટિસમાં મદદ કરી શકું. વિકલ્પ પસંદ કરો, અથવા help લખો.'),
    priv:    P('Please do not type private details here. Use the options, or made-up details only.', 'કૃપા કરીને અહીં અંગત વિગતો ટાઇપ કરશો નહીં. વિકલ્પોનો ઉપયોગ કરો, અથવા ફક્ત કાલ્પનિક વિગતો વાપરો.'),
    hidden:  P('(hidden)', '(છુપાવ્યું)'),
    idle1:   P('Are you still there? Tap Continue to go on, or type help.', 'તમે હજી છો? આગળ વધવા ચાલુ રાખો ટૅપ કરો, અથવા help લખો.'),
    idle2:   P('Paused. Tap Continue when you are ready.', 'થોભાવ્યું. તૈયાર હો ત્યારે ચાલુ રાખો ટૅપ કરો.'),
    err:     P('Something went wrong on my side. Your progress is safe in this tab. Tap Try again.', 'મારી બાજુએ કંઈક ખોટું થયું. તમારી પ્રગતિ આ ટૅબમાં સુરક્ષિત છે. ફરી અજમાવો ટૅપ કરો.'),
    roundDone: P('Round {n} result: {k} of 3 secure.', 'રાઉન્ડ {n} નું પરિણામ: 3 માંથી {k} પાકાં.'),
    roundPass: P('Round passed.', 'રાઉન્ડ પાસ.'),
    roundMiss: P('Not yet. A retry gives you new examples of the same idea.', 'હજી નહીં. ફરી પ્રયત્નમાં એ જ વિચારના નવા ઉદાહરણ મળશે.'),
    recapT:  P('Your recap', 'તમારો સારાંશ'),
    byArena: P('By arena: secure decisions out of 4', 'ક્ષેત્ર પ્રમાણે: 4 માંથી પાકા નિર્ણય'),
    met:     P('Mastery met. You made secure decisions in all four rounds and in every arena.', 'માસ્ટરી પૂર્ણ. તમે ચારેય રાઉન્ડમાં અને દરેક ક્ષેત્રમાં પાકા નિર્ણયો લીધા.'),
    unmet:   P('Not yet. Mastery needs all four rounds passed and at least 2 secure decisions in each arena.', 'હજી નહીં. માસ્ટરી માટે ચારેય રાઉન્ડ પાસ અને દરેક ક્ષેત્રમાં ઓછામાં ઓછા 2 પાકા નિર્ણય જોઈએ.'),
    nextMoves: P('Next move: practise the rounds marked "Not yet". The examples change each time.', 'આગળનું પગલું: "હજી નહીં" વાળા રાઉન્ડની ફરી પ્રૅક્ટિસ કરો. દર વખતે ઉદાહરણ બદલાય છે.'),
    practise: P('Practise Round {n} again', 'રાઉન્ડ {n} ફરી કરો'),
    meta:    P('Mapped criteria: ', 'સંબંધિત માપદંડ: '),
    passed:  P('Passed', 'પાસ'),
    notPassed: P('Not yet', 'હજી નહીં'),
    fileHead:P('Practice Bot summary', 'પ્રૅક્ટિસ બૉટ સારાંશ'),
    fileNote:P('This summary has no name and no private details. It stays on this device until you share it.', 'આ સારાંશમાં નામ કે અંગત વિગતો નથી. તમે શેર ન કરો ત્યાં સુધી તે આ ડિવાઇસ પર જ રહે છે.')
  };

  window.BOT_DATA = D;
})();

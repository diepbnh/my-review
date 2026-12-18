/* VN / EN language switch.
   Vietnamese is the source text in index.html. When English is chosen:
   - [data-i18n="key"]                    -> its content becomes EN[key]
   - [data-i18n-attr="attr:key;attr:key"] -> each attribute becomes EN[key]
   The Vietnamese is kept in memory and restored when switching back.
   Starting language: ?lang=en|vi in the URL, then the last choice in this browser, then Vietnamese.
   When editing Vietnamese text in index.html, update the matching English line below. */
(function () {
  var EN = {
    'meta.title': '2026 Performance Self-Assessment | Bạch Ngọc Hồng Điệp',
    'hero.title': '2026 Performance Self-Assessment',

    // I. Projects
    's1.title': 'Projects I Worked On',

    // II. Performance self-assessment
    's2.title': 'Performance Self-Assessment',

    's2.i1.title': 'Task Completion - UI Quality',
    's2.i1.l1': '<strong>Delivery:</strong> On schedule or ahead of plan.',
    's2.i1.l2': '<strong>Quality control:</strong> Proactively self-check for bugs before handing off to QC.<br>' +
      'In my spare time, I review the app for bugs, create Jira tasks and assign them to myself.',
    's2.i1.l3': '<strong>UI accuracy:</strong> Aim for 100% accuracy wherever possible, and at least 98% against the ' +
      'Figma design and QC requirements.',
    's2.i1.l4': '<strong>Teamwork:</strong> Ready and proactive in working with the <strong>US Design team</strong> ' +
      'and the <strong>Dev team</strong> to resolve UI issues when needed.',

    's2.i2.title': 'Proactive Code Improvement & Optimization',
    's2.i2.l1': 'Proactively create Jira tasks <strong>(Enhance)</strong> when I find bugs, and assign them to myself ' +
      'to fix bugs, <strong>refactor</strong>, optimize and remove <strong>dead code</strong> (CarMD Connect App).',
    's2.i2.l2': 'Proactively research and <strong>never give up</strong> on hard issues, improving how the UI renders ' +
      'across many iOS and Android devices, especially older ones:',
    's2.i2.ios': 'iOS 15.6 and later',
    's2.i2.result': '<strong>Results:</strong> The UI works well on every device tested by QC.',

    's2.i3.title': 'Preparing for the Next Sprint',
    's2.i3.l1': 'After finishing the current sprint’s tasks, proactively study complex UI and build the templates of ' +
      'the next sprint in advance (already available in Figma).',
    's2.i3.result': '<strong>Results:</strong> Shorter UI build time when a new Sprint starts.',

    's2.i4.title': 'Challenges & Solutions',
    's2.i4.problem': 'Challenges',
    's2.i4.problemText': 'The UI behaves differently across iOS, Android, OS versions and device generations, ' +
      'which takes time to research and test.',
    's2.i4.solution': 'Solutions',
    's2.i4.solutionText': 'Proactively research and experiment to find the right approach, fix the issues and ' +
      'complete tasks that pass QC testing.',
    's2.i4.bugs': 'Some tough bugs I have fixed',
    's2.i4.b1': 'The bottom display area differs on each device and operating system.',
    's2.i4.b2': 'Fixed unstable behavior on iOS.',
    's2.i4.b3t': 'Inputs on iOS',
    's2.i4.b3': 'Blinking cursor drifting outside the input; chatbot input on iOS.',
    's2.i4.b4': 'Dropdown list clipped inside <code>&lt;ion-card&gt;</code> on iOS.',
    's2.i4.b5': 'Backdrop layer and z-index order sit correctly above the header, footer and content on iOS and Android.',
    's2.i4.b6': 'Two nested <code>&lt;ion-content&gt;</code>: fixed top area, scroll area height adapts correctly ' +
      'on every screen, no hard-coding.',
    's2.i4.b7t': 'Scroll Behavior on iOS',
    's2.i4.b7': 'Found and fixed auto-scroll control: off when content is short, on when content is long.',
    's2.i4.b8t': 'Font Family on iOS',
    's2.i4.b8': 'Found and fixed imported fonts not being recognized and displaying incorrectly.',
    's2.i4.result': '<strong>Results:</strong> So far no issue has been left unfixed; everything matches the Figma ' +
      'design and QC requirements, all clearly tracked in Jira tasks.',

    's2.i5.title': 'Knowledge Sharing',
    's2.i5.l1': 'Ready to share code, knowledge and experience with the Leader and the Team.',

    // III. New skills
    's3.title': 'Learning New Skills',
    's3.android.desc': 'Learning Kotlin &amp; Jetpack Compose, focused on building UI.',
    's3.android.result': 'Results:',
    's3.android.c1': 'Learned the fundamentals of Kotlin and Jetpack Compose.',
    's3.android.c2': 'Practiced building UI with Compose components: Column, Row, Box, Text, Button, Image, ' +
      'Modifier, spacing, typography…',
    's3.android.c3': 'Know how to build reusable functions and components across the app',
    's3.android.c4': '<strong class="new">Ready to take part in real projects</strong>',
    's3.shopify.desc': 'Getting started.',
    's3.english.name': 'English',
    's3.english.desc': 'Attending English classes and received a learner Bonus for improvement.',

    // IV. Technology & AI
    's4.title': 'Technology & AI',
    's4.uiqa.intro': 'Built a Custom Plugin with Claude AI: <strong class="nowrap">UI-QA:</strong>',
    's4.uiqa.btnLabel': 'View the Dashboard UI QA screenshot',
    's4.uiqa.btnTitle': 'View Dashboard screenshot',
    's4.uiqa.imgAlt': 'Dashboard UI QA page',
    's4.uiqa.fn1': 'Purpose: checks UI accuracy against the Figma design and reports the results to the',
    's4.uiqa.fn2': 'page. Currently in a personal pilot phase.',
    's4.cq.l1': 'Used in the CarMD Connect project to detect code smells and coding-standard issues, support ' +
      'refactoring and improve code quality.',
    's4.note.title': 'AI Usage Principles',
    's4.note.text': 'AI is a supporting tool, not a replacement for professional judgment. I review and verify ' +
      'its output before applying it, and I am responsible for the quality of my code.',

    // V. 2027 goals
    's5.title': 'Development Goals for 2027',
    's5.g1': 'Keep improving UI skills, optimizing code and solving UI issues across devices for the ' +
      '<strong>App</strong>.',
    's5.g2': 'Keep learning <strong>Android UI Development – Kotlin &amp; Jetpack Compose</strong> and improving ' +
      'my English.',
    's5.g3': 'Keep thinking independently and proactively contribute to product quality.',
    's5.g4': 'Keep exploring Claude AI and how to write Plugins and Skills that support my work.',

    'footer': 'Bạch Ngọc Hồng Điệp · 2026 Performance Self-Assessment',
    'lightbox.label': 'Image viewer',
    'lightbox.close': 'Close'
  };

  var STORAGE_KEY = 'review-lang';
  var viContent = new Map(); // element -> original Vietnamese content
  var viAttrs = new Map();   // element -> { attribute: original Vietnamese value }

  function attrPairs(el) {
    return el.getAttribute('data-i18n-attr').split(';').map(function (pair) {
      var parts = pair.split(':');
      return { name: parts[0].trim(), key: parts[1].trim() };
    });
  }

  function apply(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'vi';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var prop = el.tagName === 'TITLE' ? 'textContent' : 'innerHTML';
      if (!viContent.has(el)) viContent.set(el, el[prop]);
      var key = el.getAttribute('data-i18n');
      el[prop] = en && key in EN ? EN[key] : viContent.get(el);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      if (!viAttrs.has(el)) viAttrs.set(el, {});
      var saved = viAttrs.get(el);
      attrPairs(el).forEach(function (a) {
        if (!(a.name in saved)) saved[a.name] = el.getAttribute(a.name);
        el.setAttribute(a.name, en && a.key in EN ? EN[a.key] : saved[a.name]);
      });
    });

    document.querySelectorAll('.lang-switch [data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });
  }

  function initialLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'vi') return fromUrl;
    try {
      return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'vi';
    } catch (e) {
      return 'vi';
    }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.lang-switch [data-lang]');
    if (!btn) return;

    var lang = btn.getAttribute('data-lang');
    apply(lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) { /* storage blocked: the switch still works for this visit */ }

    // Keep the address bar shareable: ?lang=en for English, no parameter for Vietnamese
    try {
      var url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    } catch (err) { /* e.g. file:// in some browsers */ }
  });

  apply(initialLang());
})();

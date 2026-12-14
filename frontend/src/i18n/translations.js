// All visible UI text lives here. To add a language: add an entry to `languages`
// and a matching object below. Missing keys fall back to English.
// Wrap a word in **double asterisks** to highlight it (see components/Rich.jsx).

export const languages = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'hi', short: 'HI', name: 'हिन्दी' },
  { code: 'or', short: 'OD', name: 'ଓଡ଼ିଆ' },
];

const en = {
  'nav.home': 'home',
  'nav.writeups': 'writeups',
  'nav.language': 'Change language',
  'nav.mute': 'Mute sound',
  'nav.unmute': 'Unmute sound',
  'nav.toLight': 'Switch to light mode',
  'nav.toDark': 'Switch to dark mode',

  'hero.altName': 'タンマイ',
  'hero.updated': 'Updated On 13 Jul 2026',
  'hero.learning': 'currently learning',

  'about.p1': "I'm a cybersecurity enthusiast focused on understanding how systems break — and how to secure them before they do. Most of my work revolves around application security, network security, and Linux systems, where I focus on finding real vulnerabilities and building tools that help detect and fix them. I believe the best way to learn security is hands-on: attacking deliberately vulnerable systems, auditing real configurations, and building my own tooling from scratch. You can check my projects on",
  'about.p2': "I've spent time going deep into the OWASP API Security Top 10 — JWT attacks, BOLA/IDOR, BFLA, mass assignment, injection flaws, business logic abuse, GraphQL abuse, and SSRF — practicing exploitation and mitigation against a vulnerable API I built myself. I've also worked through PortSwigger's Web Security Academy and rooms on TryHackMe and Hack The Box, alongside coursework in web security fundamentals.",
  'about.p3': "I've built projects ranging from an explainable AI system that helps SOC analysts triage intrusion alerts, to a Linux security audit scanner for catching misconfigurations, to a Python-based network vulnerability scanner for host and service discovery. I'm always exploring tools like Burp Suite, Wireshark, and Nmap, and I care about understanding not just how attacks work, but how to reason about risk and communicate findings clearly.",
  'about.p4': "Currently, I'm looking for internship opportunities in **Application Security and Penetration Testing**, where I can contribute, learn from experienced security practitioners, and continue building meaningful, hands-on projects.If you're working on something interesting in either of these areas — or just want to talk security — feel free to connect with me on LinkedIn!",
  'about.p4End': '.',

  'stats.repos': 'repos',
  'stats.commits': 'commits',
  'stats.languages': 'languages',
  'stats.live': 'live',
  'resume': 'Resume',

  'works.title': 'Works',
  'works.sub': 'some projects to showcase.',
  'works.portfolio': 'Portfolio (Current one)',
  'works.dateflyx': 'DateFlyx (Website for a cafe)',
  'works.scanner': 'Network vulnerability scanner',

  'writeups.title': 'Writeups',
  'writeups.sub': "rooms and challenges i've solved.",
  'writeups.pageSub': "rooms and challenges i've solved, with what i learned.",
  'writeups.viewAll': 'view all {n} writeups →',
  'writeups.all': 'All',
  'writeups.empty': 'nothing here yet.',
  'writeups.back': '← all writeups',
  'writeups.notFound': 'writeup not found.',

  'off.title': 'Off screen',
  'avatar.drag': 'drag me',

  'footer.prefix': '',
  'footer.suffix': ' in India',
  'footer.text': 'this is the **office**. you get every **detail** here about me.',
  'footer.text2': 'access all the social media below.',

  'tag.site': 'this site',
  'tag.web': 'web',
  'tag.security': 'security tool',
  'works.portfolio.b1': 'My home on the web — projects, writeups and contact in one place.',
  'works.portfolio.b2': 'Light and dark themes, a sound toggle, and three languages.',
  'works.dateflyx.b1': 'A website built for a cafe.',
  'works.dateflyx.b2': 'Deployed on Vercel.',
  'works.scanner.b1': 'Python-based scanner for host and service discovery.',
  'works.scanner.b2': 'Source code is on GitHub.',
  'writeups.soon': 'the first writeup is on its way.',

  'chat.label': 'Get in touch',
  'chat.q': 'your work looks solid — how can i get in touch?',
  'chat.a1': 'thank you! the quickest way is {link}',
  'chat.a2': "you can also email me at {link} — i'll reply as soon as i can",
  'chat.thanks': 'perfect, thanks!',
  'chat.bye': 'anytime. all my links are right below',
  'chat.quote': 'learn how it breaks. then make it harder to break.',
  'chat.quoteBy': '— tanmay',

  'about.p2b': "Lately I've become more and more interested in penetration testing. I set myself the goal of finishing TryHackMe's Junior Penetration Tester path and I'm almost there — it's helping me build a structured, hands-on foundation in how real engagements work, and I plan to document what I learn as writeups below.",

  'certs.title': 'Certifications',
  'certs.sub': "courses and paths i've completed.",
  'certs.soon1': 'coming soon',
  'certs.soon2': 'thm junior penetration tester path — almost there',
};

const hi = {
  'nav.home': 'होम',
  'nav.writeups': 'राइटअप',
  'nav.language': 'भाषा बदलें',
  'nav.mute': 'आवाज़ बंद करें',
  'nav.unmute': 'आवाज़ चालू करें',
  'nav.toLight': 'लाइट मोड पर जाएँ',
  'nav.toDark': 'डार्क मोड पर जाएँ',

  'hero.altName': 'तन्मय',
  'hero.updated': 'अंतिम अपडेट: 13 जुलाई 2026',
  'hero.learning': 'अभी सीख रहा हूँ',

  'about.p1': 'मैं साइबर सिक्योरिटी में गहरी रुचि रखता हूँ और यह समझने पर ध्यान देता हूँ कि सिस्टम कैसे टूटते हैं — और उनके टूटने से पहले उन्हें सुरक्षित कैसे किया जाए। मेरा ज़्यादातर काम एप्लिकेशन सिक्योरिटी, नेटवर्क सिक्योरिटी और Linux सिस्टम के इर्द-गिर्द घूमता है, जहाँ मैं असली कमज़ोरियाँ (vulnerabilities) खोजने और उन्हें पहचानने व ठीक करने वाले टूल बनाने पर काम करता हूँ। मेरा मानना है कि सुरक्षा सीखने का सबसे अच्छा तरीका खुद करके सीखना है: जान-बूझकर कमज़ोर बनाए गए सिस्टमों पर हमला करना, असली कॉन्फ़िगरेशन की जाँच करना और अपने टूल शुरू से बनाना। मेरे प्रोजेक्ट आप यहाँ देख सकते हैं:',
  'about.p2': 'मैंने OWASP API Security Top 10 को गहराई से समझने में समय लगाया है — JWT अटैक, BOLA/IDOR, BFLA, मास असाइनमेंट, इंजेक्शन की खामियाँ, बिज़नेस लॉजिक का दुरुपयोग, GraphQL का दुरुपयोग और SSRF — और अपने ही बनाए एक कमज़ोर API पर इनके एक्सप्लॉइटेशन और बचाव (mitigation), दोनों का अभ्यास किया है। इसके साथ मैंने PortSwigger की Web Security Academy तथा TryHackMe और Hack The Box के रूम भी पूरे किए हैं, और वेब सिक्योरिटी की बुनियादी बातों का कोर्सवर्क भी किया है।',
  'about.p3': 'मैंने कई तरह के प्रोजेक्ट बनाए हैं — एक ऐसे Explainable AI सिस्टम से लेकर जो SOC एनालिस्ट को घुसपैठ के अलर्ट प्राथमिकता से छाँटने में मदद करता है, गलत कॉन्फ़िगरेशन पकड़ने वाले Linux सिक्योरिटी ऑडिट स्कैनर तक, और होस्ट व सर्विस खोजने वाले Python-आधारित नेटवर्क वल्नरेबिलिटी स्कैनर तक। मैं Burp Suite, Wireshark और Nmap जैसे टूल लगातार आज़माता रहता हूँ, और मेरी रुचि सिर्फ़ यह समझने में नहीं कि हमले कैसे काम करते हैं, बल्कि यह भी कि जोखिम के बारे में कैसे तर्क किया जाए और निष्कर्षों को साफ़-साफ़ कैसे बताया जाए।',
  'about.p4': 'फ़िलहाल मैं साइबर सिक्योरिटी में इंटर्नशिप और अवसर ढूँढ रहा हूँ — एप्लिकेशन सिक्योरिटी, SOC/एनालिस्ट का काम या पेनिट्रेशन टेस्टिंग — जहाँ मैं योगदान दे सकूँ, अनुभवी विशेषज्ञों से सीख सकूँ और सार्थक, व्यावहारिक (हैंड्स-ऑन) प्रोजेक्ट बनाता रहूँ। अगर आप कुछ दिलचस्प बना रहे हैं — या बस सिक्योरिटी पर बात करना चाहते हैं — तो बेझिझक संपर्क करें:',
  'about.p4End': '।',

  'stats.repos': 'रेपो',
  'stats.commits': 'कमिट',
  'stats.languages': 'भाषाएँ',
  'stats.live': 'लाइव',
  'resume': 'रिज़्यूमे',

  'works.title': 'काम',
  'works.sub': 'दिखाने लायक कुछ प्रोजेक्ट।',
  'works.portfolio': 'पोर्टफ़ोलियो (मौजूदा वाला)',
  'works.dateflyx': 'DateFlyx (एक कैफ़े की वेबसाइट)',
  'works.scanner': 'नेटवर्क वल्नरेबिलिटी स्कैनर',

  'writeups.title': 'राइटअप',
  'writeups.sub': 'मेरे हल किए हुए रूम और चैलेंज।',
  'writeups.pageSub': 'मेरे हल किए हुए रूम और चैलेंज, और उनसे जो सीखा।',
  'writeups.viewAll': 'सभी {n} राइटअप देखें →',
  'writeups.all': 'सभी',
  'writeups.empty': 'यहाँ अभी कुछ नहीं है।',
  'writeups.back': '← सभी राइटअप',
  'writeups.notFound': 'राइटअप नहीं मिला।',

  'off.title': 'स्क्रीन से बाहर',
  'avatar.drag': 'मुझे खींचो',

  'footer.prefix': 'भारत में ',
  'footer.suffix': '',
  'footer.text': 'यह है मेरा **ऑफ़िस**। मेरे बारे में हर **जानकारी** आपको यहाँ मिलेगी।',
  'footer.text2': 'नीचे दिए गए सभी सोशल मीडिया से जुड़ें।',

  'tag.site': 'यही साइट',
  'tag.web': 'वेब',
  'tag.security': 'सिक्योरिटी टूल',
  'works.portfolio.b1': 'वेब पर मेरा घर — प्रोजेक्ट, राइटअप और संपर्क, सब एक जगह।',
  'works.portfolio.b2': 'लाइट और डार्क थीम, साउंड टॉगल और तीन भाषाएँ।',
  'works.dateflyx.b1': 'एक कैफ़े के लिए बनाई गई वेबसाइट।',
  'works.dateflyx.b2': 'Vercel पर डिप्लॉय किया गया।',
  'works.scanner.b1': 'होस्ट और सर्विस खोजने वाला Python-आधारित स्कैनर।',
  'works.scanner.b2': 'सोर्स कोड GitHub पर है।',
  'writeups.soon': 'पहला राइटअप जल्द आ रहा है।',

  'chat.label': 'संपर्क करें',
  'chat.q': 'आपका काम शानदार है — आपसे संपर्क कैसे करूँ?',
  'chat.a1': 'शुक्रिया! सबसे तेज़ तरीका है {link}',
  'chat.a2': 'आप मुझे {link} पर ईमेल भी कर सकते हैं — मैं जल्द से जल्द जवाब दूँगा',
  'chat.thanks': 'बढ़िया, शुक्रिया!',
  'chat.bye': 'कभी भी। मेरे सभी लिंक ठीक नीचे हैं',
  'chat.quote': 'सीखो कि यह कैसे टूटता है। फिर इसे तोड़ना और मुश्किल बना दो।',
  'chat.quoteBy': '— तन्मय',

  'about.p2b': 'हाल ही में पेनिट्रेशन टेस्टिंग में मेरी रुचि और बढ़ी है। मैंने TryHackMe का Junior Penetration Tester पाथ पूरा करने का लक्ष्य रखा था और अब मैं उसके लगभग अंत तक पहुँच चुका हूँ — यह मुझे असली पेनटेस्ट कैसे होते हैं, इसकी व्यावहारिक और क्रमबद्ध बुनियाद बनाने में मदद कर रहा है, और जो कुछ सीखता हूँ उसे नीचे राइटअप के रूप में दर्ज करने की योजना है।',

  'certs.title': 'प्रमाणपत्र',
  'certs.sub': 'पूरे किए हुए कोर्स और पाथ।',
  'certs.soon1': 'जल्द आ रहा है',
  'certs.soon2': 'THM जूनियर पेनिट्रेशन टेस्टर पाथ — बस थोड़ा और',
};

const or = {
  'nav.home': 'ହୋମ୍',
  'nav.writeups': 'ରାଇଟଅପ୍',
  'nav.language': 'ଭାଷା ବଦଳାନ୍ତୁ',
  'nav.mute': 'ଶବ୍ଦ ବନ୍ଦ କରନ୍ତୁ',
  'nav.unmute': 'ଶବ୍ଦ ଚାଲୁ କରନ୍ତୁ',
  'nav.toLight': 'ଲାଇଟ୍ ମୋଡ୍‌କୁ ଯାଆନ୍ତୁ',
  'nav.toDark': 'ଡାର୍କ ମୋଡ୍‌କୁ ଯାଆନ୍ତୁ',

  'hero.altName': 'ତନ୍ମୟ',
  'hero.updated': 'ଶେଷ ଅପଡେଟ୍: 13 ଜୁଲାଇ 2026',
  'hero.learning': 'ବର୍ତ୍ତମାନ ଶିଖୁଛି',

  'about.p1': 'ମୁଁ ସାଇବର ସିକ୍ୟୁରିଟିରେ ଗଭୀର ଆଗ୍ରହୀ, ଏବଂ ସିଷ୍ଟମ୍ କିପରି ଭାଙ୍ଗେ — ଆଉ ଭାଙ୍ଗିବା ପୂର୍ବରୁ ସେଗୁଡ଼ିକୁ କିପରି ସୁରକ୍ଷିତ କରାଯିବ, ତାହା ବୁଝିବା ଉପରେ ଧ୍ୟାନ ଦିଏ। ମୋର ଅଧିକାଂଶ କାମ ଆପ୍ଲିକେସନ୍ ସିକ୍ୟୁରିଟି, ନେଟୱର୍କ ସିକ୍ୟୁରିଟି ଏବଂ Linux ସିଷ୍ଟମ୍ ଚାରିପାଖରେ ଘୂରେ, ଯେଉଁଠି ମୁଁ ପ୍ରକୃତ ଦୁର୍ବଳତା (vulnerabilities) ଖୋଜିବା ଏବଂ ସେଗୁଡ଼ିକୁ ଚିହ୍ନଟ ଓ ସଂଶୋଧନ କରିବାରେ ସାହାଯ୍ୟ କରୁଥିବା ଟୁଲ୍ ତିଆରି କରିବାରେ ମନୋନିବେଶ କରେ। ମୋର ବିଶ୍ୱାସ, ସିକ୍ୟୁରିଟି ଶିଖିବାର ସର୍ବୋତ୍ତମ ଉପାୟ ହେଉଛି ନିଜେ କରି ଶିଖିବା: ଜାଣିଶୁଣି ଦୁର୍ବଳ କରାଯାଇଥିବା ସିଷ୍ଟମ୍ ଉପରେ ଆକ୍ରମଣ କରିବା, ପ୍ରକୃତ କନଫିଗରେସନ୍ ଯାଞ୍ଚ କରିବା ଏବଂ ନିଜର ଟୁଲ୍ ଆରମ୍ଭରୁ ତିଆରି କରିବା। ମୋର ପ୍ରୋଜେକ୍ଟଗୁଡ଼ିକ ଆପଣ ଏଠାରେ ଦେଖିପାରିବେ:',
  'about.p2': 'ମୁଁ OWASP API Security Top 10 କୁ ଗଭୀର ଭାବରେ ବୁଝିବାରେ ସମୟ ଦେଇଛି — JWT ଆକ୍ରମଣ, BOLA/IDOR, BFLA, ମାସ୍ ଆସାଇନମେଣ୍ଟ, ଇଞ୍ଜେକ୍ସନ୍ ତ୍ରୁଟି, ବିଜନେସ୍ ଲଜିକ୍ ଦୁରୁପଯୋଗ, GraphQL ଦୁରୁପଯୋଗ ଏବଂ SSRF — ଏବଂ ନିଜେ ତିଆରି କରିଥିବା ଏକ ଦୁର୍ବଳ API ଉପରେ ଏକ୍ସପ୍ଲଏଟେସନ୍ ଓ ପ୍ରତିକାର (mitigation) ଉଭୟର ଅଭ୍ୟାସ କରିଛି। ଏହା ସହିତ PortSwigger ର Web Security Academy ଏବଂ TryHackMe ଓ Hack The Box ର ରୁମ୍ ମଧ୍ୟ ସମ୍ପୂର୍ଣ୍ଣ କରିଛି, ଆଉ ୱେବ୍ ସିକ୍ୟୁରିଟିର ମୌଳିକ ବିଷୟରେ କୋର୍ସୱର୍କ ମଧ୍ୟ କରିଛି।',
  'about.p3': 'ମୁଁ ଅନେକ ପ୍ରକାରର ପ୍ରୋଜେକ୍ଟ ତିଆରି କରିଛି — SOC ଆନାଲିଷ୍ଟମାନଙ୍କୁ ଅନଧିକାର ପ୍ରବେଶ ଆଲର୍ଟ ବାଛିବାରେ ସାହାଯ୍ୟ କରୁଥିବା ଏକ Explainable AI ସିଷ୍ଟମ୍ ଠାରୁ, ଭୁଲ କନଫିଗରେସନ୍ ଧରୁଥିବା Linux ସିକ୍ୟୁରିଟି ଅଡିଟ୍ ସ୍କାନର୍ ପର୍ଯ୍ୟନ୍ତ, ଏବଂ ହୋଷ୍ଟ ଓ ସର୍ଭିସ୍ ଖୋଜୁଥିବା Python-ଆଧାରିତ ନେଟୱର୍କ ଭଲନେରାବିଲିଟି ସ୍କାନର୍ ପର୍ଯ୍ୟନ୍ତ। ମୁଁ Burp Suite, Wireshark ଓ Nmap ଭଳି ଟୁଲ୍ ସବୁବେଳେ ଚେଷ୍ଟା କରି ଦେଖେ, ଏବଂ ମୋର ଆଗ୍ରହ କେବଳ ଆକ୍ରମଣ କିପରି କାମ କରେ ତାହା ବୁଝିବାରେ ନୁହେଁ, ବରଂ ବିପଦ ବିଷୟରେ କିପରି ଯୁକ୍ତି କରାଯିବ ଓ ଫଳାଫଳ କିପରି ସ୍ପଷ୍ଟ ଭାବରେ ଜଣାଯିବ ତାହାରେ ମଧ୍ୟ।',
  'about.p4': 'ବର୍ତ୍ତମାନ ମୁଁ ସାଇବର ସିକ୍ୟୁରିଟିରେ ଇଣ୍ଟର୍ନସିପ୍ ଓ ସୁଯୋଗ ଖୋଜୁଛି — ଆପ୍ଲିକେସନ୍ ସିକ୍ୟୁରିଟି, SOC/ଆନାଲିଷ୍ଟ କାମ କିମ୍ବା ପେନେଟ୍ରେସନ୍ ଟେଷ୍ଟିଂ — ଯେଉଁଠି ମୁଁ ଅବଦାନ ଦେଇପାରିବି, ଅଭିଜ୍ଞ ବିଶେଷଜ୍ଞମାନଙ୍କ ଠାରୁ ଶିଖିପାରିବି ଏବଂ ଅର୍ଥପୂର୍ଣ୍ଣ, ହାତେକଲମେ ପ୍ରୋଜେକ୍ଟ ତିଆରି କରିବା ଜାରି ରଖିପାରିବି। ଯଦି ଆପଣ କିଛି ଆକର୍ଷଣୀୟ ଉପରେ କାମ କରୁଛନ୍ତି — କିମ୍ବା କେବଳ ସିକ୍ୟୁରିଟି ବିଷୟରେ କଥା ହେବାକୁ ଚାହୁଁଛନ୍ତି — ତେବେ ଅସଙ୍କୋଚରେ ଯୋଗାଯୋଗ କରନ୍ତୁ:',
  'about.p4End': '।',

  'stats.repos': 'ରେପୋ',
  'stats.commits': 'କମିଟ୍',
  'stats.languages': 'ଭାଷା',
  'stats.live': 'ଲାଇଭ୍',
  'resume': 'ରିଜ୍ୟୁମ୍',

  'works.title': 'କାମ',
  'works.sub': 'ଦେଖାଇବା ପାଇଁ କିଛି ପ୍ରୋଜେକ୍ଟ।',
  'works.portfolio': 'ପୋର୍ଟଫୋଲିଓ (ବର୍ତ୍ତମାନର)',
  'works.dateflyx': 'DateFlyx (ଏକ କାଫେର ୱେବସାଇଟ୍)',
  'works.scanner': 'ନେଟୱର୍କ ଭଲନେରାବିଲିଟି ସ୍କାନର୍',

  'writeups.title': 'ରାଇଟଅପ୍',
  'writeups.sub': 'ମୁଁ ସମାଧାନ କରିଥିବା ରୁମ୍ ଓ ଚ୍ୟାଲେଞ୍ଜ।',
  'writeups.pageSub': 'ମୁଁ ସମାଧାନ କରିଥିବା ରୁମ୍ ଓ ଚ୍ୟାଲେଞ୍ଜ, ଏବଂ ସେଥିରୁ ମୁଁ ଯାହା ଶିଖିଲି।',
  'writeups.viewAll': 'ସମସ୍ତ {n} ରାଇଟଅପ୍ ଦେଖନ୍ତୁ →',
  'writeups.all': 'ସମସ୍ତ',
  'writeups.empty': 'ଏଠାରେ ଏପର୍ଯ୍ୟନ୍ତ କିଛି ନାହିଁ।',
  'writeups.back': '← ସମସ୍ତ ରାଇଟଅପ୍',
  'writeups.notFound': 'ରାଇଟଅପ୍ ମିଳିଲା ନାହିଁ।',

  'off.title': 'ସ୍କ୍ରିନ୍ ବାହାରେ',
  'avatar.drag': 'ମୋତେ ଟାଣ',

  'footer.prefix': 'ଭାରତରେ ',
  'footer.suffix': '',
  'footer.text': 'ଏହା ହେଉଛି ମୋର **ଅଫିସ୍**। ମୋ ବିଷୟରେ ସମସ୍ତ **ବିବରଣୀ** ଆପଣ ଏଠାରେ ପାଇବେ।',
  'footer.text2': 'ତଳେ ଥିବା ସମସ୍ତ ସୋସିଆଲ୍ ମିଡିଆ ମାଧ୍ୟମରେ ଯୋଗାଯୋଗ କରନ୍ତୁ।',

  'tag.site': 'ଏହି ସାଇଟ୍',
  'tag.web': 'ୱେବ୍',
  'tag.security': 'ସିକ୍ୟୁରିଟି ଟୁଲ୍',
  'works.portfolio.b1': 'ୱେବ୍‌ରେ ମୋର ଘର — ପ୍ରୋଜେକ୍ଟ, ରାଇଟଅପ୍ ଓ ଯୋଗାଯୋଗ, ସବୁ ଗୋଟିଏ ସ୍ଥାନରେ।',
  'works.portfolio.b2': 'ଲାଇଟ୍ ଓ ଡାର୍କ ଥିମ୍, ସାଉଣ୍ଡ୍ ଟୋଗଲ୍ ଏବଂ ତିନୋଟି ଭାଷା।',
  'works.dateflyx.b1': 'ଏକ କାଫେ ପାଇଁ ତିଆରି ୱେବସାଇଟ୍।',
  'works.dateflyx.b2': 'Vercel ରେ ଡିପ୍ଲୟ କରାଯାଇଛି।',
  'works.scanner.b1': 'ହୋଷ୍ଟ ଓ ସର୍ଭିସ୍ ଖୋଜୁଥିବା Python-ଆଧାରିତ ସ୍କାନର୍।',
  'works.scanner.b2': 'ସୋର୍ସ କୋଡ୍ GitHub ରେ ଅଛି।',
  'writeups.soon': 'ପ୍ରଥମ ରାଇଟଅପ୍ ଶୀଘ୍ର ଆସୁଛି।',

  'chat.label': 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
  'chat.q': 'ଆପଣଙ୍କ କାମ ବହୁତ ଭଲ — ମୁଁ ଆପଣଙ୍କ ସହ କିପରି ଯୋଗାଯୋଗ କରିବି?',
  'chat.a1': 'ଧନ୍ୟବାଦ! ସବୁଠୁ ଶୀଘ୍ର ଉପାୟ ହେଉଛି {link}',
  'chat.a2': 'ଆପଣ ମୋତେ {link} ରେ ଇମେଲ୍ ମଧ୍ୟ କରିପାରିବେ — ମୁଁ ଯଥାଶୀଘ୍ର ଉତ୍ତର ଦେବି',
  'chat.thanks': 'ଭଲ, ଧନ୍ୟବାଦ!',
  'chat.bye': 'ଯେକୌଣସି ସମୟରେ। ମୋର ସମସ୍ତ ଲିଙ୍କ୍ ଠିକ୍ ତଳେ ଅଛି',
  'chat.quote': 'ଜାଣ ଏହା କିପରି ଭାଙ୍ଗେ। ତା\'ପରେ ଏହାକୁ ଭାଙ୍ଗିବା ଆହୁରି କଠିନ କର।',
  'chat.quoteBy': '— ତନ୍ମୟ',

  'about.p2b': 'ଆଜିକାଲି ପେନେଟ୍ରେସନ୍ ଟେଷ୍ଟିଂ ପ୍ରତି ମୋର ଆଗ୍ରହ ଆହୁରି ବଢ଼ିଛି। ମୁଁ TryHackMe ର Junior Penetration Tester ପାଥ୍ ସମ୍ପୂର୍ଣ୍ଣ କରିବାକୁ ଲକ୍ଷ୍ୟ ରଖିଥିଲି ଏବଂ ବର୍ତ୍ତମାନ ପ୍ରାୟ ଶେଷ କରିସାରିଛି — ଏହା ପ୍ରକୃତ ପେନଟେଷ୍ଟ କିପରି ହୁଏ ସେ ବିଷୟରେ ମୋତେ ଏକ ବ୍ୟାବହାରିକ ଓ କ୍ରମବଦ୍ଧ ଭିତ୍ତି ଗଢ଼ିବାରେ ସାହାଯ୍ୟ କରୁଛି, ଏବଂ ଯାହା ଶିଖୁଛି ତାହା ତଳେ ରାଇଟଅପ୍ ଭାବେ ଲିପିବଦ୍ଧ କରିବାକୁ ଯୋଜନା ଅଛି।',

  'certs.title': 'ପ୍ରମାଣପତ୍ର',
  'certs.sub': 'ସମ୍ପୂର୍ଣ୍ଣ କରିଥିବା କୋର୍ସ ଓ ପାଥ୍।',
  'certs.soon1': 'ଶୀଘ୍ର ଆସୁଛି',
  'certs.soon2': 'THM ଜୁନିଅର୍ ପେନେଟ୍ରେସନ୍ ଟେଷ୍ଟର୍ ପାଥ୍ — ପ୍ରାୟ ଶେଷ',
};

export const translations = { en, hi, or };
export const DEFAULT_LANG = 'en';

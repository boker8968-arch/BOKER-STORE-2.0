# BOKER STORE — Bank APK distribution authorization register

## Purpose
Obtain bank-issued Android APK files and explicit written permission for BOKER STORE to host and distribute them directly. A Google Play listing, a developer's public APK mirror, or a page saying "download" is not by itself permission to mirror the binary.

## Request required from each bank
1. Current production APK supplied by the bank or its authorized developer through an official channel.
2. Written authorization naming **BOKER STORE / BOKER PHARMA – IT Department** as an authorized third-party distributor, and explicitly allowing hosting, caching, and direct public downloads from the BOKER STORE domain/CDN.
3. Confirmation of package name, version code/name, supported Android ABIs, minimum Android version, signing-certificate SHA-256, and official release date.
4. Confirmation that updates and emergency withdrawal notices will be provided to BOKER STORE.
5. Brand/icon/description usage approval, if required.

## Bank contacts and initial source review
| App | Institution | Contact channel | Official source | Initial status |
|---|---|---|---|---|
| Bankak | Bank of Khartoum | info@bok.sd | https://bankofkhartoum.com/sudan/digital/bankak/bankak-account | Special restriction: bank security guidance says use Google Store/iOS Store only. Do not mirror unless the bank gives a written exception. |
| Fawry SD | Faisal Islamic Bank | info@fib-sd.com | https://fib-sd.com/ar/services/23 | Official page advertises a download link; verify target ownership and request redistribution permission. |
| O-Cash | Omdurman National Bank | info@onb.com.sd | https://www.onb-sd.com/index/EServices/MobileBanking | Official page mentions Google Play and a direct link; verify the actual destination and obtain written permission. |
| Al Baraka SD | Al Baraka Bank Sudan | info@albaraka.com.sd | https://www.albaraka.com.sd/ | Official page currently points to Google Play; request APK and permission. |
| Hala Plus | National Bank of Sudan | marketing@nbs.sd (verify) | https://nbs.sd/ | Contact requires confirmation; request official APK and permission. |
| Watani | Workers National Bank | marketing@wnb-sd.com (verify) | https://www.wnb-sd.com/ | Contact requires confirmation; request official APK and permission. |
| AMIN Plus | Sudanese Islamic Bank | info@sib.sd | https://sib.sd/ar/Contact | Official site links to Play/App Store; request APK and permission. |
| Edikhark | Savings and Social Development Bank | omda@ssdbank.com (verify); ssdbank.sudan@gmail.com | https://ssdbank.com/ | Request bank-issued APK and written permission. |

## Publication gate
An app remains `pending` in `downloads.json` until all of the following are recorded: written permission evidence, official APK provenance, package/version metadata, file size/MIME, SHA-256, signing-certificate SHA-256, malware scan result, and reviewer approval. Do not activate a download URL before then.

## Security note
Banking APKs are high-risk software. Never use APK aggregator/mirror sites, never re-sign or modify the bank's package, and never publish a binary solely because it can be downloaded publicly.

## Outreach status
No email has been sent as part of this repository change. The contact details above are a preparation list and should be verified against the bank's current official contact directory before sending.

## Ready-to-send Arabic request

**الموضوع: طلب تزويدنا بملف APK رسمي والتصريح بتوزيعه عبر BOKER STORE**

السادة / إدارة البنك المحترمين،

تحية طيبة،

نحن قسم تقنية المعلومات – BOKER PHARMA، نعمل على تطوير **BOKER STORE**، وهو متجر تطبيقات سوداني يهدف إلى إتاحة التطبيقات للمستخدمين عبر تنزيل مباشر وموثوق.

نرجو التكرم بإفادتنا بإمكانية اعتماد BOKER STORE قناة توزيع إضافية لتطبيقكم المصرفي على Android، وتزويدنا بالآتي:

1. ملف APK الرسمي الحالي من مصدر تابع للبنك أو المطور المعتمد.
2. موافقة مكتوبة وصريحة تسمح لـ BOKER STORE باستضافة الملف وإتاحته للتنزيل العام المباشر، بما في ذلك تحديثاته اللاحقة.
3. اسم الحزمة، رقم واسم الإصدار، المعماريات المدعومة، الحد الأدنى لإصدار Android، وبصمة شهادة التوقيع SHA-256.
4. آلية إخطارنا بالتحديثات أو إيقاف إصدار عند وجود ثغرة أو مشكلة أمنية.
5. إرشادات استخدام اسم البنك وشعاره وأيقونة التطبيق ووصفه داخل المتجر.

نؤكد أننا لن ننشر أي ملف قبل استلام موافقتكم والتحقق من مصدره وتوقيعه وسلامته. وإذا كانت سياسة البنك تشترط حصر التنزيل في متاجر محددة، نرجو توضيح ذلك حتى نلتزم بتوجيهاتكم.

وتفضلوا بقبول فائق الاحترام،

**BOKER PHARMA – قسم تقنية المعلومات**
الهاتف: +249124334447
البريد: mohanned.shams.aldin@gmail.com

## English request

**Subject: Request for an Official Android APK and Written Redistribution Authorization — BOKER STORE**

Dear Digital Banking / IT Team,

BOKER PHARMA – IT Department is developing BOKER STORE, a Sudanese application marketplace that provides trusted direct downloads to users.

We request your approval to list and distribute your Android banking application through BOKER STORE. If approved, please provide: (1) the current official APK from a bank-controlled or authorized developer source; (2) explicit written permission for BOKER STORE to host and publicly distribute the APK and subsequent updates; (3) package name, version code/name, supported ABIs, minimum Android version and signing-certificate SHA-256; (4) a process for security notices, updates and emergency takedowns; and (5) applicable brand and icon usage guidelines.

We will not publish any binary before receiving authorization and verifying its provenance, signature and integrity. If your policy requires distribution exclusively through designated app stores, please confirm this restriction.

Sincerely,
**BOKER PHARMA – IT Department**
Phone: +249124334447
Email: mohanned.shams.aldin@gmail.com

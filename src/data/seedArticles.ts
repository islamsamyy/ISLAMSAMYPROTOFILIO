export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  title_ar?: string;
  category: 'Architecture' | 'Data Engineering' | 'Machine Learning' | 'Performance';
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  excerpt_ar?: string;
  content: string;
  content_ar?: string;
  tags: string[];
  featured: boolean;
}

export const initialArticles: ArticleItem[] = [
  {
    id: 'art-wirecut-os-operations-research',
    slug: 'wirecut-os-marble-granite-erp-operations-research',
    title: 'WireCut OS: Operations Research, 28-Channel PLC Telemetry & Costing ERP for Marble & Granite Factories',
    title_ar: 'نظام WireCut OS: بحوث العمليات وبيانات الـ PLC لإدارة وتحسين أداء مصانع الرخام والجرانيت',
    category: 'Architecture',
    readTime: '10 min read',
    date: 'Nov 2026',
    author: 'Islam Samy',
    excerpt: 'Explore the WireCut OS Operations Research ERP blueprint for multi-wire diamond saws: 28-channel PLC telemetry, unit costing, and modeled ROI models.',
    excerpt_ar: 'عرض فني ومالي لنظام WireCut OS المصمم لمناشير السلك الماسي: تطبيق بحوث العمليات، مراقبة 28 قناة حساس PLC، ضبط التكاليف، ونماذج العائد الاستثماري.',
    content: `> **Transparency Note (Architecture Blueprint & Modeled Benchmark):** Financial ROI figures (8x–20x), diamond wire savings (8%–15%), and uptime recovery (+10%–15%) below represent **modeled operational benchmarks** calculated for a standard multi-wire diamond saw producing 1,500–2,500 m²/month. Actual plant-specific figures are audited and calibrated during the 48-hour diagnostic baseline.

## 1. Executive Summary: Why WireCut OS Instead of Generic Accounting or Dashboards?
Most marble and granite factories rely on paper shift logs or fragmented Excel sheets that record what happened "after the fact"—leading to eroded profit margins through diamond wire waste, silent machine micro-stops, catastrophic breakdowns, and mispriced stone types.

**WireCut OS** is an integrated industrial operations and analytics platform (**MES + PLC Telemetry Historian + Costing ERP**) engineered specifically for **Multi-Wire Diamond Saws**. Built on **Operations Research (OR)** methodologies, it transforms raw machine and operator telemetry into real-time operational and financial decisions that reduce variable costs and expand effective plant throughput.

---

## 2. Scientific Foundation: How WireCut OS Applies Operations Research (OR)

Operations Research applies **mathematical modeling and operational data analytics** to achieve optimal utilization of constrained factory resources (machine hours, diamond wire, electrical power, and skilled labor). WireCut OS operationalizes OR across 4 core pillars:

1. **Time-Motion & Bottleneck Decomposition:**
   - Rather than just tracking block start and end times, WireCut OS decomposes total \`Elapsed Time\` from PLC sensor streams into:
   - **Active Cutting Minutes** vs. **Retraction Minutes**
   - **In-Operation Stops** pinpointing the exact cutting depth (\`mm\`) at the moment of stoppage
   - **Downtime Gaps** automatically calculated between the end of one block and the start of the next
   - Computes **Active Cutting Efficiency %** and **Mean Time Between Stops (MTBS)** to isolate the #1 production bottleneck.

2. **Plan vs. Actual & Recipe Adherence Modeling:**
   - Ingests the PLC's programmed cutting plan (\`Planned Time\`, \`Max Slices\`, \`Planned Wire Cost\`, \`12-Slot Step Recipe\`) and compares it live against execution to calculate **Adherence %**, immediately flagging **Cutting Direction Changes** (\`A1→A2\` / \`A2→A1\`) or **Loop Mismatches**.

3. **Unit-Economics & Resource Optimization:**
   - Links geometric production formulas (\`L × W × H × 52 = Area m²\`) with diamond wire consumption (\`m/m²\`), energy intensity (\`kWh/m²\`), stone hardness coefficients, and labor overhead to compute the **true cost per m² and per slab** for every block and stone variety—preventing loss-making pricing and optimizing **Order Allocations**.

4. **Reliability & Preventive Maintenance Modeling:**
   - Time-series analysis across **28 PLC sensor channels** (motor temperatures \`°C\`, torque \`%\`, wire tension \`A1/A2 N\`, feed rate, and wire speed) paired with **Alert Rules** and **Roller Grooves 1..6** wear tracking to intervene before catastrophic failures.

---

## 3. End-to-End Plant Modules & Capabilities

### Production Monitoring & Paper-to-Machine Reconciliation
- **Multi-Source Ingestion:** Direct parsing of native PLC \`log.CSV\` files alongside operator Excel/CSV sheets (with automatic Arabic numeral \`٠-٩\` normalization and \`mm / cm / m\` unit conversion).
- **Telemetry Zoom Chart:** 60-second granularity interactive curve from block start to finish.
- **Block Ownership Separation:** Clean separation between factory-owned blocks and third-party contract cutting (\`Block Owner\`).
- **Live Jobs:** Real-time visibility across every active multi-wire saw from a single command deck.

### Diamond Wire & Roller Management (Largest Variable Cost)
- Tracks lifecycle performance across **First Use** and **Second Use** spools.
- Measures true wear rate (\`m/m²\`) and benchmarks diamond wire suppliers with objective telemetry instead of guesswork.
- Tracks cut surface area and job counts across **Roller Grooves 1..6** to ensure straight cuts and prevent premature wire snaps.

### Mechanical Health, Downtime & Energy Analytics
- **Machine Health:** Captures motor temperature and torque peaks to surface early overload anomalies.
- **Downtime & Stops Classification:** Categorizes stops (wire snap/weld, tension check, water/cooling, power outage, machine setup, operator inspection).
- **Energy Analytics:** Meter readings before/after every cut compute \`kWh/m²\` and electricity cost per stone type.

### Factory ERP, Governance & RBAC
- **Costing Engine:** Combines wire + energy + labor + overhead per job against expected selling price to reveal net block margin.
- **Inventory, Orders, Quality & Maintenance:** Storage locations, consumables ledger, customer order allocations, slab/table/roller quality checks, and hour-based preventive maintenance.
- **Data Quality, Immutable Raw Logs Archive & 5-Tier RBAC:** Automated anomaly scoring (\`%\`), non-deletable raw log archive, full before/after **Audit Log**, and **11 one-click CSV export suites**.

### Complete 20-Dashboard Functional Breakdown

| Operational Suite | Dashboards Included | Business Purpose & Decision Value |
| :--- | :--- | :--- |
| **Production (7)** | Executive Overview • Operations Registry • 60s Telemetry Zoom • Live Saw Jobs • Diamond Wires (1st/2nd Use) • Stones & Blocks • Operators & Shifts | Live visibility across every saw and block, objective diamond wire supplier benchmarking (\`m/m²\`), stone yield analysis, and transparent shift handoffs. |
| **Predictive Analytics (3)** | Machine Health (28 PLC Sensors) • Energy Analytics (\`kWh/m²\`) • Downtime & Stops | Early thermal, torque, and wire-tension alerts before catastrophic breakdowns, per-stone electricity costing, and root-cause stop classification. |
| **Factory ERP (4)** | Costing & Gross Margin Engine • Customer Orders & Quality • Inventory & Consumables • Preventive Maintenance | True unit-economics profit per m² and per slab, customer order allocations & slab quality logs, warehouse stock control, and hour-based preventive maintenance. |
| **Governance & Data (6)** | Multi-Source Upload • Immutable Raw Logs Archive • Data Quality Audit • 5-Tier Role Permissions (RBAC) • Complete Audit Log • Plant Settings | Seamless machine & operator file ingestion, tamper-proof archive, automated data quality scoring, strict role separation, and 11 one-click executive reports. |

---

## 4. ROI & Compounding Value Over Time

Assuming a single multi-wire diamond saw operating 22 days/month at **1,500 – 2,500 m²/month**:
- **8% – 15% Diamond Wire Savings:** Optimizing feed rate, tension, and supplier selection saves **15,000 – 35,000 EGP/month** in Egypt (**$500 – $1,200/month** in GCC).
- **10% – 15% Lost Uptime Recovery:** Cutting wait gaps and micro-stops adds **150 – 300 m²/month** of extra output with zero added rent or fixed payroll (**25,000 – 60,000 EGP/month** in Egypt, **$1,200 – $2,800/month** in GCC).
- **Catastrophic Failure Prevention:** Early motor torque/thermal or roller groove alerts prevent single-incident losses of **50,000 – 200,000 EGP**.

> **Bottom Line:** WireCut OS pays for its monthly subscription by optimizing just **1 to 2 blocks per month**, delivering **8x to 20x ROI** that compounds across Visibility (Month 1), Calibration (Months 2–3), Optimization (Months 4–6), and Institutional Memory (Month 6+).

---

## 5. Implementation Roadmap (3–4 Weeks)
1. **Week 1 (Analysis & Integration):** Ingest sample PLC/Excel logs, configure stone hardness & cost parameters, and provision 5-tier RBAC accounts.
2. **Week 2 (Launch & Training):** Backfill historical baseline data and train operators, accountants, and plant managers.
3. **Weeks 3–4 (Operational Review):** Deliver the first bottleneck, downtime gap, and true stone-costing report to capture immediate savings.

> **Free 48-Hour Diagnostic Offer:** Send the last 15 days of machine logs and receive a complimentary diagnostic report detailing lost downtime hours, active cutting efficiency %, and wire consumption variance before committing.`,
    content_ar: `> **ملاحظة شفافة (نموذج مرجعي وتقديرات قياسية — Modeled Benchmark):** أرقام العائد المالي (8–20 ضعفاً)، وتوفير السلك الماسي (8%–15%)، واستعادة ساعات التشغيل (+10%–15%) الواردة أدناه هي **نماذج قياسية محسوبة** لمنشار سلك ماسي يعمل بمعدل 1,500–2,500 متر مربع شهرياً، ويتم تدقيقها ومعايرتها على بيانات مصنعك الفعلية خلال التشخيص المجاني في 48 ساعة.

## 1. المقدمة التنفيذية: لماذا WireCut OS وليس مجرد برنامج حسابات أو داشبورد؟
أغلب المصانع تعتمد على تقارير ورقية أو ملفات إكسيل متفرقة تسجل ما حدث "بعد فوات الأوان"، مما يؤدي إلى تآكل هامش الربح في هدر السلك الماسي، والتوقفات الصامتة، والأعطال المفاجئة، وتسعير خاطئ لبعض أنواع الحجر.

**WireCut OS** هو منصة تشغيل وتحليل إنتاج (**MES + PLC Telemetry Historian + Costing ERP**) مصممة خصيصاً لـ **مناشير السلك الماسي متعدد الأسلاك (Multi-Wire Diamond Saws)**، ومبنية على منهجية **بحوث العمليات (Operations Research — OR)** لتحويل بيانات الماكينة والمشغلين إلى قرارات تشغيلية ومالية تقلل التكلفة وترفع الطاقة الإنتاجية الفعلية للمصنع.

---

## 2. القوة العلمية للنظام: كيف يطبق WireCut OS بحوث العمليات (Operations Research)؟

بحوث العمليات تعني استخدام **النمذجة الرياضية وتحليل البيانات التشغيلية** للوصول إلى أفضل استغلال للموارد المحدودة (وقت الماكينة، السلك الماسي، الكهرباء، والعمالة). يطبق النظام هذا المفهوم عملياً في 4 محاور داخل المصنع:

1. **تفكيك الزمن وكشف الاختناقات (\`Time-Motion & Bottleneck Decomposition\`):**
   - النظام لا يكتفي بمعرفة "متى بدأ البلوك ومتى انتهى"، بل يفكك الزمن الكلي للعملية (\`Elapsed Time\`) من بيانات حساسات الـ PLC إلى:
   - **زمن القطع الفعلي (\`Active Cutting Minutes\`)**
   - **زمن السحب والرجوع (\`Retraction Minutes\`)**
   - **التوقفات الدقيقة داخل العملية (\`In-Operation Stops\`)** مع تحديد عمق القطع (\`mm\`) لحظة التوقف.
   - **فجوات التوقف بين البلوكات (\`Downtime Gaps\`)** المحسوبة تلقائياً بين نهاية عملية وبداية التالية.
   - من خلال ذلك يحسب النظام **كفاءة القطع الفعلي (\`Active Cutting Efficiency %\`)** و**متوسط الوقت بين التوقفات (\`MTBS\`)** لتوجيه الإدارة نحو أكبر عنق زجاجة يلتهم ساعات الإنتاج.

2. **النمذجة المقارنة بين الخطة والواقع (\`Plan vs. Actual & Recipe Adherence\`):**
   - يقرأ النظام خطة الماكينة المبرمجة داخل الـ PLC (\`Planned Time\`, \`Max Slices\`, \`Planned Wire Cost\`, \`12-Slot Step Recipe\`) ويقارنها لحظياً بالتنفيذ الفعلي، ليحسب **نسبة الالتزام بالريسيبي (\`Adherence %\`)**، ويكشف فوراً أي **تغيير في اتجاه القطع (\`A1→A2\` / \`A2→A1\`)** أو **اختلاف في اللفات (\`Loop Mismatch\`)**.

3. **تحسين اقتصاديات الوحدة وتخصيص الموارد (\`Unit-Economics & Resource Optimization\`):**
   - يربط المعادلات الهندسية للإنتاج (\`L × W × H × 52 = Area m²\`) بمتغيرات استهلاك السلك الماسي (\`m/m²\`)، وكثافة الطاقة (\`kWh/m²\`)، ومعامل صلابة الحجر، وأجور التشغيل، للوصول إلى **التكلفة الحقيقية للمتر المربع ولللوح** لكل بلوك ولكل نوع رخام، مما يمنع التسعير العشوائي ويحسن تخصيص البلوكات لأوامر الشغل (\`Order Allocations\`).

4. **نمذجة الموثوقية والصيانة الوقائية (\`Reliability & Threshold Modeling\`):**
   - تحليل السلاسل الزمنية لـ **28 قناة حساس** (حرارة المواتير \`°C\`، عزم الدوران \`Torque %\`، شد السلك \`A1/A2 Tension N\`، سرعة التغذية وسرعة السلك) مع قواعد تنبيه (\`Alert Rules\`) وتآكل مجاري البكر (\`Roller Grooves 1..6\`) للتدخل قبل وقوع العطل الكارثي.

---

## 3. فوائد النظام الكاملة للمصنع (كيف يفيد المصنع في كل قسم؟)

### أولاً: مراقبة الإنتاج ومطابقة الورق بالماكينة
- **استيعاب كل مصادر البيانات:** قراءة مباشرة لملفات الـ PLC الأصلية (\`log.CSV\`)، بالإضافة لملفات الإكسيل/CSV الخاصة بالمشغلين (مع دعم تلقائي للأرقام العربية \`٠-٩\` ووحدات القياس المختلفة \`mm / cm / m\`)، أو الإدخال الرقمي المباشر.
- **تحليل مكبّر لكل عملية نشر:** رسم بياني تفاعلي (\`Telemetry Zoom Chart\`) يوضح أداء الماكينة كل 60 ثانية من بداية البلوك لنهايته.
- **فصل نشر المصنع عن نشر الغير (\`Block Owner\`):** تتبع دقيق للبلوكات المملوكة للمصنع مقابل بلوكات العملاء (أجرة النشر).
- **بث حالة التشغيل (\`Live Jobs\`):** متابعة العمليات الجارية حالياً وحالة كل منشار من لوحة واحدة.

### ثانياً: إدارة السلك الماسي والبكر (أكبر بند تكلفة متغيرة)
- تتبع عمر كل بكرة سلك ماسي في **الاستخدام الأول (\`First Use\`) والاستخدام الثاني (\`Second Use\`)**.
- قياس معدل التآكل الحقيقي (\`m/m²\`) ومقارنة أداء موردين السلك الماسي بالأرقام بدلاً من الانطباعات.
- تتبع المساحة المنشورة وعدد العمليات على **مجاري البكر الـ 6 (\`Roller Grooves 1..6\`)** لضمان استقامة القطع ومنع تلف السلك.

### ثالثاً: خفض الأعطال والطاقة والتوقفات
- **الصحة الميكانيكية (\`Machine Health\`):** رصد ذروة حرارة وعزم كل موتور واكتشاف أي أحمال زائدة مبكراً.
- **كشف أسباب التوقفات (\`Downtime & Stops\`):** تصنيف التوقفات (قطع/لحام سلك، فحص شد، مياه/تبريد، كهرباء، ضبط ماكينة، تفتيش مشغل) لمعرفة السبب رقم 1 في ضياع وقت الوردية.
- **مراقبة الطاقة (\`Energy Analytics\`):** قراءة العداد قبل وبعد كل عملية لحساب تكلفة واستهلاك الكهرباء لكل متر مربع (\`kWh/m²\`) حسب نوع الحجر.

### رابعاً: الإدارة المالية والمخازن وأوامر الشغل (Factory ERP)
- **محرك التكاليف والأرباح (\`Costing Engine\`):** حساب تكلفة السلك + الكهرباء + العمالة + المصاريف الإدارية لكل عملية وربطها بسعر البيع المتوقع لمعرفة صافي ربح كل بلوك.
- **المخازن (\`Inventory\`):** إدارة مواقع التخزين، أرصدة السلك الماسي والمستهلكات، وحركات الصرف والإضافة.
- **العملاء وأوامر الشغل والجودة (\`Orders & Quality\`):** تسجيل طلبات العملاء، ربط الألواح والبلوكات بها، وتسجيل فحص الجودة (استقامة القطع، حالة الطاولات، البكر، والسليكات).
- **الصيانة (\`Maintenance\`):** جدولة مهام الصيانة الوقائية والعلاجية المرتبطة بساعات التشغيل وتآكل البكر.

### خامساً: الحوكمة ومنع التلاعب والأخطاء
- **تدقيق جودة البيانات (\`Data Quality\`):** فحص آلي يكشف القيم الشاذة أو الناقصة ويعطي مؤشر جودة للبيانات (\`%\`).
- **الأرشيف غير القابل للحذف (\`Raw Logs Archive\`):** حفظ نسخة أصلية من كل ملف مرفوع مع إمكانية إعادة استيراده في أي وقت.
- **5 مستويات صلاحيات (\`RBAC\`) وسجل رقابة (\`Audit Log\`):** صلاحيات منفصلة للمدير، المشرف، المشغل، المحاسب، والمشاهد؛ مع تسجيل كل إضافة أو تعديل بالاسم والتوقيت والبيانات قبل وبعد التعديل، وتصدير **11 نوع تقرير CSV** بضغطة واحدة.

### سادساً: شرح تفصيلي لجميع لوحات التحكم (20 داشبورد متكاملة في نظام تشغيل مصانع القواطع الماس)

| المجموعة | اللوحات المتضمنة | الوظيفة العملية والقيمة للقرار |
| :--- | :--- | :--- |
| **الإنتاج (7 لوحات)** | النظرة التنفيذية • سجل العمليات • التحليل المكبّر كل 60 ثانية • المناشير الحية • بكر السلك الماسي (الاستخدام الأول والثاني) • أنواع الرخام والجرانيت • المشغلون والورديات | متابعة فورية لكل بلوك وكل منشار، مقارنة موردين السلك بالأرقام (\`m/m²\`)، وقياس كفاءة كل مشغل ووردية بدقة. |
| **التحليلات التنبؤية (3 لوحات)** | الصحة الميكانيكية (28 حساساً للماكينة) • تحليل الكهرباء (\`kWh/m²\`) • التوقفات وفجوات الانتظار | رصد حرارة وعزم المواتير وشد السلك قبل الأعطال الكارثية، وكشف السبب رقم 1 لضياع وقت الوردية تلقائياً. |
| **ERP المصنع (4 لوحات)** | محرك التكاليف والربحية • أوامر الشغل والجودة • المخازن والمستهلكات • الصيانة الوقائية | حساب التكلفة الحقيقية للمتر المربع واللوح، ربط البلوكات بطلبات العملاء، وضبط أرصدة السلك الماسي ومواعيد الصيانة. |
| **البيانات والحوكمة (6 لوحات)** | رفع ملفات الماكينة والإكسيل • الأرشيف غير القابل للحذف • مؤشر جودة البيانات • صلاحيات المستخدمين الخمس (RBAC) • سجل الرقابة • إعدادات المصنع | استيعاب آلي لملفات الماكينة والمشغلين، منع التلاعب أو الحذف الصامت، وتصدير 11 تقريراً مالياً وتشغيلياً بضغطة زر. |

---

## 4. العائد على الاستثمار... ولماذا "العائد على الاستمرار" يتضاعف؟

### أ. العائد المالي المباشر (ROI) على منشار السلك الواحد
بافتراض منشار سلك ماسي يعمل 22 يوماً شهرياً بمعدل إنتاج متوسط **1,500 – 2,500 m² / شهر**:
1. **توفير 8% – 15% من استهلاك السلك الماسي:** عبر ضبط التغذية والشد واختيار المورد الأنسب لكل نوع حجر ← وفر تقديري **15,000 – 35,000 ج.م / شهر** في مصر (أو **$500 – $1,200 / شهر** في الخليج).
2. **استعادة 10% – 15% من ساعات التشغيل الضائعة:** تقليل فجوات الانتظار والتوقفات داخل العملية يضيف **150 – 300 m² إنتاجاً إضافياً شهرياً** بدون زيادة في الإيجار أو الرواتب الثابتة ← زيادة صافي هامش **25,000 – 60,000 ج.م / شهر** في مصر (أو **$1,200 – $2,800 / شهر** في الخليج).
3. **تفادي الأعطال الكارثية وتصحيح تسعير الأحجار الخاسرة:** إنذار مبكر لارتفاع حرارة/عزم موتور أو تلف مجرى بكر يوفر خسائر قد تصل إلى **50,000 – 200,000 ج.م** في الواقعة الواحدة.

> **النتيجة:** النظام يغطي اشتراكه الشهري بالكامل من توفير **بلوك واحد إلى بلوكين شهرياً**، ويحقق للمصنع عائداً يتراوح بين **8 إلى 20 ضعف قيمة الاشتراك**.

### ب. العائد على الاستمرار (Compounding Value Over Time)
في **WireCut OS**، قيمة النظام لا تظل ثابتة، بل **تتضاعف كلما استمر المصنع في استخدامه**:

| المرحلة الزمنية | ما الذي يحدث داخل المصنع؟ | العائد المركّب من الاستمرار |
| :--- | :--- | :--- |
| **الشهر 1 (مرحلة الكشف — Visibility)** | تجميع بيانات الـ PLC والمشغلين في مكان واحد وتأسيس خط الأساس (\`Baseline\`). | كشف التوقفات المخفية، حصر استهلاك السلك الفعلي، ووقف أخطاء الإدخال الورقي. |
| **الأشهر 2 – 3 (مرحلة المعايرة — Calibration)** | توفر بيانات مقارنة بين أكثر من 30–60 بلوكاً، وبين عدة بكر سلك ومشغلين. | تحديد "أفضل وصفة قطع (Recipe)" لكل نوع حجر، كشف الموردين الأعلى كفاءة، وتعديل أسعار الأحجار ذات الهوامش الضعيفة. |
| **الأشهر 4 – 6 (مرحلة التحسين — Optimization)** | اكتمال دورة حياة بكرات السلك ومراقبة تآكل مجاري البكر عبر مئات الساعات. | تقليل التشتت (\`Variance\`) بين الورديات، توحيد سرعات القطع المثلى، ورفع نسبة استغلال الماكينات لأقصى حد مستقر. |
| **الشهر 6+ (الذاكرة المؤسسية — Institutional Memory)** | يصبح لدى المصنع قاعدة معرفة تاريخية موثقة لأداء الماكينات والأحجار والمشغلين. | تحول الإدارة من رد الفعل ("إصلاح بعد العطل") إلى الإدارة التنبؤية، وعدم تأثر المصنع بتغيير مشغل أو مدير وردية لأن "وصفة النجاح" موثقة بالأرقام. |

---

## 5. باقات التسعير (في مصر وخارج مصر)

يعتمد التسعير على عدد المناشير/الخطوط المربوطة بالنظام، ويشمل **رسوم تأسيس وتدريب تدفع مرة واحدة** + **اشتراك شهري أو سنوي**.

### أ. التسعير داخل مصر (بالجنيه المصري)
*(مناسب لمناطق شق التعبان، بدر، السادات، العاشر من رمضان، العين السخنة، والمنيا)*

| الباقة | النطاق المناسب | التأسيس والتدريب (مرة واحدة) | الاشتراك الشهري | الاشتراك السنوي (خصم شهرين) |
| :--- | :--- | :---: | :---: | :---: |
| **باقة البداية (Starter)** | منشار واحد (\`1 Saw\`) | **15,000 – 25,000 ج.م** | **4,500 – 6,500 ج.م** | **45,000 – 65,000 ج.م** |
| **باقة النمو (Full ERP)** (الأكثر طلباً) | من **2 إلى 4 مناشير** | **30,000 – 50,000 ج.م** | **8,500 – 13,000 ج.م** | **85,000 – 130,000 ج.م** |
| **باقة المجمعات (Enterprise)** | **5 مناشير فأكثر** / متعدد الفروع | **60,000 – 120,000 ج.م** | **18,000 – 30,000+ ج.م** | اتفاق سنوي خاص |

- **منشار إضافي:** 2,000 – 3,000 ج.م / شهر.
- **خيار التجربة الميدانية (Paid Pilot):** تشغيل فعلي لمدة 30 يوماً بـ **10,000 – 15,000 ج.م** (تُخصم بالكامل من رسوم التأسيس عند التعاقد).

### ب. التسعير خارج مصر (الخليج العربي والسوق الدولي)

| الباقة (الخليج والأردن) | النطاق المناسب | التأسيس والتدريب (مرة واحدة) | الاشتراك الشهري | الاشتراك السنوي |
| :--- | :--- | :---: | :---: | :---: |
| **Starter (1–2 Saws)** | مصنع متوسط | **$1,500 – $2,500** | **$350 – $500** | **$3,500 – $5,000** |
| **Growth / Full ERP (3–5 Saws)** | مصنع متكامل | **$3,500 – $6,000** | **$750 – $1,200** | **$7,500 – $12,000** |
| **Enterprise (6+ Saws)** | مجموعات صناعية | **$8,000 – $15,000+** | **$1,800 – $3,000+** | **$18,000 – $30,000+** |

- **السوق الدولي (تركيا، أوروبا، البرازيل، الهند):** تسعير بالماكينة (\`$250 – $450 / منشار / شهر\` بحد أدنى $500 شهرياً)، تخصيص قارئ بيانات ماكينات أخرى عن \`MWS-01\` (\`$3,000 – $8,000\`)، وخيار الترخيص الدائم على سيرفر المصنع (\`$15,000 – $35,000\` + 20% صيانة سنوية).

---

## 6. خطة التنفيذ والتسليم (خلال 3 إلى 4 أسابيع)
1. **الأسبوع الأول (التحليل والربط):** استلام عينات ملفات الـ PLC والإكسيل من المصنع، ضبط معاملات التكلفة (سعر الكهرباء، السلك، العمالة، وأنواع الحجر)، وتجهيز الحسابات والصلاحيات.
2. **الأسبوع الثاني (الإطلاق والتدريب):** رفع البيانات التاريخية لبناء الـ Baseline، وتدريب المشغلين والمحاسب ومدير الإنتاج عملياً.
3. **الأسبوع الثالث والرابع (المراجعة التشغيلية):** تسليم أول تقرير تحليل فجوات وتوقفات وتكلفة حجر فعلية لتحقيق أول موجة توفير مباشر للمصنع.

> **عرض تشخيصي مجاني خلال 48 ساعة:** أرسل لنا ملفات تشغيل آخر 15 يوماً من الماكينة، وسنستخرج لك خلال 48 ساعة تقريراً مجانياً يوضح: ساعات التوقف الضائعة، كفاءة القطع الفعلي، ونسبة انحراف استهلاك السلك قبل التعاقد.`,
    tags: ['WireCut OS', 'Operations Research', 'Industrial ERP', 'MES', 'PLC Telemetry', 'Marble & Granite'],
    featured: true
  },
  {
    id: 'art-custom-erp-lakehouse-opera',
    slug: 'zero-downtime-lakehouse-opera-pms',
    title: 'Building a Zero-Downtime Real-Time Lakehouse & Custom ERP Connectors for Hospitality Enterprises',
    title_ar: 'بناء مستودع بيانات لحظي بدون توقف وموصلات ERP مخصصة لمؤسسات الضيافة والفنادق',
    category: 'Data Engineering',
    readTime: '8 min read',
    date: 'Nov 2024',
    author: 'Islam Samy',
    excerpt: 'Architecture blueprint for zero-downtime CDC streaming from Oracle OPERA PMS into ClickHouse with modeled sub-250ms latency across hotel networks.',
    excerpt_ar: 'مخطط معماري لالتقاط تدفقات تغيير البيانات (CDC) من أنظمة Oracle OPERA PMS إلى ClickHouse بزمن استجابة أقل من 250 مللي ثانية لشبكات الفنادق.',
    content: `> **Architecture Blueprint / Modeled Benchmark:** The 14-property topology, 78% PMS load reduction, and 6.2% ADR lift below represent a **reference architecture benchmark** modeled from hospitality BI and OPERA PMS engineering engagements.

### The Challenge: Legacy Transactional Silos & ERP Lockouts
Hospitality enterprises operating on OPERA PMS often suffer from fragmented databases that lock away critical reservation and financial metrics. Querying production transaction tables for executive reports frequently leads to database lockouts and degraded check-in speeds.

### The Architecture: CDC + Kafka + ClickHouse Lakehouse
To bypass reporting locks entirely, we engineered a non-invasive Change Data Capture (CDC) pipeline:
1. **Debezium Connectors** monitor Oracle redo logs asynchronously without database overhead.
2. **Kafka Brokers** buffer transaction events into partitioned topics keyed by Property ID.
3. **ClickHouse Consumer Services** ingest micro-batches with high-density columnar compression.

\`\`\`sql
-- ClickHouse MergeTree Table for High-Concurrency RevPAR Queries
CREATE TABLE hotel_analytics.reservations_stream (
    property_id UInt32,
    booking_id String,
    check_in_date Date,
    check_out_date Date,
    adr_amount Decimal(10, 2),
    status LowCardinality(String),
    event_timestamp DateTime
) ENGINE = ReplacingMergeTree(event_timestamp)
ORDER BY (property_id, check_in_date, booking_id);
\`\`\`

### Production Results
- **Zero lockups:** Operational PMS load reduced by 78%.
- **Sub-second dashboards:** Financial rollups execute in under 180ms across 12M historical rows.
- **Immediate ROI:** Automated ADR yield recommendations captured an estimated 6.2% revenue lift.`,
    content_ar: `### التحدي الهندسي: عزل البيانات القديمة وتوقف قواعد بيانات ERP
تعاني مؤسسات الضيافة والفنادق التي تعمل بنظام OPERA PMS من قواعد بيانات مجزأة تحجب المؤشرات المالية الحيوية وحجوزات النزلاء. وغالباً ما يؤدي الاستعلام المباشر من جداول المعاملات الحية لإنشاء التقارير التنفيذية إلى إقفال قاعدة البيانات (Lockouts) وبطء إجراءات تسجيل الدخول للنزلاء.

### المعمارية المنفذة: تدفق CDC + وسطاء Kafka + مستودع ClickHouse
لتجاوز أقفال التقارير تماماً، قمنا بهندسة خط معالجة غير تدخلي لالتقاط تغييرات البيانات (CDC):
1. **موصلات Debezium:** مراقبة سجلات Oracle Redo بشكل غير متزامن دون أي حمل إضافي على قاعدة البيانات.
2. **وسطاء Kafka:** تخزين ومعالجة أحداث المعاملات في موضوعات مقسمة حسب معرف الفندق (Property ID).
3. **خدمات استهلاك ClickHouse:** استيعاب دفعات دقيقة بضغط عمودي فائق الكثافة.

\`\`\`sql
-- ClickHouse MergeTree Table for High-Concurrency RevPAR Queries
CREATE TABLE hotel_analytics.reservations_stream (
    property_id UInt32,
    booking_id String,
    check_in_date Date,
    check_out_date Date,
    adr_amount Decimal(10, 2),
    status LowCardinality(String),
    event_timestamp DateTime
) ENGINE = ReplacingMergeTree(event_timestamp)
ORDER BY (property_id, check_in_date, booking_id);
\`\`\`

### النتائج في بيئة الإنتاج الحية
- **انعدام أقفال النظام تماماً:** انخفض الحمل التشغيلي على نظام PMS بنسبة 78%.
- **لوحات قيادة لحظية فائقة السرعة:** تنفيذ التجميعات المالية في أقل من 180 مللي ثانية عبر 12 مليون سجل تاريخي.
- **عائد استثماري فوري:** توصيات آلية لمعدل السعر اليومي (ADR) حققت زيادة تقديرية في الإيرادات بنسبة 6.2%.`,
    tags: ['Custom ERP', 'Kafka', 'ClickHouse', 'OPERA PMS', 'CDC', 'Data Engineering'],
    featured: true
  },
  {
    id: 'art-autonomous-ai-agents-automation',
    slug: 'autonomous-ai-agents-workflow-automation',
    title: 'Architecting Autonomous Multi-Agent AI Systems for Enterprise Workflow Automation',
    title_ar: 'هندسة أنظمة وكلاء الذكاء الاصطناعي المستقلة لأتمتة مسارات العمل المؤسسية',
    category: 'Machine Learning',
    readTime: '7 min read',
    date: 'Oct 2024',
    author: 'Islam Samy',
    excerpt: 'How CrewAI, LangChain, and self-hosted n8n webhooks power autonomous multi-agent workflows modeled to cut repetitive operational overhead by 60%.',
    excerpt_ar: 'كيفية الجمع بين CrewAI وLangChain وتكاملات n8n المدارة ذاتياً لبناء شبكات وكلاء مستقلة تلغي 60% من الهدر التشغيلي اليدوي.',
    content: `### Beyond Chatbots: Autonomous Agent Systems in Production
Most enterprises struggle with single-prompt LLM scripts that hallucinate or fail silently on multi-step workflows. True operational ROI requires autonomous agent graphs with strict task specialization, memory checkpoints, and deterministic fallback loops.

### The 4-Tier Agent Architecture
1. **Triage & Classification Agent:** Evaluates inbound payloads (invoices, emails, webhooks) and maps them to deterministic intent classes.
2. **Context Retrieval Agent (RAG):** Queries an in-memory Redis vector store for enterprise operational policies and business constraints.
3. **Execution Agent:** Interacts with self-hosted n8n APIs to mutate database states and dispatch transactions.
4. **Validation & Audit Agent:** Verifies output schema integrity, computes cryptographic hashes, and notifies stakeholders via Slack.

### Production Results
- **60% Cost Reduction:** Automated over 120,000 monthly operational events without adding administrative headcount.
- **Sub-450ms Routing:** Average agent dispatch latency kept under half a second.
- **Zero Hallucination Leaks:** Multi-agent peer validation reduced data mutation errors to near zero.`,
    content_ar: `### ما وراء روبوتات الدردشة: أنظمة الوكلاء المستقلة في بيئة الإنتاج
تواجه معظم المؤسسات صعوبة مع سكربتات LLM البسيطة التي تهلوس أو تفشل بصمت في مسارات العمل متعددة المراحل. إن تحقيق العائد الاستثماري الحقيقي يتطلب شبكات وكلاء مستقلة ذات تخصص مهام صارم، ونقاط حفظ للذاكرة، وحلقات تصحيح حتمية.

### المعمارية الرباعية للوكلاء
1. **وكيل الفرز والتصنيف:** تقييم البيانات الواردة (الفواتير، رسائل البريد، الويب هوك) ومطابقتها مع نوايا محددة.
2. **وكيل استرجاع السياق (RAG):** الاستعلام من قاعدة متجهات Redis للسياسات التشغيلية للمؤسسة.
3. **وكيل التنفيذ:** التفاعل مع واجهات n8n لتعديل حالات قواعد البيانات وإرسال المعاملات.
4. **وكيل التدقيق والتحقق:** التحقق من سلامة المخرجات، وحساب التوقيع التشفيري، وإشعار المعنيين فوراً.

### النتائج في بيئة الإنتاج الحية
- **خفض التكاليف بنسبة 60%:** أتمتة أكثر من 120,000 عملية تشغيلية شهرية دون الحاجة لزيادة الكادر الإداري.
- **توجيه في أقل من 450 مللي ثانية:** استجابة وسرعة فائقة للوكلاء في توجيه المهام.
- **انعدام أخطاء الهلوسة:** خفض أخطاء تعديل البيانات إلى الصفر تقريباً بفضل المراجعة التبادلية بين الوكلاء.`,
    tags: ['AI Agents', 'CrewAI', 'LangChain', 'n8n', 'Python', 'Workflow Automation'],
    featured: true
  },
  {
    id: 'art-manufacturing-erp-architecture',
    slug: 'custom-manufacturing-erp-architecture',
    title: 'Designing Custom Manufacturing ERP Systems: From Paper Manifests to Sub-Second Telemetry',
    title_ar: 'تصميم أنظمة ERP مخصصة للصناعة: من السجلات الورقية إلى القياسات اللحظية',
    category: 'Architecture',
    readTime: '9 min read',
    date: 'Sep 2024',
    author: 'Islam Samy',
    excerpt: 'Lessons from designing a custom PostgreSQL and Next.js manufacturing ERP with multi-stage BOM modeling, barcode telemetry, and scrap reduction.',
    excerpt_ar: 'أهم الدروس المستفادة من تصميم نظام ERP صناعي مخصص باستخدام Next.js وPostgreSQL: نمذجة قوائم المواد BOM، وقراءات الباركود اللحظية، وخفض الهدر الصناعي.',
    content: `### Why Generic Off-The-Shelf ERPs Fail Industrial Plants
Commercial ERP behemoths often cost hundreds of thousands of dollars, demand painful multi-year implementations, and force unique factory shop floors into rigid generic molds. A tailored modular ERP solves this by mirroring exact physical manufacturing stages.

### Core Architectural Pillars
1. **Multi-Stage BOM Relational Schema:** Modeling yarn, weaving, and dye stages with dynamic loss coefficients in PostgreSQL.
2. **Low-Latency Shop-Floor UI:** Next.js 15 App Router delivering lightning-fast touch interfaces on ruggedized industrial tablets.
3. **Automated Barcode & n8n Reorder Daemons:** Immediate atomic decrements prevent inventory reconciliation discrepancies before shifts end.
4. **Live Executive Cockpits:** Real-time Power BI scorecards translating plant-floor telemetry into immediate executive profit metrics.

### Production Results
- **75% Reconciliation Discrepancy Reduction:** Physical inventory audits matched digital ledgers within 0.6% tolerance.
- **$18,500 Annual Savings:** Stopped emergency material orders and undiscovered scrap loss.`,
    content_ar: `### لماذا تفشل أنظمة ERP التجارية الجاهزة في المنشآت الصناعية
تكلف أنظمة ERP التجارية العملاقة مئات الآلاف من الدولارات وتتطلب سنوات من التطبيق المعقد، وتجبر صالات الإنتاج الصناعية الفريدة على قوالب جامدة لا تناسبها. نظام الـ ERP المعياري المخصص يحل هذه المعضلة عبر محاكاة مراحل التصنيع الواقعية بدقة.

### الركائز المعمارية الأساسية
1. **مخطط علائقي متعدد المراحل لقوائم المواد (BOM):** نمذجة مراحل الغزل والنسيج والصباغة مع معاملات الفاقد الديناميكية في PostgreSQL.
2. **واجهة استخدام فائقة السرعة لصالة المصنع:** Next.js 15 App Router يقدم واجهات لمس فورية للأجهزة اللوحية الصناعية.
3. **أتمتة الباركود ومهام إعادة الطلب عبر n8n:** خصم ذري فوري يمنع فروقات الجرد قبل انتهاء ورديات العمل.
4. **لوحات قيادة تنفيذية حية:** تقارير Power BI فورية تترجم قياسات خط الإنتاج إلى أرقام أرباح مباشرة لصناع القرار.

### النتائج في بيئة الإنتاج الحية
- **خفض فروقات الجرد بنسبة 75%:** تطابقت عمليات الجرد الفعلي مع الدفاتر الرقمية بنسبة خطأ أقل من 0.6%.
- **توفير سنوي قدره 18,500 دولار:** إيقاف طلبات المواد الطارئة واكتشاف الهدر غير المسجل.`,
    tags: ['Custom ERP', 'PostgreSQL', 'Next.js 15', 'Full-Stack Web', 'Manufacturing', 'BI'],
    featured: true
  },
  {
    id: 'art-n8n-rag-company-brain',
    slug: 'n8n-rag-company-brain-supabase-postgres',
    title: 'How to Build a Production RAG Company Brain with n8n, Supabase pgvector & PostgreSQL',
    title_ar: 'كيفية بناء عقل رقمي للشركة (RAG) باستخدام n8n وSupabase pgvector وPostgreSQL',
    category: 'Machine Learning',
    readTime: '9 min read',
    date: 'Dec 2026',
    author: 'Islam Samy',
    excerpt: 'Learn how to build a private RAG company brain using n8n, Google Drive, Supabase pgvector, and PostgreSQL memory with OpenAI or local Ollama.',
    excerpt_ar: 'بناء مساعد معرفي خاص للشركة باستخدام n8n وGoogle Drive وSupabase pgvector وذاكرة PostgreSQL مع OpenAI أو نماذج Ollama المحلية.',
    content: `## Why Most Internal AI Chatbots Fail in Production

Many teams start building an internal AI assistant by uploading a few PDFs into a hosted chat tool. Within two weeks, the system breaks down for three predictable reasons:

1. **Stale knowledge:** Policies, pricing sheets, and SOPs change in Google Drive, but nobody re-uploads them to the chatbot.
2. **No persistent conversation memory:** Every follow-up question resets context, forcing employees to repeat background details.
3. **Vendor lock-in and data privacy friction:** Sensitive internal documents are sent to third-party SaaS tools with rigid per-seat pricing.

A production **Retrieval-Augmented Generation (RAG)** system solves this by separating **document storage**, **vector retrieval**, **conversation memory**, and **LLM orchestration**. In the open-source Nexalytix Company Brain architecture, this entire pipeline runs on **n8n**, **Supabase pgvector**, and **PostgreSQL**.

---

## Step-by-Step n8n Workflow Breakdown

### 1. Automated Document Sync & Chunking Strategy
Instead of manual uploads, an n8n trigger watches a designated Google Drive folder for created or modified files:

- **Supported formats:** PDFs, Google Docs, Markdown, and plain text files.
- **Text extraction & splitting:** Documents are parsed and split into overlapping chunks (800–1,000 tokens with 150–200 token overlap) so headings and surrounding context stay intact.
- **Metadata tagging:** Each chunk stores \`file_id\`, \`file_name\`, \`updated_at\`, and \`department\` metadata. When a file is updated, old vectors matching that \`file_id\` are replaced so the assistant never cites outdated policies.

### 2. Vector Search Configuration in Supabase (\`pgvector\`)
Supabase provides managed PostgreSQL with the \`pgvector\` extension enabled out of the box. Rather than paying for a separate vector database, your embeddings live alongside your operational tables:

- Store document chunks in a \`documents\` table with \`content\`, \`metadata\` (JSONB), and \`embedding\` (\`vector(1536)\` for OpenAI \`text-embedding-3-small\`, or matching dimensions for local embedding models).
- Create an \`HNSW\` index on the \`embedding\` column for fast approximate nearest-neighbor retrieval.
- Use metadata filters (for example, \`department = 'HR'\` or \`language = 'ar'\`) before similarity ranking to prevent cross-department noise.

### 3. Persistent Chat Memory with PostgreSQL
Stateless RAG retrieves chunks well, but fails on multi-turn follow-ups like *"Summarize the second point for a client email."* Connecting n8n's **Postgres Chat Memory** node keyed by \`session_id\` (such as Slack thread ID, WhatsApp number, or internal portal user ID) preserves turn-by-turn context across sessions without bloating the prompt.

---

## Choosing Between OpenAI and Self-Hosted Ollama

One major advantage of orchestrating RAG in n8n is model portability. You can swap LLM providers without rebuilding your database:

| Criteria | OpenAI API | Self-Hosted Ollama |
| :--- | :--- | :--- |
| **Data Residency** | Leaves infrastructure via API | 100% on-premise / private VPS |
| **Arabic & Complex Reasoning** | Strong out of the box | Depends on model size (e.g., Llama 3 / Qwen) |
| **Cost Structure** | Pay per token | Fixed GPU/VPS infrastructure cost |
| **Best Fit** | Fast deployment, mixed Arabic/English | Strict compliance, predictable high volume |

---

## Frequently Asked Questions

### How does the assistant avoid hallucinating answers not in our files?
The n8n AI Agent system prompt instructs the model to answer strictly from retrieved Supabase \`pgvector\` chunks and cite the source document name. When similarity scores fall below a configured threshold, it responds that the information is not in the knowledge base.

### Does this setup support Arabic and English company documents?
Yes. Using multilingual embedding models alongside UTF-8 PostgreSQL storage allows teams to query Arabic SOPs, contracts, and English technical docs in the same knowledge base.

### How long does it take to deploy a production RAG assistant?
A core ingestion + retrieval + memory workflow can be deployed and tested on your private Supabase and n8n instance within 1 to 2 weeks, depending on document cleanup and access-control requirements.`,
    content_ar: `## لماذا تفشل معظم روبوتات الدردشة الداخلية في بيئة الإنتاج؟

تبدأ العديد من الشركات ببناء مساعد ذكاء اصطناعي داخلي عبر رفع بعض ملفات PDF إلى أداة دردشة سحابية جاهزة، لكن النظام ينهار خلال أسبوعين لثلاثة أسباب متكررة:
1. **تقادم المعرفة:** تتغير السياسات وقوائم الأسعار في Google Drive دون إعادة رفعها للمساعد.
2. **انعدام الذاكرة المستمرة:** كل سؤال جديد يبدأ من الصفر دون تذكر سياق المحادثة السابقة.
3. **الاعتماد على منصات مغلقة وخصوصية البيانات:** إرسال ملفات داخلية حساسة لأدوات SaaS بتكلفة لكل مستخدم.

نظام **RAG الإنتاجي** يحل هذه المشكلة بفصل تخزين المستندات، البحث المتجهي، ذاكرة المحادثة، وأوركسترا نماذج اللغة باستخدام **n8n** و**Supabase pgvector** و**PostgreSQL**.

---

## تفاصيل سير العمل خطوة بخطوة

### 1. المزامنة التلقائية وتقطيع النصوص (Chunking)
بدلاً من الرفع اليدوي، يراقب مشغّل n8n مجلد Google Drive المحدد لأي ملف جديد أو معدّل (PDF، Google Docs، Markdown)، ويقسمه إلى مقاطع متداخلة (800–1000 توكن) مع حفظ \`file_id\` و\`department\` لاستبدال المتجهات القديمة تلقائياً عند تحديث أي ملف.

### 2. البحث المتجهي في Supabase (\`pgvector\`)
تعيش المتجهات داخل نفس قاعدة بيانات PostgreSQL مع فهرس \`HNSW\` للبحث السريع وفلترة البيانات الوصفية (\`department\` أو \`language\`) لمنع تداخل معلومات الأقسام.

### 3. ذاكرة محادثة دائمة عبر PostgreSQL
ربط عقدة **Postgres Chat Memory** بمعرف الجلسة (\`session_id\`) يحفظ سياق الأسئلة المتتابعة عبر واتساب أو سلاك أو البوابة الداخلية.

| المعيار | OpenAI API | Ollama المستضاف ذاتياً |
| :--- | :--- | :--- |
| **خصوصية البيانات** | يغادر الخادم عبر API | 100% داخل خادمك الخاص |
| **دعم العربية والاستدلال** | قوي ومباشر | يعتمد على حجم النموذج (Llama 3 / Qwen) |
| **التكلفة** | حسب الاستهلاك (Pay per token) | تكلفة خادم/GPU ثابتة |`,
    tags: ['n8n', 'RAG', 'Supabase', 'pgvector', 'PostgreSQL', 'AI Agents', 'Ollama'],
    featured: false
  },
  {
    id: 'art-n8n-apify-b2b-lead-gen',
    slug: 'n8n-apify-b2b-lead-generation-automation',
    title: 'Automating B2B Lead Generation: n8n + Apify + Google Maps to 1,000+ Structured Leads',
    title_ar: 'أتمتة توليد العملاء المحتملين (B2B): استخراج أكثر من 1,000 عميل عبر n8n وApify وخرائط جوجل',
    category: 'Architecture',
    readTime: '7 min read',
    date: 'Dec 2026',
    author: 'Islam Samy',
    excerpt: 'Automate B2B prospect research using Telegram, n8n, Apify Google Maps scraper, and Google Sheets to collect 1,000+ clean structured leads.',
    excerpt_ar: 'أتمتة البحث عن عملاء B2B باستخدام تيليجرام وn8n وApify وخرائط جوجل وجداول Google Sheets لجمع أكثر من 1,000 عميل محتمل منظم.',
    content: `## The Manual B2B Research Bottleneck

For export-focused manufacturers, distributors, and B2B agencies, building a qualified prospect list from Google Maps is painfully repetitive. Sales teams spend hours searching city by city, opening business listings, copying phone numbers, checking whether a website exists, and pasting rows into spreadsheets.

In a production deployment for an Egyptian garment exporter needing verified regional buyers and retail chains quickly without hiring a dedicated research team, automating the workflow turned a multi-day manual chore into a repeatable, on-demand pipeline.

---

## End-to-End Architecture

### 1. On-Demand Trigger via Telegram
Instead of requiring sales reps to open n8n or configure scrapers, the workflow starts from a simple Telegram message containing the target business category and location (for example: *"Apparel wholesalers in Riyadh"*). n8n parses the message, logs the job in a tracking sheet, and launches the extraction run.

### 2. Controlled Extraction with Apify
n8n calls the **Apify Google Maps Scraper** API with strict parameters:
- **Search query & location:** Prevents broad, irrelevant results.
- **Result cap per run:** Keeps Apify compute usage predictable.
- **Polling / webhook completion:** n8n waits for the Apify dataset to finish before pulling the raw JSON items.

### 3. Data Cleaning & Deduplication Rules
Raw map data is noisy. Before writing to the final outreach sheet, an n8n transformation step enforces clean schema rules:
- **Phone normalization:** Strips spacing inconsistencies and flags missing phone numbers.
- **Website & social extraction:** Separates valid company domains from social-only links.
- **Deduplication:** Checks existing rows in Google Sheets by \`place_id\` or normalized phone number so repeat runs never create duplicate outreach records.
- **Qualification tags:** Adds rating, review count, and category columns so reps can prioritize established businesses first.

---

## Verified Outcome & Reusability

In production testing for the garment-export use case, this exact workflow collected **1,000+ structured B2B leads in under two hours**, complete with instant Telegram completion alerts. Because the pipeline is modular, the same pattern works for real estate brokerages, medical suppliers, hospitality vendors, logistics, and industrial buyers.

---

## Frequently Asked Questions

### How much does Apify cost for 1,000 Google Maps leads?
Apify charges based on compute units and actor pricing, typically costing only a few dollars per thousand listings depending on whether you extract reviews or contact enrichment. Setting a per-run cap in n8n prevents unexpected spend.

### Can the output go directly into HubSpot, Pipedrive, or Supabase instead of Google Sheets?
Yes. Google Sheets is ideal for fast team review, but the final n8n node can easily upsert cleaned records into Supabase, PostgreSQL, Airtable, or any CRM with a REST API.

### How do you avoid scraping the same businesses twice?
Every Google Maps listing has a unique \`place_id\`. Storing \`place_id\` in your destination sheet or database lets n8n skip previously collected businesses automatically.`,
    content_ar: `## عنق الزجاجة في البحث اليدوي عن عملاء B2B

بالنسبة للمصانع المصدرة والموزعين وشركات B2B، يستهلك بناء قوائم العملاء من خرائط جوجل ساعات طويلة من البحث المتكرر ونسخ الأرقام والمواقع يدوياً. من خلال أتمتة المسار عبر **Telegram + n8n + Apify + Google Sheets**، تحول هذا العمل متعدد الأيام إلى مسار آلي يعمل عند الطلب.

---

## كيف يعمل المسار من البداية للنهاية؟

1. **التشغيل الفوري عبر تيليجرام:** يرسل مسؤول المبيعات رسالة تحتوي على النشاط والمدينة (مثلاً: *"تجار جملة ملابس في الرياض"*).
2. **الاستخراج المنضبط عبر Apify:** يستدعي n8n واجهة **Apify Google Maps Scraper** بحد أقصى محدد للنتائج للتحكم الكامل في التكلفة.
3. **تنظيف البيانات ومنع التكرار:** توحيد صيغ الهواتف، فصل المواقع الرسمية عن روابط السوشيال ميديا، ومنع التكرار باستخدام معرف \`place_id\` الفريد لكل منشأة.

### النتيجة الفعلية
جمع أكثر من **1,000 عميل B2B منظم** في أقل من ساعتين مع إشعار فوري بالاكتمال عبر تيليجرام، مع إمكانية ربط المخرجات مباشرة بـ Supabase أو HubSpot أو أنظمة المتابعة عبر واتساب.`,
    tags: ['n8n', 'Apify', 'Google Maps', 'Lead Generation', 'Automation', 'Google Sheets', 'Telegram'],
    featured: false
  },
  {
    id: 'art-custom-erp-vs-odoo-egypt-saudi',
    slug: 'custom-erp-vs-odoo-manufacturing-egypt-saudi',
    title: 'Custom ERP vs. Off-the-Shelf (Odoo/SAP) for Egyptian & Saudi Factories: A Cost & Fit Guide',
    title_ar: 'نظام ERP مخصص أم Odoo وSAP للمصانع في مصر والسعودية؟ دليل التكلفة والملاءمة',
    category: 'Architecture',
    readTime: '8 min read',
    date: 'Dec 2026',
    author: 'Islam Samy',
    excerpt: 'Compare Odoo and SAP against modular custom Next.js and PostgreSQL ERPs for factories needing custom BOM, waste tracking, and Arabic UX.',
    excerpt_ar: 'مقارنة عملية بين Odoo وSAP وبين أنظمة ERP المعيارية المخصصة للمصانع التي تحتاج تتبع BOM والهدر الصناعي وتجربة عربية سريعة.',
    content: `## Where Generic ERPs Break on the Factory Floor

Most manufacturing companies in Egypt and Saudi Arabia start with Excel spreadsheets, outgrow them, and immediately look at Odoo or SAP. Off-the-shelf ERPs handle standard general-ledger accounting, basic purchasing, and generic warehouse stock well.

However, factory operations rarely fit generic templates. Pain points consistently appear in four areas:

1. **Industry-specific Bills of Materials (BOM) & Waste:** Garment factories track fabric rolls, dye lots, and cutting-room scrap; marble and granite factories track slab dimensions, diamond-wire wear, and block yield. Forcing these into generic product variants creates clunky workarounds.
2. **Shop-floor UX & Bilingual Arabic Workflows:** Operators on the production floor need fast, mobile-friendly Arabic screens with minimal clicks—not 12-tab desktop forms.
3. **Per-user licensing growth:** Adding 40 supervisors, warehouse clerks, and quality inspectors under per-seat SaaS pricing compounds annual costs.
4. **Rigid customization upgrades:** Heavy custom modules inside a monolith ERP often break during major version upgrades.

---

## Side-by-Side Comparison: Off-the-Shelf vs. Modular Custom ERP

| Decision Factor | Off-the-Shelf (Odoo / SAP) | Modular Custom ERP (Next.js + PostgreSQL) |
| :--- | :--- | :--- |
| **Standard Accounting & Compliance** | Built-in modules (e.g., ZATCA e-invoicing plugins) | Built or integrated via API as needed |
| **Shop-Floor & BOM Fit** | Requires paid customization or process compromises | Engineered around your exact production stages |
| **User Licensing** | Per-user / per-app recurring fees | Unlimited internal users; pay only for hosting |
| **Arabic RTL & Mobile UX** | Varies by theme/module | Native bilingual RTL/LTR designed for operators |
| **IP & Data Ownership** | Vendor-locked or module-dependent | 100% owned codebase and PostgreSQL database |
| **Best Fit** | Standard trading, retail, or uniform assembly | Specialized factories (textiles, stone, custom lines) |

---

## Architecture of a Modular Factory ERP

When building a custom manufacturing system, the goal is **not** to reinvent every back-office tool on day one. Instead, you build modularly around the highest-friction bottlenecks:

- **Multi-Level BOM & Production Orders:** Link raw materials (fabric rolls, trims, or raw blocks) directly to work orders and finished SKUs.
- **Inventory & Lot Traceability:** Track stock movements by warehouse, batch, and supplier with real-time low-stock alerts.
- **Quality Control Checkpoints:** Record defect reasons at each production stage rather than only at final packing.
- **Role-Based Access Control (RBAC):** Enforce strict approval workflows between purchasing, warehouse, production, and finance using PostgreSQL Row-Level Security.

---

## Frequently Asked Questions

### Can we migrate from Excel without stopping factory operations?
Yes. A phased rollout starts by importing clean master data (SKUs, BOMs, suppliers) into PostgreSQL and running one production line or warehouse in parallel before retiring legacy spreadsheets.

### How long does it take to launch the first custom ERP module?
A focused MVP covering inventory, BOMs, and production tracking typically launches within 4 to 6 weeks, followed by iterative modules for quality, costing, and executive Power BI dashboards.

### Can a custom ERP connect to Power BI or n8n?
Yes. Because the system runs on standard PostgreSQL, Power BI connects directly for live margin and OEE reporting, while n8n can trigger automated WhatsApp or email alerts on low stock or delayed orders.`,
    content_ar: `## أين تتعثر أنظمة ERP الجاهزة داخل صالات المصانع؟

تبدأ معظم المصانع في مصر والسعودية بملفات إكسيل، وعندما تكبر تتجه فوراً إلى Odoo أو SAP. الأنظمة الجاهزة ممتازة في المحاسبة العامة والمشتريات القياسية، لكنها تواجه 4 تحديات حقيقية داخل المصنع:
1. **قوائم المواد والهدر المتخصص (BOM & Scrap):** مصانع النسيج تتابع أوزان الأثواب والصباغة، ومصانع الرخام تتابع أبعاد البلوكات وتآكل السلك الماسي.
2. **تجربة المشغل باللغة العربية (RTL):** عامل الإنتاج يحتاج شاشة سريعة وبسيطة على الموبايل أو التابلت، لا نماذج مكتبية معقدة.
3. **تضخم تكلفة التراخيص لكل مستخدم:** إضافة 40 مشرفاً وأمين مخزن وفاحص جودة يرفع الفاتورة السنوية باستمرار.
4. **صعوبة التحديثات مع التخصيص الثقيل:** التعديلات البرمجية الكثيرة داخل الأنظمة الجاهزة تنكسر غالباً عند الترقية.

| معيار المقارنة | الأنظمة الجاهزة (Odoo / SAP) | نظام ERP معياري مخصص |
| :--- | :--- | :--- |
| **ملاءمة صالة الإنتاج** | يتطلب تخصيصاً مكلفاً أو تنازلات في التشغيل | مصمم بدقة على مراحل إنتاج مصنعك |
| **تراخيص المستخدمين** | رسوم متكررة لكل مستخدم وتطبيق | عدد مستخدمين غير محدود داخل المصنع |
| **الواجهة العربية (RTL)** | تختلف حسب القالب والموديول | عربية أصلية وسريعة للمشغلين |
| **ملكية الكود والبيانات** | مرتبط بالمنصة أو المورد | ملكية كاملة 100% للكود وقاعدة البيانات |`,
    tags: ['Custom ERP', 'Odoo', 'Manufacturing', 'Next.js', 'PostgreSQL', 'Egypt', 'Saudi Arabia'],
    featured: false
  }
];

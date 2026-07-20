import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

type Section = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  intro: string;
  blocks: Array<{
    heading?: string;
    text?: string;
    code?: string;
    output?: string;
    note?: string;
  }>;
};

const sections: Section[] = [
  {
    id: "echo",
    title: "الطباعة والإخراج echo",
    subtitle: "إظهار النتائج على صفحة الويب",
    icon: "01",
    intro:
      "الأمر echo يُستخدم لإخراج النتائج وعرضها على صفحة الويب مباشرة، سواء كانت جملًا نصية أو نواتج عمليات حسابية أو قيم متغيرات.",
    blocks: [
      {
        heading: "الشكل العام للكود",
        code: `<body>
  <?php
    echo "نص الجملة";
  ?>
</body>`,
      },
      {
        heading: "مثال تطبيقي",
        code: `<body>
  <?php
    echo "مرحبا بكم في موقعنا";
  ?>
</body>`,
        output: "مرحبا بكم في موقعنا",
      },
      {
        heading: "طباعة سطر فارغ بين الجمل",
        text: "عند طباعة عدة جمل يقوم PHP بعرضها في سطر واحد، ولحل ذلك نستخدم وسم <br> بإحدى طريقتين:",
        code: `// الطريقة الأولى: ملحقة بجملة الطباعة
echo "مرحبا بكم" , "<br>";

// الطريقة الثانية: في سطر منفصل
echo "<br>";`,
      },
    ],
  },
  {
    id: "css",
    title: "تنسيق PHP باستخدام CSS",
    subtitle: "دمج تنسيقات CSS مع مخرجات PHP",
    icon: "02",
    intro:
      "لجعل مخرجات PHP جذابة يتم وضع أكواد PHP داخل قسم div ثم استخدام CSS لتنسيق هذا القسم وما يحتويه من مخرجات.",
    blocks: [
      {
        heading: "وضع كود PHP داخل div في جزء Body",
        code: `<body>
  <div id="part1">
    <?php
      echo "Welcome";
    ?>
  </div>
</body>`,
      },
      {
        heading: "تنسيق الـ div داخل Style في جزء Head",
        code: `<head>
  <style>
    #part1 {
      color: red;
      font-size: 30px;
    }
  </style>
</head>`,
      },
    ],
  },
  {
    id: "variables",
    title: "المتغيرات Variables",
    subtitle: "أماكن في الذاكرة تحمل القيم",
    icon: "03",
    intro:
      "المتغيرات هي أماكن في الذاكرة مجهزة لاستقبال قيم أثناء تنفيذ البرنامج. في PHP نُعلن عن المتغير ونسند إليه القيمة في نفس السطر.",
    blocks: [
      {
        heading: "إنشاء متغير وإسناد قيمة",
        code: `<?php
  $name1 = 'Ali';
  $age   = 15;
?>`,
      },
      {
        heading: "طباعة قيمة متغير",
        code: `<?php
  $x = 5;
  echo $x;
?>`,
        output: "5",
      },
      {
        heading: "طباعة متغير مع جملة نصية",
        code: `<?php
  $x = 5;
  echo "value is = " , $x;
?>`,
        output: "value is = 5",
      },
      {
        heading: "مثال شامل على العمليات الحسابية",
        code: `<?php
  $x = 5;
  $y = 10;
  $z = $x + $y;
  echo "result = " , $z;
?>`,
        output: "result = 15",
      },
    ],
  },
  {
    id: "arrays",
    title: "المصفوفات Array",
    subtitle: "تخزين مجموعة من القيم في متغير واحد",
    icon: "04",
    intro:
      "المصفوفة نوع من المتغيرات يخزّن مجموعة من القيم ويعطي كل قيمة رقم ترتيب (index) يبدأ من صفر.",
    blocks: [
      {
        heading: "إنشاء مصفوفة",
        code: `<?php
  $mobile = array('Nokia', 'Oppo', 'Samsung');
?>`,
        note: "$mobile[0] = 'Nokia' ، $mobile[1] = 'Oppo' ، $mobile[2] = 'Samsung'",
      },
      {
        heading: "طباعة قيمة من المصفوفة",
        code: `<?php
  $mobile = array('Nokia', 'Oppo', 'Samsung');
  echo $mobile[1];
?>`,
        output: "Oppo",
      },
      {
        heading: "تعديل قيمة داخل المصفوفة",
        code: `<?php
  $mobile = array('Nokia', 'Oppo', 'Samsung');
  $mobile[0] = 'Sony';
?>`,
        note: "أصبحت القيمة الأولى في المصفوفة 'Sony' بدلًا من 'Nokia'",
      },
    ],
  },
  {
    id: "branching",
    title: "الشرط والتفرع Branching",
    subtitle: "IF و IF / Else",
    icon: "05",
    intro:
      "الشرط البرمجي يختبر شرطًا معينًا ويتفرع البرنامج بناءً عليه إلى مسارات مختلفة. أشهر الأشكال هما IF البسيط و IF / Else الثنائي.",
    blocks: [
      {
        heading: "التفرع البسيط IF",
        code: `<?php
  $pass = 'abc';
  if ($pass == 'abc') {
    echo "مسموح الدخول";
  }
?>`,
      },
      {
        heading: "التفرع الثنائي IF / Else",
        code: `<?php
  $pass = 'abc';
  if ($pass == 'abc') {
    echo "مسموح الدخول";
  } else {
    echo "ممنوع الدخول";
  }
?>`,
      },
    ],
  },
  {
    id: "loops",
    title: "الحلقات التكرارية Loops",
    subtitle: "For و While",
    icon: "06",
    intro:
      "الحلقات تتيح تنفيذ كود لعدد من المرات دون إعادة كتابته. نستخدم For عندما يكون عدد التكرارات معروفًا، و While عندما نكرر حتى يتحقق شرط.",
    blocks: [
      {
        heading: "الحلقة For — طباعة welcome عشر مرات",
        code: `<?php
  for ($i = 1; $i < 11; $i++) {
    echo "welcome" , "<br>";
  }
?>`,
        output: "welcome ×10",
      },
      {
        heading: "طباعة الأعداد الزوجية من 2 إلى 10",
        code: `<?php
  for ($i = 2; $i < 11; $i += 2) {
    echo $i , "<br>";
  }
?>`,
        output: "2, 4, 6, 8, 10",
      },
      {
        heading: "طباعة الأعداد الفردية من 1 إلى 15",
        code: `<?php
  for ($i = 1; $i < 16; $i += 2) {
    echo $i , "<br>";
  }
?>`,
        output: "1, 3, 5, 7, 9, 11, 13, 15",
      },
      {
        heading: "الحلقة الشرطية While",
        code: `<?php
  $x = 1;
  while ($x < 16) {
    echo $x , "<br>";
    $x += 2;
  }
?>`,
        output: "1, 3, 5, 7, 9, 11, 13, 15",
      },
    ],
  },
  {
    id: "forms",
    title: "برمجة النماذج Forms",
    subtitle: "POST و GET والتفاعل مع المستخدم",
    icon: "07",
    intro:
      "النماذج تُنشأ بلغة HTML وتُنسّق بـ CSS، بينما تجمع PHP بياناتها عبر المتغيرين الكبيرين $_POST و $_GET. يفضّل المبرمجون POST لأنه أكثر أمانًا.",
    blocks: [
      {
        heading: "ربط النموذج بـ PHP باستخدام POST",
        code: `<body>
  <form method="POST">
    <!-- أدوات الإدخال والأزرار -->
  </form>
</body>`,
      },
      {
        heading: "إنشاء مربع نص",
        code: `<form method="POST">
  <input type="text" id="user" name="n">
</form>`,
      },
      {
        heading: "التعامل مع قيمة مربع النص",
        code: `<?php
  // طباعتها
  echo $_POST['n'];

  // تخزينها في متغير
  $x = $_POST['n'];

  // اختبارها بشرط
  if ($_POST['n'] == 10) {
    echo 'Good';
  }

  // التحقق من إدخالها أصلًا
  if (isset($_POST['n'])) {
    echo 'Good';
  }
?>`,
      },
      {
        heading: "برمجة الزر — استقبال حدث الضغط",
        code: `<form method="POST">
  <button id="b" name="btn">إرسال</button>
</form>

<?php
  if (isset($_POST['btn'])) {
    echo 'Welcome';
  }
?>`,
      },
      {
        heading: "مثال شامل — طباعة نصف الرقم المُدخل",
        code: `<body>
  <form method="POST">
    <input type="text" name="n">
    <button name="btn">احسب</button>
  </form>

  <?php
    if (isset($_POST['btn'])) {
      $x = (float) $_POST['n'];
      echo $x / 2;
    }
  ?>
</body>`,
      },
    ],
  },
  {
    id: "database",
    title: "ربط PHP بقاعدة البيانات",
    subtitle: "MySQLi — Connect / Select / Insert / Update",
    icon: "08",
    intro:
      "لربط موقع الويب بقاعدة بيانات MySQL نستخدم دالة mysqli_connect لإنشاء كائن الاتصال، ثم ننفّذ الاستعلامات عبره.",
    blocks: [
      {
        heading: "إنشاء كائن الاتصال",
        code: `<?php
  $conn = mysqli_connect('localhost', 'root', '', 'first');
?>`,
        note: "المعاملات: اسم السيرفر، اسم المستخدم، كلمة المرور، اسم قاعدة البيانات.",
      },
      {
        heading: "استعلام SELECT — قراءة البيانات",
        code: `<?php
  $res = mysqli_query($conn, "select * from students");
?>`,
      },
      {
        heading: "استعلام INSERT — إضافة سجل",
        code: `<?php
  $res = mysqli_query(
    $conn,
    "insert into Students (ID, Names) values ($ID, '$Name')"
  );
?>`,
      },
      {
        heading: "استعلام UPDATE — تعديل سجل",
        code: `<?php
  $res = mysqli_query(
    $conn,
    "Update students set age = ($x) where ID = ($y)"
  );
?>`,
      },
      {
        heading: "قراءة صف من نتيجة الاستعلام",
        code: `<?php
  $row = mysqli_fetch_assoc($res);
  echo $row['ID'] , " " , $row['Name'] , " " , $row['Age'];
?>`,
        output: "1 Mohamed 30",
      },
    ],
  },
];

function Index() {
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      <Header onTocClick={() => scrollTo("toc")} />
      <main className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-10">
        <Hero onStart={() => scrollTo(sections[0].id)} onToc={() => scrollTo("toc")} />
        <TableOfContents activeId={activeId} onNavigate={scrollTo} />
        <div className="mt-16 space-y-20 lg:pr-64">
          {sections.map((s, i) => (
            <SectionBlock key={s.id} section={s} index={i} />
          ))}
        </div>
        <Footer />
      </main>
      <FloatingNav activeId={activeId} onNavigate={scrollTo} />
      <BackToTop />
    </div>
  );
}

function Header({ onTocClick }: { onTocClick: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/20 font-black text-primary ring-1 ring-primary/40">
            PHP
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-foreground sm:text-base">
              مهارات PHP
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onTocClick}
          className="hidden cursor-pointer rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary sm:inline-flex"
        >
          فهرس المحتوى
        </button>
      </div>
    </header>
  );
}

function Hero({ onStart, onToc }: { onStart: () => void; onToc: () => void }) {
  return (
    <section className="relative overflow-hidden pt-16 pb-10 sm:pt-24">
      <div
        className="absolute inset-0 -z-10 opacity-40 blur-3xl"
        style={{ background: "var(--gradient-hero)" }}
        aria-hidden
      />
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          إعداد أ/نرمين ونيس
        </span>
        <h1 className="mt-6 text-4xl font-black leading-tight text-foreground sm:text-6xl lg:text-7xl">
          تعلم{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            مهارات PHP
          </span>{" "}
          بأسلوب واضح
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          شرح تفصيلي ومنسّق للأكواد الأساسية في لغة PHP: الطباعة، المتغيرات،
          المصفوفات، الشروط، الحلقات، النماذج، وربط قواعد البيانات — مع أمثلة
          عملية لكل مهارة.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg transition hover:opacity-90"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            ابدأ من الأول
          </button>
          <button
            type="button"
            onClick={onToc}
            className="cursor-pointer rounded-full border border-border bg-card px-6 py-3 text-sm font-bold text-foreground transition hover:border-primary"
          >
            استعرض المحاور
          </button>
        </div>
      </div>
    </section>
  );
}

function TableOfContents({
  activeId,
  onNavigate,
}: {
  activeId: string;
  onNavigate: (id: string) => void;
}) {
  return (
    <section id="toc" className="mt-16 scroll-mt-24">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-accent">
            الفهرس التفاعلي
          </div>
          <h2 className="mt-1 text-2xl font-black text-foreground sm:text-3xl">
            محاور المقرر
          </h2>
        </div>
        <div className="text-sm text-muted-foreground">
          {sections.length} محاور
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((s) => {
          const isActive = activeId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onNavigate(s.id)}
              className={`group relative overflow-hidden rounded-2xl border p-5 text-right transition hover:-translate-y-1 ${
                isActive
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/60"
              }`}
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? "text-primary" : "text-primary"
                  }`}
                >
                  {s.icon}
                </span>
                <span
                  className={`transition ${
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                  }`}
                >
                  ←
                </span>
              </div>
              <div className="mt-3 text-base font-bold text-foreground">
                {s.title}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {s.subtitle}
              </div>
              {isActive && (
                <span className="absolute start-0 top-0 h-full w-1 bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function SectionBlock({ section, index }: { section: Section; index: number }) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="mb-8 flex items-start gap-4">
        <div
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-mono text-lg font-black text-primary-foreground"
          style={{ background: "var(--gradient-hero)" }}
        >
          {section.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold uppercase tracking-widest text-accent">
            المحور {index + 1}
          </div>
          <h2 className="mt-1 text-2xl font-black leading-tight text-foreground sm:text-4xl">
            {section.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            {section.subtitle}
          </p>
        </div>
      </div>

      <div
        className="rounded-3xl border border-border p-6 sm:p-8"
        style={{
          background: "var(--gradient-card)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <p className="text-base leading-loose text-foreground/90 sm:text-lg">
          {section.intro}
        </p>

        <div className="mt-8 space-y-6">
          {section.blocks.map((b, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border/70 bg-background/40 p-5"
            >
              {b.heading && (
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <h3 className="text-base font-bold text-foreground sm:text-lg">
                    {b.heading}
                  </h3>
                </div>
              )}
              {b.text && (
                <p className="mb-3 text-sm leading-loose text-muted-foreground sm:text-base">
                  {b.text}
                </p>
              )}
              {b.code && <CodeBlock code={b.code} />}
              {b.output && (
                <div className="mt-3 rounded-xl border border-accent/30 bg-accent/10 p-4">
                  <div className="mb-1 text-xs font-bold uppercase tracking-widest text-accent">
                    نتيجة التنفيذ
                  </div>
                  <div className="font-mono text-sm text-foreground" dir="ltr">
                    {b.output}
                  </div>
                </div>
              )}
              {b.note && (
                <div className="mt-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm leading-relaxed text-foreground/90">
                  <span className="ml-2 font-bold text-primary">ملاحظة:</span>
                  {b.note}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-border"
      style={{ backgroundColor: "var(--code-bg)" }}
    >
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
        </div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          PHP
        </span>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-foreground/95">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 pt-8 text-center text-sm text-muted-foreground">
      <p>
        مقرر برمجة الويب — الجانب النظري · إعداد أ/نرمين ونيس
      </p>
    </footer>
  );
}

function FloatingNav({
  activeId,
  onNavigate,
}: {
  activeId: string;
  onNavigate: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const activeIndex = sections.findIndex((s) => s.id === activeId);
  const progress =
    sections.length > 1 ? ((activeIndex + 1) / sections.length) * 100 : 0;

  return (
    <>
      {/* Desktop sticky side nav */}
      <nav
        className="fixed start-4 top-1/2 z-30 hidden max-h-[80vh] w-56 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border/60 bg-card/90 p-4 shadow-2xl backdrop-blur-xl lg:block"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            الفهرس
          </span>
          <span className="font-mono text-xs font-bold text-primary">
            {activeIndex + 1}/{sections.length}
          </span>
        </div>
        <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ul className="space-y-1">
          {sections.map((s) => {
            const isActive = activeId === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(s.id)}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-right text-sm transition ${
                    isActive
                      ? "bg-primary/10 font-bold text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isActive ? "bg-primary" : "bg-muted-foreground/50"
                    }`}
                  />
                  <span className="truncate">{s.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile floating pill */}
      <div className="fixed bottom-4 left-4 right-4 z-30 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/90 p-2 shadow-2xl backdrop-blur-xl lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex flex-1 items-center justify-between rounded-xl bg-secondary/50 px-3 py-2 text-sm font-bold text-foreground"
        >
          <span className="truncate">
            {activeIndex + 1}. {sections[activeIndex]?.title}
          </span>
          <span className="text-muted-foreground">{open ? "▲" : "▼"}</span>
        </button>
        {open && (
          <div className="absolute bottom-full left-0 right-0 mb-2 max-h-72 overflow-y-auto rounded-2xl border border-border/60 bg-card p-2 shadow-2xl">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onNavigate(s.id);
                  setOpen(false);
                }}
                className={`w-full rounded-lg px-3 py-2 text-right text-sm transition ${
                  activeId === s.id
                    ? "bg-primary/10 font-bold text-primary"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {s.icon} — {s.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-20 end-6 z-30 grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-card/90 text-foreground shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-primary hover:text-primary lg:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
      aria-label="العودة للأعلى"
    >
      ↑
    </button>
  );
}

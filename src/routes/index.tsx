import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import logoAsset from "@/assets/elsoury-devmark-logo.jpg.asset.json";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Sparkles, ShieldCheck, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "استمارة دراسة النشاط التجاري | السوري ديف مارك" },
      { name: "description", content: "املأ استمارة دراسة نشاطك التجاري وخطة التسويق وسنرسلها لك مباشرة عبر واتساب." },
      { property: "og:title", content: "استمارة دراسة النشاط التجاري | السوري ديف مارك" },
      { property: "og:description", content: "دراسة مبدئية وخطة تسويق احترافية لنشاطك." },
      { property: "og:image", content: logoAsset.url },
    ],
  }),
  component: Index,
});

type FormState = {
  brandName: string;
  phone: string;
  facebook: string;
  instagram: string;
  website: string;
  description: string;
  topProducts: string;
  avgPrices: string;
  idealCustomer: string;
  ageGroups: string[];
  gender: string;
  regions: string;
  ranAds: string;
  previousBudget: string;
  adGoals: string[];
  monthlyBudget: string;
  competitors: string;
  competitorLinks: string;
  hasPhotos: string;
  hasVideos: string;
  hasBranding: string;
  threeMonthGoals: string;
  extraInfo: string;
};

const initial: FormState = {
  brandName: "", phone: "", facebook: "", instagram: "", website: "",
  description: "", topProducts: "", avgPrices: "",
  idealCustomer: "", ageGroups: [], gender: "", regions: "",
  ranAds: "", previousBudget: "", adGoals: [], monthlyBudget: "",
  competitors: "", competitorLinks: "",
  hasPhotos: "", hasVideos: "", hasBranding: "",
  threeMonthGoals: "", extraInfo: "",
};

const AGE_OPTIONS = ["أقل من 18 سنة", "18 - 24 سنة", "25 - 34 سنة", "35 - 44 سنة", "45 سنة فأكثر"];
const GENDER_OPTIONS = ["رجال", "سيدات", "كلاهما"];
const GOAL_OPTIONS = ["زيادة المبيعات", "زيادة الرسائل", "زيادة المتابعين", "زيادة الوعي بالبراند", "حجز مواعيد", "هدف آخر"];
const YESNO = ["نعم", "لا"];

const PHONE = "201011016735";

function Index() {
  const [data, setData] = useState<FormState>(initial);
  const [submitting, setSubmitting] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const toggle = (k: "ageGroups" | "adGoals", v: string) =>
    setData((d) => ({
      ...d,
      [k]: d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v],
    }));

  const progress = useMemo(() => {
    const values = Object.values(data);
    const total = values.length;
    const filled = values.filter((v) => (Array.isArray(v) ? v.length > 0 : String(v).trim().length > 0)).length;
    return Math.round((filled / total) * 100);
  }, [data]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const required: (keyof FormState)[] = ["brandName", "phone", "description", "idealCustomer"];
    if (required.some((k) => !String(data[k]).trim())) {
      toast.error("من فضلك املأ الحقول الأساسية (اسم النشاط، الهاتف، الوصف، العميل المثالي)");
      return;
    }
    setSubmitting(true);

    const list = (a: string[]) => (a.length ? a.join("، ") : "—");
    const val = (s: string) => (s.trim() ? s : "—");

    const message = `🚀 استمارة دراسة النشاط التجاري والتسويق

━━━ بيانات النشاط ━━━
🏷️ اسم النشاط / البراند:
${val(data.brandName)}

📱 رقم الهاتف:
${val(data.phone)}

📘 فيسبوك:
${val(data.facebook)}

📸 إنستجرام:
${val(data.instagram)}

🌐 الموقع الإلكتروني:
${val(data.website)}

━━━ معلومات النشاط ━━━
📝 وصف النشاط / الخدمات:
${val(data.description)}

⭐ أهم المنتجات / الخدمات:
${val(data.topProducts)}

💰 متوسط الأسعار:
${val(data.avgPrices)}

━━━ الجمهور المستهدف ━━━
👤 العميل المثالي:
${val(data.idealCustomer)}

🎯 الفئة العمرية:
${list(data.ageGroups)}

🚻 الجنس المستهدف:
${val(data.gender)}

📍 المناطق الجغرافية:
${val(data.regions)}

━━━ التسويق والإعلانات ━━━
📢 سبق تشغيل إعلانات ممولة؟
${val(data.ranAds)}

💵 متوسط الميزانية السابقة:
${val(data.previousBudget)}

🎯 أهداف الإعلانات:
${list(data.adGoals)}

💸 الميزانية الشهرية المتاحة:
${val(data.monthlyBudget)}

━━━ المنافسين ━━━
🥇 أبرز المنافسين:
${val(data.competitors)}

🔗 روابط صفحات المنافسين:
${val(data.competitorLinks)}

━━━ المحتوى والتصميم ━━━
🖼️ صور احترافية: ${val(data.hasPhotos)}
🎬 فيديوهات تسويقية: ${val(data.hasVideos)}
🎨 شعار وهوية بصرية: ${val(data.hasBranding)}

━━━ الأهداف ━━━
🚀 أهداف الـ 3 أشهر القادمة:
${val(data.threeMonthGoals)}

💬 معلومات إضافية:
${val(data.extraInfo)}
`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, "_blank");
    toast.success("تم فتح واتساب لإرسال الاستمارة");
    setTimeout(() => setSubmitting(false), 800);
  };

  return (
    <div dir="rtl" className="relative min-h-screen overflow-hidden">
      <Toaster richColors position="top-center" dir="rtl" />

      {/* Decorative glow orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10rem] right-[-8rem] h-[28rem] w-[28rem] rounded-full blur-3xl"
             style={{ background: "radial-gradient(circle, oklch(0.82 0.16 85 / 0.08), transparent 70%)" }} />
        <div className="absolute bottom-[-12rem] left-[-6rem] h-[26rem] w-[26rem] rounded-full blur-3xl"
             style={{ background: "radial-gradient(circle, oklch(0.7 0.12 265 / 0.08), transparent 70%)" }} />
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        {/* HERO */}
        <header className="relative mb-12 overflow-hidden rounded-[2rem] border border-gray-200 p-8 sm:p-12 text-center bg-white"
                style={{ boxShadow: "var(--shadow-elegant)" }}>
          {/* corner shine */}
          <div aria-hidden className="absolute -top-32 -left-32 h-64 w-64 rounded-full blur-3xl"
               style={{ background: "oklch(0.82 0.16 85 / 0.1)" }} />

          <div className="relative flex flex-col items-center">
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur">
              <span>ELSOURY DEVMARK — Marketing & Programming</span>
            </div>

            <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              <span className="text-gradient-gold">استمارة دراسة</span>
              <br />
              <span className="text-foreground">نشاطك التجاري</span>
            </h1>

            <p className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
              املأ الاستمارة باحترافية وسنُعدّ لك دراسة مبدئية وخطة تسويق مفصّلة مناسبة لنشاطك خلال 24 ساعة.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs">
              <Badge icon={<ShieldCheck className="size-3.5" />} text="بياناتك آمنة 100%" />
              <Badge icon={<Zap className="size-3.5" />} text="رد سريع خلال 24 ساعة" />
              <Badge icon={<Sparkles className="size-3.5" />} text="دراسة مجانية" />
            </div>
          </div>
        </header>

        {/* Progress */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-4"
             style={{ boxShadow: "var(--shadow-soft)" }}>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span className="text-muted-foreground">نسبة إكمال الاستمارة</span>
            <span className="text-primary">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full transition-all duration-500"
                 style={{ width: `${progress}%`, background: "var(--gradient-brand)" }} />
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">

          <Section idx={1} emoji="🏢" title="بيانات النشاط" subtitle="معلومات التواصل والروابط الرسمية">
            <Field label="اسم النشاط التجاري أو البراند" required>
              <Input value={data.brandName} onChange={(e) => set("brandName", e.target.value)} placeholder="اسم البراند" />
            </Field>
            <Field label="رقم الهاتف" required>
              <Input value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="01xxxxxxxxx" inputMode="tel" />
            </Field>
            <Field label="رابط صفحة الفيسبوك">
              <Input value={data.facebook} onChange={(e) => set("facebook", e.target.value)} placeholder="https://facebook.com/..." />
            </Field>
            <Field label="رابط إنستجرام">
              <Input value={data.instagram} onChange={(e) => set("instagram", e.target.value)} placeholder="https://instagram.com/..." />
            </Field>
            <Field label="الموقع الإلكتروني" full>
              <Input value={data.website} onChange={(e) => set("website", e.target.value)} placeholder="https://..." />
            </Field>
          </Section>

          <Section idx={2} emoji="📝" title="معلومات النشاط" subtitle="وصف الخدمات والمنتجات والأسعار">
            <Field label="وصف نشاطك التجاري أو الخدمات" full required>
              <Textarea value={data.description} onChange={(e) => set("description", e.target.value)} rows={3} placeholder="اشرح طبيعة نشاطك" />
            </Field>
            <Field label="أهم المنتجات أو الخدمات" full>
              <Textarea value={data.topProducts} onChange={(e) => set("topProducts", e.target.value)} rows={3} placeholder="اذكر أهم ما تقدمه" />
            </Field>
            <Field label="متوسط أسعار المنتجات أو الخدمات" full>
              <Input value={data.avgPrices} onChange={(e) => set("avgPrices", e.target.value)} placeholder="مثال: 200 - 800 جنيه" />
            </Field>
          </Section>

          <Section idx={3} emoji="🎯" title="الجمهور المستهدف" subtitle="من هو عميلك المثالي وأين يعيش">
            <Field label="العميل المثالي" full required>
              <Textarea value={data.idealCustomer} onChange={(e) => set("idealCustomer", e.target.value)} rows={3} placeholder="صف عميلك المثالي" />
            </Field>
            <Field label="الفئة العمرية المستهدفة" full>
              <CheckGroup options={AGE_OPTIONS} values={data.ageGroups} onToggle={(v) => toggle("ageGroups", v)} name="age" />
            </Field>
            <Field label="الجنس المستهدف" full>
              <RadioRow options={GENDER_OPTIONS} value={data.gender} onChange={(v) => set("gender", v)} name="gender" />
            </Field>
            <Field label="المناطق الجغرافية المستهدفة" full>
              <Input value={data.regions} onChange={(e) => set("regions", e.target.value)} placeholder="مثال: القاهرة، الجيزة، الإسكندرية" />
            </Field>
          </Section>

          <Section idx={4} emoji="📢" title="التسويق والإعلانات" subtitle="خبرتك وميزانياتك السابقة والمستهدفة">
            <Field label="هل سبق تشغيل إعلانات ممولة؟" full>
              <RadioRow options={YESNO} value={data.ranAds} onChange={(v) => set("ranAds", v)} name="ranAds" />
            </Field>
            <Field label="متوسط الميزانية السابقة (إن وجد)">
              <Input value={data.previousBudget} onChange={(e) => set("previousBudget", e.target.value)} placeholder="مثال: 3000 جنيه" />
            </Field>
            <Field label="الميزانية المتاحة شهريًا">
              <Input value={data.monthlyBudget} onChange={(e) => set("monthlyBudget", e.target.value)} placeholder="مثال: 5000 جنيه" />
            </Field>
            <Field label="الهدف الأساسي من الإعلانات" full>
              <CheckGroup options={GOAL_OPTIONS} values={data.adGoals} onToggle={(v) => toggle("adGoals", v)} name="goals" />
            </Field>
          </Section>

          <Section idx={5} emoji="🥇" title="المنافسين" subtitle="من تنافس في السوق">
            <Field label="أبرز المنافسين" full>
              <Textarea value={data.competitors} onChange={(e) => set("competitors", e.target.value)} rows={2} placeholder="اذكر 2-3 منافسين" />
            </Field>
            <Field label="روابط صفحات المنافسين" full>
              <Textarea value={data.competitorLinks} onChange={(e) => set("competitorLinks", e.target.value)} rows={2} placeholder="روابط الصفحات (إن وجدت)" />
            </Field>
          </Section>

          <Section idx={6} emoji="🎨" title="المحتوى والتصميم" subtitle="ما المتاح لديك حاليًا من أصول بصرية">
            <Field label="هل لديك صور احترافية للمنتجات/الخدمات؟" full>
              <RadioRow options={YESNO} value={data.hasPhotos} onChange={(v) => set("hasPhotos", v)} name="photos" />
            </Field>
            <Field label="هل لديك فيديوهات تسويقية؟" full>
              <RadioRow options={YESNO} value={data.hasVideos} onChange={(v) => set("hasVideos", v)} name="videos" />
            </Field>
            <Field label="هل لديك شعار وهوية بصرية جاهزة؟" full>
              <RadioRow options={YESNO} value={data.hasBranding} onChange={(v) => set("hasBranding", v)} name="branding" />
            </Field>
          </Section>

          <Section idx={7} emoji="🚀" title="الأهداف" subtitle="ما الذي تريد تحقيقه خلال الفترة القادمة">
            <Field label="أهم النتائج المرغوبة خلال 3 أشهر القادمة" full>
              <Textarea value={data.threeMonthGoals} onChange={(e) => set("threeMonthGoals", e.target.value)} rows={3} placeholder="حدد أهدافك بوضوح" />
            </Field>
            <Field label="معلومات إضافية" full>
              <Textarea value={data.extraInfo} onChange={(e) => set("extraInfo", e.target.value)} rows={2} placeholder="أي تفاصيل أخرى" />
            </Field>
          </Section>

          <div className="sticky bottom-4 z-20 pt-2">
            <div className="rounded-2xl p-[1.5px]" style={{ background: "var(--gradient-brand)" }}>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-14 text-base font-extrabold rounded-[calc(1rem-1px)] text-primary-foreground border-0 transition-transform hover:-translate-y-0.5 hover:brightness-110"
                style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-elegant)" }}
              >
                {submitting ? "جارٍ الإرسال..." : "إرسال الاستمارة عبر واتساب 🚀"}
              </Button>
            </div>
          </div>
        </form>

        <footer className="mt-12 text-center">
          <div className="mx-auto mb-4 flex justify-center">
            <img src={logoAsset.url} alt="السوري ديف مارك" className="h-16 w-16 rounded-xl object-cover shadow-md" />
          </div>
          <div className="mx-auto mb-3 h-px w-32" style={{ background: "linear-gradient(to left, transparent, oklch(0.65 0.16 85 / 0.4), transparent)" }} />
          <p className="text-xs text-muted-foreground font-medium">© {new Date().getFullYear()} ELSOURY DEVMARK</p>
          <p className="text-xs text-muted-foreground mt-1">Marketing & Programming</p>
        </footer>
      </div>
    </div>
  );
}

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-muted-foreground backdrop-blur">
      <span className="text-primary">{icon}</span>
      {text}
    </span>
  );
}

function Section({ idx, emoji, title, subtitle, children }: { idx: number; emoji: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-gray-200 p-6 sm:p-8 bg-white transition-shadow hover:shadow-xl"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      {/* top accent line */}
      <div aria-hidden className="absolute inset-x-8 top-0 h-px" style={{ background: "linear-gradient(to left, transparent, oklch(0.65 0.16 85 / 0.4), transparent)" }} />

      <div className="mb-6 flex items-start gap-4">
        <span
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white font-black text-lg"
          style={{ background: "var(--gradient-brand)", boxShadow: "0 4px 12px -4px oklch(0.65 0.16 85 / 0.5)" }}
        >
          {String(idx).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
            <span className="me-2">{emoji}</span>{title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({ label, children, full, required }: { label: string; children: React.ReactNode; full?: boolean; required?: boolean }) {
  return (
    <div className={(full ? "sm:col-span-2 " : "") + "space-y-2"}>
      <Label className="text-sm font-semibold text-foreground/90">
        {label}
        {required && <span className="text-primary ms-1">*</span>}
      </Label>
      {children}
    </div>
  );
}

function CheckGroup({ options, values, onToggle, name }: { options: string[]; values: string[]; onToggle: (v: string) => void; name: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const checked = values.includes(opt);
        const id = `${name}-${opt}`;
        return (
          <label
            key={opt}
            htmlFor={id}
            className={`flex items-center gap-2 cursor-pointer rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all ${
              checked
                ? "border-primary bg-primary/10 text-foreground shadow-[0_0_0_2px_oklch(0.65_0.16_85_/_0.15)]"
                : "border-gray-200 bg-gray-50 text-muted-foreground hover:bg-gray-100 hover:text-foreground"
            }`}
          >
            <Checkbox id={id} checked={checked} onCheckedChange={() => onToggle(opt)} />
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
  );
}

function RadioRow({ options, value, onChange, name }: { options: string[]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <RadioGroup value={value} onValueChange={onChange} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const id = `${name}-${opt}`;
        const selected = value === opt;
        return (
          <label
            key={opt}
            htmlFor={id}
            className={`flex items-center gap-2 cursor-pointer rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all ${
              selected
                ? "border-primary bg-primary/10 text-foreground shadow-[0_0_0_2px_oklch(0.65_0.16_85_/_0.15)]"
                : "border-gray-200 bg-gray-50 text-muted-foreground hover:bg-gray-100 hover:text-foreground"
            }`}
          >
            <RadioGroupItem id={id} value={opt} />
            <span>{opt}</span>
          </label>
        );
      })}
    </RadioGroup>
  );
}

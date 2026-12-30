<div dir="rtl">

# LinkTree Clone

[English](README.md) | [اردو](README.ur.md) | [हिन्दी](README.hi.md) | **العربية** | [Español](README.es.md)

احجز اسمًا، وأضف روابطك، واحصل على صفحة عامة واحدة تشاركها.

**العرض المباشر:** https://linkedtreee.netlify.app/

## المزايا

- احجز اسمك الخاص، مثل `/yourname`
- أضف حتى 50 رابطًا (ويب أو بريد أو هاتف)، لكل منها عنوان وأيقونة للمنصات المعروفة
- ارفع صورة شخصية واسحبها وكبّرها لاختيار القص
- أضف نبذة قصيرة
- انسخ عنوان صفحتك بنقرة واحدة

## التقنيات

Next.js 16 وPrisma وPostgreSQL على Supabase وTailwind CSS 3، مستضاف على Netlify.

## التشغيل محليًا

<div dir="ltr">

```bash
npm install
cp .env.example .env    # set DATABASE_URL and DIRECT_URL
npx prisma db push      # creates the tables
npm run dev
```

</div>

## متغيرات البيئة

تجد سلسلتي الاتصال في لوحة Supabase تحت **Connect**.

<div dir="ltr">

```env
# Transaction pooler (port 6543), used by the running app
DATABASE_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Session pooler (port 5432), used by prisma db push and migrate
DIRECT_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:5432/postgres"
```

</div>

## النشر على Netlify

1. اربط المستودع. كل دفع إلى `main` يُنشر تلقائيًا.
2. أضف المتغيرين من Site configuration ثم Environment variables.
3. شغّل `npx prisma db push` مرة واحدة من جهازك لإنشاء الجداول.

## إبقاء قاعدة البيانات المجانية نشطة

توقف Supabase المشروع المجاني بعد 7 أيام دون نشاط. يستعلم سير العمل [Keep Supabase Alive](.github/workflows/keep-alive.yml) عن القاعدة كل يوم، ويحتاج إلى سر في المستودع باسم `DATABASE_URL`. المشروع المتوقف لا يعود بمجرد طلب: استعده من لوحة Supabase وحدّث سلسلة الاتصال إن تغيرت.

## المساهمة والأمان

اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) و[مدونة السلوك](CODE_OF_CONDUCT.md) قبل فتح طلب دمج. أبلغ عن مشكلات الأمان بشكل خاص كما هو موضح في [SECURITY.md](SECURITY.md).

## الترخيص

جميع الحقوق محفوظة. الشيفرة متاحة للقراءة، لكن لا يجوز نسخها أو تعديلها أو إعادة توزيعها أو بيعها دون إذن مكتوب. انظر [LICENSE](LICENSE).

</div>

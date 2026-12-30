<div dir="rtl">

# LinkTree Clone

[English](README.md) | **اردو** | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [Español](README.es.md)

اپنا نام (handle) لیں، لنک شامل کریں اور شیئر کرنے کے لیے ایک عوامی صفحہ حاصل کریں۔

**لائیو ڈیمو:** https://linkedtreee.netlify.app/

## خصوصیات

- اپنا handle لیں، مثلاً `/aapkanaam`
- 50 تک لنک شامل کریں (ویب، ای میل یا فون)، ہر ایک کا اپنا نام اور جانے پہچانے پلیٹ فارمز کے لیے آئیکن
- پروفائل تصویر اپ لوڈ کریں اور گھسیٹ کر اور زوم کر کے کاٹنے کا حصہ چنیں
- مختصر تعارف شامل کریں
- ایک کلک میں اپنے صفحے کا پتہ کاپی کریں

## کن چیزوں سے بنا ہے

Next.js 16، Prisma، Supabase پر PostgreSQL اور Tailwind CSS 3، Netlify پر ہوسٹ کیا گیا۔

## اپنے کمپیوٹر پر چلائیں

<div dir="ltr">

```bash
npm install
cp .env.example .env    # set DATABASE_URL and DIRECT_URL
npx prisma db push      # creates the tables
npm run dev
```

</div>

## انوائرنمنٹ ویری ایبلز

دونوں کنکشن سٹرنگز Supabase ڈیش بورڈ میں **Connect** کے تحت ملتی ہیں۔

<div dir="ltr">

```env
# Transaction pooler (port 6543), used by the running app
DATABASE_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Session pooler (port 5432), used by prisma db push and migrate
DIRECT_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:5432/postgres"
```

</div>

## Netlify پر ڈیپلائے کرنا

1. ریپازٹری جوڑیں۔ `main` پر ہر push خود ڈیپلائے ہوتا ہے۔
2. Site configuration، Environment variables میں دونوں ویری ایبلز ڈالیں۔
3. ٹیبلز بنانے کے لیے اپنے کمپیوٹر سے ایک بار `npx prisma db push` چلائیں۔

## مفت ڈیٹابیس کو جاگتا رکھنا

Supabase 7 دن تک استعمال نہ ہونے پر مفت پروجیکٹ روک دیتا ہے۔ [Keep Supabase Alive](.github/workflows/keep-alive.yml) ورک فلو روزانہ اسے کوئری کرتا ہے۔ اس کے لیے ریپازٹری میں `DATABASE_URL` نام کا سیکرٹ چاہیے۔ رکا ہوا پروجیکٹ پنگ سے نہیں جاگتا: Supabase ڈیش بورڈ سے اسے بحال کریں، اور کنکشن سٹرنگ بدلی ہو تو اپ ڈیٹ کریں۔

## تعاون اور سیکیورٹی

پل ریکویسٹ کھولنے سے پہلے [CONTRIBUTING.md](CONTRIBUTING.md) اور [ضابطۂ اخلاق](CODE_OF_CONDUCT.md) پڑھ لیں۔ سیکیورٹی کے مسائل نجی طور پر بتائیں، طریقہ [SECURITY.md](SECURITY.md) میں لکھا ہے۔

## لائسنس

جملہ حقوق محفوظ ہیں۔ کوڈ پڑھنے کے لیے عوامی ہے، لیکن تحریری اجازت کے بغیر آپ اسے کاپی، تبدیل، دوبارہ تقسیم یا فروخت نہیں کر سکتے۔ دیکھیں [LICENSE](LICENSE)۔

</div>

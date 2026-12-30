# LinkTree Clone

[English](README.md) | [اردو](README.ur.md) | **हिन्दी** | [العربية](README.ar.md) | [Español](README.es.md)

अपना नाम (handle) लें, लिंक जोड़ें और साझा करने के लिए एक सार्वजनिक पन्ना पाएँ।

**लाइव डेमो:** https://linkedtreee.netlify.app/

## सुविधाएँ

- अपना handle लें, जैसे `/aapkanaam`
- 50 तक लिंक जोड़ें (वेब, ईमेल या फ़ोन), हर एक का अपना नाम और जाने-पहचाने प्लेटफ़ॉर्म के लिए आइकन
- प्रोफ़ाइल फ़ोटो अपलोड करें और खींचकर व ज़ूम करके काटने का हिस्सा चुनें
- छोटा परिचय जोड़ें
- एक क्लिक में अपने पन्ने का पता कॉपी करें

## किससे बना है

Next.js 16, Prisma, Supabase पर PostgreSQL और Tailwind CSS 3, Netlify पर होस्ट किया गया।

## अपने कंप्यूटर पर चलाएँ

```bash
npm install
cp .env.example .env    # set DATABASE_URL and DIRECT_URL
npx prisma db push      # creates the tables
npm run dev
```

## एनवायरनमेंट वेरिएबल

दोनों कनेक्शन स्ट्रिंग Supabase डैशबोर्ड में **Connect** के नीचे मिलती हैं।

```env
# Transaction pooler (port 6543), used by the running app
DATABASE_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Session pooler (port 5432), used by prisma db push and migrate
DIRECT_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:5432/postgres"
```

## Netlify पर डिप्लॉय करना

1. रिपॉज़िटरी जोड़ें। `main` पर हर push अपने आप डिप्लॉय होता है।
2. Site configuration, Environment variables में दोनों वेरिएबल डालें।
3. टेबल बनाने के लिए अपने कंप्यूटर से एक बार `npx prisma db push` चलाएँ।

## मुफ़्त डेटाबेस को जागता रखना

Supabase 7 दिन तक इस्तेमाल न होने पर मुफ़्त प्रोजेक्ट को रोक देता है। [Keep Supabase Alive](.github/workflows/keep-alive.yml) वर्कफ़्लो रोज़ उसे क्वेरी करता है। इसके लिए रिपॉज़िटरी में `DATABASE_URL` नाम का सीक्रेट चाहिए। रुका हुआ प्रोजेक्ट पिंग से नहीं जागता: Supabase डैशबोर्ड से उसे बहाल करें, और कनेक्शन स्ट्रिंग बदली हो तो अपडेट करें।

## योगदान और सुरक्षा

पुल रिक्वेस्ट खोलने से पहले [CONTRIBUTING.md](CONTRIBUTING.md) और [आचार संहिता](CODE_OF_CONDUCT.md) पढ़ लें। सुरक्षा से जुड़ी समस्याएँ निजी तौर पर बताएँ, तरीका [SECURITY.md](SECURITY.md) में लिखा है।

## लाइसेंस

सर्वाधिकार सुरक्षित। कोड पढ़ने के लिए सार्वजनिक है, लेकिन लिखित अनुमति के बिना आप इसे कॉपी, बदल, दोबारा वितरित या बेच नहीं सकते। देखें [LICENSE](LICENSE)।

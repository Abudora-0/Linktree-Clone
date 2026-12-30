# LinkTree Clone

[English](README.md) | [اردو](README.ur.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | **Español**

Reserva un nombre, añade tus enlaces y obtén una sola página pública para compartir.

**Demo:** https://linkedtreee.netlify.app/

## Funciones

- Reserva tu propio nombre, por ejemplo `/tunombre`
- Añade hasta 50 enlaces (web, correo o teléfono), cada uno con su etiqueta y un icono para las plataformas conocidas
- Sube una foto de perfil y arrástrala y amplíala para elegir el recorte
- Añade una biografía corta
- Copia la dirección de tu página con un clic

## Hecho con

Next.js 16, Prisma, PostgreSQL en Supabase y Tailwind CSS 3, alojado en Netlify.

## Ejecutarlo en local

```bash
npm install
cp .env.example .env    # set DATABASE_URL and DIRECT_URL
npx prisma db push      # creates the tables
npm run dev
```

## Variables de entorno

Las dos cadenas de conexión están en el panel de Supabase, en **Connect**.

```env
# Transaction pooler (port 6543), used by the running app
DATABASE_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Session pooler (port 5432), used by prisma db push and migrate
DIRECT_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:5432/postgres"
```

## Desplegar en Netlify

1. Conecta el repositorio. Cada push a `main` se despliega.
2. Añade las dos variables en Site configuration, Environment variables.
3. Ejecuta `npx prisma db push` una vez desde tu máquina para crear las tablas.

## Mantener activa la base de datos gratuita

Supabase pausa un proyecto gratuito tras 7 días sin actividad. El flujo [Keep Supabase Alive](.github/workflows/keep-alive.yml) lo consulta cada día. Necesita un secreto del repositorio llamado `DATABASE_URL`. Un proyecto pausado no se reactiva con una consulta: restáuralo desde el panel de Supabase y actualiza la cadena de conexión si ha cambiado.

## Contribuir y seguridad

Lee [CONTRIBUTING.md](CONTRIBUTING.md) y el [código de conducta](CODE_OF_CONDUCT.md) antes de abrir un pull request. Informa de los problemas de seguridad en privado, como se explica en [SECURITY.md](SECURITY.md).

## Licencia

Todos los derechos reservados. El código es público para que se pueda leer, pero no puedes copiarlo, modificarlo, redistribuirlo ni venderlo sin permiso por escrito. Consulta [LICENSE](LICENSE).

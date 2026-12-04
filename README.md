This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Portfolio operations

The contact form requires `RESEND_API_KEY` and `CONTACT_EMAIL` in the production environment. Set `CONTACT_FROM_EMAIL` to an address on a domain verified in Resend. If Resend rejects a message, the form now shows an error and the direct email address.

The downloadable CVs are generated from `content/cv.md` (English) and `content/cv-pt.md` (Portuguese). Markdown links in those files become clickable links in the PDFs. After editing either file, install ReportLab and run `python scripts/generate_cv.py`, then commit both updated PDFs in `public/cv/`. The English PDF keeps its existing URL; the Portuguese PDF is served at `/cv/fernanda-goncalves-cv-pt.pdf`.

### Testemunhos com moderação

Os visitantes podem enviar testemunhos pelo formulário. O envio fica `pending` e apenas os aprovados são exibidos. O email de quem enviou só aparece no painel privado e não é incluído na API pública.

1. Crie um projeto Supabase e execute `database/portfolio_testimonials.sql` no SQL Editor.
2. Num terminal privado, execute `node scripts/create-testimonial-admin-secret.mjs`. Guarde a palavra-passe gerada; o script apresenta-a uma única vez.
3. Configure no Vercel as variáveis `TESTIMONIAL_SUPABASE_URL` (Project URL), `TESTIMONIAL_SUPABASE_SECRET_KEY` (secret API key, apenas no servidor), `TESTIMONIAL_ADMIN_EMAIL`, `TESTIMONIAL_ADMIN_PASSWORD_HASH` e `TESTIMONIAL_SESSION_SECRET`. Nunca use prefixo `NEXT_PUBLIC_` nestas variáveis.
4. Configure `TESTIMONIALS_ENABLED=true` e faça um novo deploy. O formulário e a ligação no menu ficam ocultos até todas as variáveis estarem configuradas.
5. Aceda a `/admin/testimonials/login` com o email configurado e a palavra-passe gerada. Pode aprovar, rejeitar ou devolver testemunhos ao estado pendente.

Guarde as chaves e a palavra-passe fora do repositório. As rotas do servidor são as únicas que usam a chave Supabase. Os envios têm limite de três por IP em 24 horas; as tentativas de acesso falhadas ao painel têm limite de cinco por IP em 15 minutos.

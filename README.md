# filipenoman.com.br

Site pessoal de Luiz Filipe Noman: portfólio (PT, EN e ES) e blog. Roda de graça no GitHub (Actions + Pages), sem servidor.

- **Portfólio:** `/` (português), `/en/` e `/es/`. O conteúdo fica em `src/i18n/pt.ts`, `en.ts` e `es.ts`; o que é igual nos três idiomas (contatos, certificações, ferramentas) fica em `src/i18n/shared.ts`.
- **Blog:** `/blog/`, com página por assunto (`/blog/tag/...`), RSS em `/rss.xml` e imagem de compartilhamento gerada para cada post. O link do Blog entra no menu, no rodapé e no sitemap quando houver o primeiro post publicado.
- **Currículo:** existe só em PDF, um por idioma, gerado a cada publicação por `scripts/cv-pdf.mjs` a partir de `src/components/Cv.astro` (uma coluna, títulos padrão, para sistemas de recrutamento). Os textos ficam em `experience`, `skills` e `education` de `pt.ts`, `en.ts` e `es.ts`; o que estiver entre `**asteriscos**` sai em negrito. Os endereços `/cv/`, `/en/cv/` e `/es/cv/` levam direto ao PDF. O arquivo `public/CV_LuizFilipeNoman.pdf` é o PDF antigo, feito no Word, guardado só como cópia: na publicação ele é substituído pelo gerado.
- **Página inicial:** os textos da home (abertura, o que ele faz, trajetória, cases, formação e contato) ficam em `src/i18n/home.ts`. As perguntas frequentes, o resumo e os textos do currículo ficam em `src/i18n/extra.ts`. O detalhe completo de cada cargo e as competências ficam em `pt.ts`, `en.ts` e `es.ts` e aparecem no currículo.
- **Buscadores e IAs (SEO e GEO):** dados estruturados (Person, ProfilePage, FAQPage, BreadcrumbList e lista de cases) em `src/lib/schema.ts`; `/llms.txt` e `/llms-full.txt` resumem o perfil para assistentes de IA; `/resume.json` e `/en/resume.json` trazem o currículo no formato JSON Resume. Tudo é gerado a partir dos mesmos textos do site, então não precisa editar à parte. O `robots.txt` libera os robôs do Google, Bing e dos assistentes de IA (ChatGPT, Claude, Perplexity, Gemini, Meta AI e outros). A cada commit publicado, o passo **indexnow** avisa o Bing (base do ChatGPT Search e do Copilot) de que o site mudou; a chave dele é o arquivo `.txt` de nome aleatório em `public/` e não deve ser apagada. A data de atualização no sitemap e nos dados estruturados é a do último commit.
- **Visual:** fundo branco, uma coluna, fonte Inter (servida pelo próprio site). Os estilos ficam em `src/styles/global.css`.
- **Painel de voos:** continua em `voos.filipenoman.com.br`, no repositório `voos-rao`.

## Publicar um post

1. No GitHub, abra a pasta `src/content/blog` e clique em **Add file → Create new file** (funciona pelo celular também).
2. Dê ao arquivo o nome do endereço que você quer, sem acentos e sem espaços, terminando em `.md`. Ex.: `agentes-de-ia-na-pratica.md` vira `filipenoman.com.br/blog/agentes-de-ia-na-pratica/`.
3. Cole o modelo de `_modelo.md`, preencha e troque `draft: true` por `draft: false`.
4. Clique em **Commit changes**. Em 1 ou 2 minutos o post está no ar.

Campos do cabeçalho:

| Campo | Para que serve |
|---|---|
| `title` | Título do post |
| `description` | Resumo de 1 ou 2 frases (lista do blog, Google e LinkedIn) |
| `date` | Data de publicação. **Data futura agenda o post**: o site é refeito todo dia às 09:07 e ele entra no ar sozinho. Para escolher a hora: `2027-01-10T08:00:00-03:00` |
| `tags` | Assuntos, ex.: `["IA", "Produto"]` |
| `draft` | `true` deixa o post escondido |
| `linkedin` | `true` publica no LinkedIn usando a descrição; um texto entre aspas publica com esse texto |
| `hashtags` | Hashtags do post no LinkedIn, sem o `#` |
| `cover` / `coverAlt` | Capa opcional. Sem capa, o site gera uma imagem com o título |

Imagens dentro do post: envie para `public/blog/` e use `![descrição](/blog/arquivo.jpg)`.

Também dá para pedir ao Claude ("publica um post no meu blog sobre ...") com o GitHub conectado: ele cria o arquivo aqui.

## LinkedIn

O site já tem botão de compartilhar em cada post e as imagens de prévia que o LinkedIn usa. Além disso, o GitHub pode **publicar no seu perfil sozinho** todo post novo com `linkedin: true`. Para ligar (uma vez, uns 15 minutos):

1. Em [linkedin.com/developers/apps](https://www.linkedin.com/developers/apps), clique em **Create app**. O LinkedIn pede uma página de empresa associada: use uma sua ou crie uma.
2. Na aba **Products** do app, adicione **Share on LinkedIn** e **Sign In with LinkedIn using OpenID Connect**.
3. Na aba **Auth**, em *OAuth 2.0 tools*, abra o **Token generator**, marque os escopos `openid`, `profile` e `w_member_social`, autorize e copie o token.
4. Neste repositório: **Settings → Secrets and variables → Actions → New repository secret**, nome `LINKEDIN_ACCESS_TOKEN`, valor = o token.
5. Teste em **Actions → Site → Run workflow**, marcando *LinkedIn: só simular*. O log mostra o que seria publicado.

Como funciona: depois de cada publicação do site, o passo **linkedin** procura posts com `linkedin` ligado, que não sejam rascunho, que já tenham chegado à data e que tenham até 7 dias. Publica cada um uma única vez, com o link e a imagem do post, e anota em `.github/linkedin/publicados.json` para não repetir.

**O token do LinkedIn vale 60 dias.** Quando vencer, o passo linkedin falha com o aviso "token expirou": gere outro (passo 3) e atualize o secret (passo 4). O site em si continua no ar normalmente.

Opcional, em *Variables*: `LINKEDIN_VERSION` (versão da API, formato AAAAMM; o padrão é 202609) e `LINKEDIN_AUTHOR_URN` (`urn:li:person:...`, se não quiser que seja descoberto pelo token).

## Colocar no ar (uma vez)

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Secrets and variables → Actions → Variables → New repository variable:** nome `CONTACT_EMAIL`, valor = o e-mail que aparece em Contato. (Ele fica fora do código; sem essa variável, o site mostra só WhatsApp e LinkedIn.)
3. **Actions → Site → Run workflow** (ou faça qualquer commit). Em 2 minutos o site abre em `https://nomanfilipe.github.io/`.
4. **Settings → Pages → Custom domain:** `filipenoman.com.br` → Save.
5. **No Registro.br** (filipenoman.com.br → DNS → Editar zona), mantenha o registro do `voos` e acrescente:

   | Tipo | Nome | Valor |
   |---|---|---|
   | A | (vazio) | 185.199.108.153 |
   | A | (vazio) | 185.199.109.153 |
   | A | (vazio) | 185.199.110.153 |
   | A | (vazio) | 185.199.111.153 |
   | AAAA | (vazio) | 2606:50c0:8000::153 |
   | AAAA | (vazio) | 2606:50c0:8001::153 |
   | AAAA | (vazio) | 2606:50c0:8002::153 |
   | AAAA | (vazio) | 2606:50c0:8003::153 |
   | CNAME | www | nomanfilipe.github.io |

6. Quando o GitHub confirmar o domínio (minutos a algumas horas), marque **Enforce HTTPS**.

Recomendado: verificar o domínio na sua conta do GitHub (**Settings da conta → Pages → Add a domain**), que pede um registro TXT no Registro.br e impede que outra conta use o seu domínio.

## Rodar no computador

```bash
npm install
npm run dev      # http://localhost:4321 (mostra também os rascunhos)
npm run build    # gera o site e os PDFs do currículo em dist/ (precisa do Google Chrome)
```

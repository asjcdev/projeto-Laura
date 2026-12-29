# Mundo das Sílabas da Laura

Um aplicativo educativo, leve e colorido em português brasileiro para ajudar a **Laura Tobias da Cunha** a aprender vogais, sílabas, juntar sílabas para formar palavras e escrever o próprio nome usando o teclado do notebook, figuras ilustradas, **ElevenLabs (IA)** com cache em memória e **voz guiada 100% offline** como fallback.

## Como abrir no computador

Não precisa instalar nada nem rodar servidor!

1. Dê um duplo clique no arquivo **`index.html`**.
2. Ele abre direto no **Google Chrome** ou **Microsoft Edge** no Windows.
3. Funciona offline com os **2.377 clipes MP3** em `audio/`. Se quiser usar a **ElevenLabs** no modo local (`file://`), cole sua chave `sk_...` em **⚙️ Pais → Chave da API ElevenLabs** (ela fica salva apenas no seu navegador).

## Publicar online de graça (GitHub + Vercel) com segurança

Este projeto já inclui um proxy serverless seguro em `api/tts.js` e `api/voices.js`. Assim, **sua chave da ElevenLabs nunca vai para o GitHub nem aparece no navegador** de quem abre o link!

1. **Suba o projeto para o GitHub** (repositório público ou privado — nenhuma chave secreta está no código!).
2. Acesse **[vercel.com](https://vercel.com)**, entre com sua conta do GitHub e clique em **Add New → Project** → escolha o repositório `Projeto-Laura`.
3. Antes de finalizar (ou em **Project Settings → Environment Variables**), adicione a variável:
   - **Name:** `ELEVENLABS_API_KEY`
   - **Value:** sua chave `sk_...` da ElevenLabs (com *Restringir Chave* desligado ou `Text to Speech` + `Voices: Read` ativados).
4. Clique em **Deploy**.
5. Envie o link gerado (`https://...vercel.app`) para sua família testar no notebook, tablet ou celular!

## Os 3 modos de brincar e aprender

- **Formar Palavras (22 Níveis · 890 palavras)**:
  - **Nível 1 — Vogais**: 50 palavras começando com **A, E, I, O, U**.
  - **Níveis 2 a 22 — Todas as 21 Consoantes (`B` a `Z`)**: grupos silábicos mostrando a sílaba alvo no **INÍCIO**, no **MEIO** e no **FIM** das palavras, com digitação amigável sem exigir acentos no teclado.
- **Meu Nome (`LAURA TOBIAS DA CUNHA`)**: guia a Laura sílaba por sílaba até completar o nome inteiro e ganhar um diploma especial (também tem modo **Primeiro Nome (`LAURA`)**).
- **Aprender Sílabas**: famílias silábicas (`B, C, D, F, G, L, M, N, P, S, T, V`) com `A, E, I, O, U` e exemplos visuais.

## Área dos Pais (`⚙️ Pais`)

- **Foto / Avatar da Criança**: envie a foto da Laura (salva só neste computador, com moldura e coroa 👑) ou volte para a **Princesinha** padrão.
- **Tipo de Voz**: alterne entre **ElevenLabs (IA)** (com 9 vozes prontas + botão para carregar da conta), **Voz Offline (MP3)** e **Navegador**.
- **Velocidade da fala**, destaque da tecla no teclado, letra clarinha nas caixinhas, efeitos sonoros e reset de estrelinhas.

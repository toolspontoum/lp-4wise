# LOG DE SOMA E VETO (A Memória de Regras Inquebráveis)

**Data de Início:** Fevereiro 2026
**Objetivo:** Evitar refações irritantes e preservar o legado das decisões de Design e Negócio para o projeto `lp_4wise`. Todo ajuste exige leitura prévia e assentamento neste log.

---

## 🚫 VETOS ABSOLUTOS (O que NUNCA fazer) 🚫

1.  **[LAYOUT] Sobreposição Grosseira na Hero (O Bug do Texto e Imagem):** 
    *   **Erro Passado:** Usar `position: absolute` na imagem da equipe e max-widths relativos no texto, fazendo um atropelar o outro em telas de 13/14 polegadas.
    *   **Proibição:** Nunca usar posicionamento solto para elementos-chave laterais da Hero.
    *   **Solução Travada:** Uso obrigatório de Grid ou Flex rigoroso para segregação espacial (Blindagem Física do Layout).

2.  **[DESIGN] Fundo 3D Abstrato e Intrusivo (As Ondas, O Oceano, Espaço de Nave):**
    *   **Erro Passado:** Usar materiais (`MeshStandardMaterial`), fumaças opacas, ou partículas abstratas circulando que destoam da autoridade de Finanças ou engasgam o dispositivo rodando "no ar".
    *   **Proibição:** Sem vídeos/abstrações frenéticas e sem elementos geométricos voadores (ex: quadrados atravessando a tela, anos 90).
    *   **Solução Travada:** O Fundo 3D será ancorado, arquitetônico, com opacidade mínima (Wireframes no breu) e rotações atreladas à ação primária do cliente (ex: vinculadas ao seu Scroll).

3.  **[COPY] Abstração Poética x Finanças (Salsichões de Texto):**
    *   **Erro Passado:** Usar linguagem "Coach" da montanha alta ("Anatomia absoluta do lucro"). Fazer parágrafos monstruosos que quebram o design nas caixas do site ("Salsichão de Texto").
    *   **Proibição:** Poesia barata e massas de texto sem formatação.
    *   **Solução Travada:** Balas de ponta (Bullet points finos invisíveis), frases C-Level focadas em dor e ganho pecuniário. Escaneabilidade acima de tudo.

4.  **[DESIGN] "Cara de IA" / Cards Genéricos Básicos:**
    *   **Erro Passado:** Formatações simples com Paddings aleatórios gerando brancos vazios desequilibrados ("Retome a cabine" boiando no alto).
    *   **Solução Travada:** O design usará Escala Visual Extrema, espaço negativo (preto intencional, não falha matemática) e contraste de fonte `Gigante x Thin`.

---

## ✅ SOMAS E INSIGHTS ESTABELECIDOS (O que SEMPRE manter) ✅

1.  **[UX] Autoridade B2B Cinematográfica (A Vibe de Global Event):**
    *   A landing page retrata um evento premium, raro, blindado. A copy tem escassez tangível (Corte de 25 Pessoas) e se comunica como uma "Aplicação" financeira, não uma venda de bilhete qualquer.
    *   A iluminação é focada e direcional no escuro, sugerindo revelação.
2.  **[LAYOUT] Performance Primeiro:**
    *   Animações elegantes sempre usam o eixo Z e Y (Translates) para forçar o limite sem esfolar CPU corporativa.
3.  **[ESTRUTURA] Arquivos de Comando:**
    *   O agente SEMPRE precisa auditar este repositório e os MDs antes de mudar o CSS/HTML.

## 📝 REGISTRO DE ATUALIZAÇÕES FUTURAS 📝
*(Inserir resumos de cada interação e a aprovação ou negação do humano a partir daqui)*

- [24-Fev-2026] Criação da Arquitetura de MDs para proteção do Design Premium e Copy Corporativa. (Aguardando implementação visual do "Apple Event").

## 🛠️ ANÁLISE DE RISCO TÁTICO (Rodada 2 - A Rejeição da Simplicidade) 🛠️
*   **Ação Tomada (VETO DO USUÁRIO):** O usuário rejeitou violentamente a primeira tentativa de "Escala Vazia" (Diagnóstico e Entregáveis). O feedback foi claro: "Simplicidade de merda, muito simples, lixo. Quero premium cinematográfico que impacte."
*   **Análise do Erro:** Eu confundi minimalismo escasso com "texto solto num fundo preto". Um evento brilhante (Tomorrowland/Apple) não tem telas "vazias e chatas", tem **Dioramas Visuais**: uso de luzes volumétricas, textos mascarados (`-webkit-text-stroke`), elementos que grudam na tela ao descer a página (`position: sticky`), revelação de imagens escuras em hover e barras de detecção de rolagem.
*   **O Novo Plano de Ataque (A Proposta "Apple Keynote"):**
    1.  **"O Diagnóstico" (Sticky Scroll):** Vou usar CSS `position: sticky`. Do lado esquerdo da tela, um número massivo VAZADO (tipo 300px, font border apenas) ficará cravado e travado enquanto o usuário desce a página. Do lado direito, os textos das dores sobem como créditos de cinema, iluminando-se apenas quando passam pelo centro da tela.
    2.  **Luzes de LED Vitrines (Cinematic Glows):** A seção de "Entregáveis" não será mais uma lista seca. Usarei divisórias de bordas irradiantes flexíveis e imagens em preto-e-branco profundo (`filter: grayscale(1)`) que só se revelam quando o mouse varre o foco por cima.
    3.  **Tensão de Margens:** Uso intenso de larguras em `vw` garantindo que o limite do texto encoste perfeitamente no alinhamento da Hero (750px safe zone), mas o design visual escorra pela tela toda (Fullscreen Impact).

## 🛠️ ANÁLISE DE RISCO TÁTICO (Rodada 3 - Sincronização e Replicação "Vercel") 🛠️
*   **Ação Tomada:** O usuário amou o Diorama e as linhas 1px (estilo Vercel), mas apontou o óbvio: O brilho estava no cursor (`:hover`), não no scroll. Vou trocar CSS para depender de `.active` e criar um `IntersectionObserver` que varre as seções. Também aplicarei o mesmo grid Vercel a TODAS as seções (Facilitadores, Cronograma, etc), destruindo os `.glass-panel` que restaram.
*   **Conflito com Vetos Checado:** Não onero a CPU com eventos pesados de transição de hardware, uso CSS em classe `.active` injetada via Observer nativo. Garantia de Performance.
*   **Riscos e Mitigações:**
    1.  *Risco (Jank de Scroll):* Detectar scroll para adicionar classes pode criar lags se calcular a cada pixel. Em vez de ler `window.scrollY` para o Diorama, usarei o **IntersectionObserver API** travado num limiar (e.g. `rootMargin: "-40% 0px -40% 0px"`). O navegador faz isso nativamente via GPU, sem jank.
*   **Status do Protocolo:** Em execução. Escalando o Diorama/Vercel Grid para toda a página.

## 🛠️ ANÁLISE DE RISCO TÁTICO (Rodada 5 - Absolute Abyss e Motor de Glow) 🛠️
*   **Ação Tomada:** O usuário relatou furos no scrolljacking do Diorama, apontando o sumiço precoce da luz no "01, 02". Interrompi o uso de margens engessadas do `IntersectionObserver` e criei uma equação puramente matemática via Javascript que acende o diorama exatamente de acordo com os limites físicos da tela. Simultaneamente, implementei a mecânica *Vercel Spotlight Glow*: as bordas reagem à posição exata do cursor via X/Y, banindo os vidros esfumaçados amadores e mergulhando toda a página numa base sólida e profunda de Abyssal Black (`#020409`), preservando as linhas arquitetônicas de 1px.
*   **Conflito com Vetos Checado:** Não onerei a renderização de placa de vídeo. Retirei a propriedade de "scale" da transição CSS do hover para que o Javascript mexa o spotlight de forma purificada, usando a regra `will-change: transform`.
*   **Riscos e Mitigações:**
    1.  *Risco (Lag no Evento MouseMove):* O processamento excessivo em "mousemove" poderia ser fatal pra bater nos 60fps.
    2.  *Mitigação:* Islei o cálculo para ocorrer *apenas* quando o mouse está dentro do container filho (não leio a tela inteira, leio o card `hovered`). Se futuramente der lag em displays monstruosos de freq. alta, enclausurarei usando `requestAnimationFrame` simples).
*   **Status do Protocolo:** O design desceu pra esfera S-Tier. Escuridão e focos móveis interativos instalados.

## 🛠️ ANÁLISE DE RISCO TÁTICO (Rodada 6 - Awwwards Darkness e Refatoração Preditiva) 🛠️
*   **Ação Tomada:** O usuário vetou imediatamente as modulações antigas (glass panels cinzentos e textos vagos do Parallax) argumentando desalinhamento com a diretriz principal da Hero Section (ThreeJS Negro/Navy). Atendi a exigência estrita: O padrão `.glass-panel` e `.vercel-card` de todas as seções ("Retome a Cabine", "Entregáveis", "FAQ" e "Checkout") foram convertidos para Absolute Black (`#000`), suportados por linhas arquitetônicas brutais ("1px solid rgba(255,255,255,0.05)"). O Parallax Break foi reconstruído usando a premissa de *Apple Event Keynote*: Absolutamente escuro e blindado por tipografia imensa ("A intuição gera picos..."). A seção *Entregáveis* teve todo seu HTML refatorado de `led-card` antigo para o novo paradigma unificado `.vercel-grid`.
*   **Conflito com Vetos Checado:** Nenhuma sobrecarga de GPU. O "blur" do CSS foi descartado de elementos repetitivos, alinhando a máxima estética com a máxima performance de renderização do Google Chrome. O Parallax de números (Diorama) e Hero foram matematicamente isolados da atualização.
*   **Status do Protocolo:** Página com grid Vercel uniforme e "Dark Mode Absoluto" operante.

## 🛠️ ANÁLISE DE RISCO TÁTICO (Rodada 7 - Absorção de Estrutura: Clínica Plena) 🛠️
*   **Ação Tomada:** Sob o comando exato de absorver a maturidade estrutural de arquitetura limpa (Plena Saúde), reescrevi os vetores espaciais da aplicação. 1) Injetei a classe de Tipografia **Monospace** (`.kicker`, labels de cards, e numeração `// 01`) gerando o Binômio (Mono x Sans Serif), o que expulsa a aparência de blog amador e traz o frame de "interface de precisão". 2) Rasguei o grid padrão `.asym-grid` que antes era 50/50 e impus a proporção brutal de 40/60 (4fr/6fr), aumentando drasticamente o White Space (Negative Space) para ancoragem de leitura de luxo. 3) Aumentei o clamp global de padding de seções para garantir respiro corporativo massivo. 4) Instalei a engine CSS de `.ambient-deep-glow` e espalhei-a por trás das ancoragens essenciais (Entregáveis, Cronograma, Checkout) para atingir os desfoques colossais `blur(120px)`, envelopando o absoluto preto em bolsões orgânicos de luz tecnológica.
*   **Conflito com Vetos Checado:** O Risco de perder aderência Mobile pelo espaço em branco extra foi estancado no `@media (max-width: 1024px)`, onde todo o bloco reverte para o Grid padrão 1fr compacto, preservando a leitura vertical intacta para o Executivo segurando um celular.
*   **Status do Protocolo:** Arquitetura Plena de Luxo combinada com o Motor Vercel Escuro. A UI de $497 pulou para percepção de ticket de $4,997.

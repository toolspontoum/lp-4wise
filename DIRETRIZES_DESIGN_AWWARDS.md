# Diretrizes de Design Awwards (O Espetáculo Global C-Level)

## 1. Visão Arquitetônica Central
O evento deixou de ser um "cursinho online" para ser o **"Apple Event" da Gestão Financeira**. A Landing Page deve transpirar peso, dinheiro institucional, luxo e estabilidade irredutível.
**Referência Implícita:** Apresentações de Keynote globais (Tomorrowland/Stripe/Apple).

## 2. A Lei do Espaço Negativo (Escala Vazia)
*   **A Regra do Abismo:** O vazio (preenchimentos enormes de fundo negro/navy) NÃO é erro, é a base do luxo. As informações não precisam preencher a tela inteira.
*   **Contraste Brutal de Tipografia:** Títulos principais (H1, H2) serão MASSIVOS, ultra-pesados e curtos. Descrições (parágrafos) e metadados serão MINÚSCULOS, espaçados (`letter-spacing` alto) e cirurgicamente posicionados. Nunca usar parágrafos longos estilo "salsichão". O executivo não lê, ele *escaneia*.

## 3. Composição de Cores e Iluminação
*   **Navy Base (`#030712`):** Um azul noturno impenetrável que absorve a luz e cria profundidade de cinema.
*   **Iluminação Volumétrica (Light Flares):** Uso de brilhos sutis Ciano (`#00e5ff`) e Ouro (`#f9d423`), aplicados como realces cirúrgicos, como refletores em fumaça de show, ou apenas detalhes finos de borda (1px). NUNCA usar essas cores sólidas em blocos grandes.

## 4. Comportamento UI / UX (Scroll Mapping)
*   **Parallax Independente (Slow Motion):** Imagens, tipografias e fundos correm em trilhos de velocidades diferentes (translados suaves do eixo Y) para causar peso físico na tela.
*   **Zero Mouse-Jacking:** É proibido roubar o scroll nativo do cliente. A página desce com fluidez normal (sem delay forçado no botão de rolagem do mouse), e as animações acompanham passivamente.
*   **Performance via GPU:** Fade-ins (`opacity`) e Deslocamentos (`transform: translate3d`) são obrigatórios nas classes de `reveal`. NADA que onere a CPU (refluxo de layout) no scroll repetitivo. `backdrop-filter` deve ser utilitário, não aplicado em backgrounds totais para não dropar os FPS.

## 5. Geometria Dinâmica de Fundo (The Background Anchor)
*   **Veto Absoluto a Formas Aleatórias Voadoras (Clichê Anos 90).**
*   **O Novo Padrão de Prestígio:** Monolitos, Grades Arquitetônicas ou "Skylines" Geométricos *paralíticos*. Eles devem existir lá atrás em wireframe fino (opacity 5-10%), fundidos no negro. 
*   **Reação ao Scroll:** Eles não rodam autonomamente descontrolados. Eles giram atrelados microscópicamente ao scroll da página, emanando o sentimento de "Controle Total do Usuário". Elevando a autoridade da entrega.

## 6. Proibição de Estruturas Genéricas
*   Acabou a era das caixas de CSS empilhadas lado a lado ("Cards de IA"). Seções B2B serão tratadas com grids assimétricas (1.2fr x 0.8fr, sobreposições de camadas, linhas divisórias finas vazando as margens) para parecer um painel interativo de dados reais ou painéis de navegação espacial high-end.

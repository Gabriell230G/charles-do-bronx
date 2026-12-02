# Charles do Bronx · site conceito v5 · "a faixa"

A v5 refaz os detalhes que o Gabriel apontou na v4. As versões anteriores continuam intactas nas pastas ao lado.

## O que mudou na v5

- **Barra do topo:** "a faixa" virou **Índice** (ícone de menu + palavra), com as 7 listras e um contador "3/7". Na primeira listra que acende, aparece por 4 segundos a dica "Cada listra é uma luta. Ela acende quando você passa por ela". Passando o mouse, a dica aparece de novo.
- **Fotos das lutas viraram esteiras:** andam sozinhas, **aceleram quando você rola a página** (e voltam se você rola para cima), param com o mouse em cima e aceitam arrastar e rolagem lateral do touchpad. O número da luta fica fixo na ponteira, à direita.
- **Carta da pesagem do UFC 274:** Charles recortado inteiro (sem cortar o rosto) numa carta com moldura dourada, selo "Campeão peso-leve", cartel 32-8 e 10 vitórias seguidas naquele dia. A carta inclina com o mouse com brilho holográfico. Quando o visor passa de 155, o carimbo vermelho "Acima do peso" bate na carta, o selo de campeão apaga e a carta perde a cor.
- **Lutas:** número gigante vazado (01 a 07) atrás de cada título, etiqueta alinhada ao topo do texto (sem buracos de layout) e textos longos da etiqueta em caixa normal.
- **Parede das 17:** agora são **cartas que viram** uma a uma, com número, ano, adversário, evento, golpe e round/tempo na ponteira. Filtros por golpe (Mata-leão 6, Guilhotina 4, Anaconda 3, Chave de braço 1, Outras 3). As de Lee, Poirier e Gaethje levam de volta à luta no site.
- **Instituto:** a faixa branca desenhada saiu. Agora duas faixas de verdade se cruzam correndo em sentidos opostos: a preta dele ("Faixa preta desde 2010 · 17 finalizações no UFC") e a branca das crianças ("Instituto Charles do Bronx · Jiu-jítsu de graça · Guarujá · Desde 2012"). Ao lado, três fatos do Instituto.
- **Cartel:** virou uma linha do tempo como a do Hugo: filtros (Tudo 49, Vitórias 37, Derrotas 11, Finalizações 22, Nocautes 10, Decisões 5, Com bônus 20, Títulos 4), ano gigante fixo ao lado com régua de anos, e cada luta numa etiqueta com resultado, adversário, método, bônus e, na ponteira, round, tempo e o **cartel dele depois daquela luta**. A faixa da linha enche de ouro conforme você desce. As 12 lutas antes do UFC entraram também.
- **Rodapé:** "DO BRONX" gigante que se preenche ao chegar, faixa com as 7 listras, as 7 lutas como atalhos, números da carreira, a "finalização da visita" virou uma carta com botão "Sortear outra" e "Voltar ao topo".
- **Ícone da aba:** uma luva de luta creme com punho preto e faixa dourada, sobre o vermelho da ponteira. Lê bem até em 16 px.

## As três intros

Escolha pelo endereço. Sem nada no endereço, abre a da entrada.

| Endereço | Intro | Três versões (veja acima). Na do nó, a faixa entra, é amarrada e sobe para virar a barra do topo |
|---|---|
| `index.html?intro=entrada` | **A entrada.** Fumaça no escuro e "Vicente de Carvalho ➜ Houston" se embaralhando. O Charles aparece só como silhueta contra uma luz por trás, um feixe de refletor varre a tela, a luz acende nele e o "DO BRONX" cai atrás com tremor. A intro acende o próprio topo, então não há corte nenhum |
| `index.html?intro=nocaute` | **O nocaute.** UFC 262, round 2. JAB, DIRETO e CRUZADO DE ESQUERDA (o golpe favorito dele, segundo o UFC) caem na tela como socos, com linhas de impacto e tremor. A visão fecha até apagar, e o site "acorda" desfocado e escuro até ficar nítido |
| `index.html?intro=no` | **O nó.** As duas metades da faixa preta entram pelos lados, o nó se forma com um puxão forte (tremor e onda), as pontas caem balançando, a ponteira com as 7 listras desliza e "Charles" se escreve na letra das tatuagens. A faixa sobe e vira a barra do topo |

Para trocar a intro padrão, mude `'entrada'` na linha `var v = ...` do `js/main.js`.

## Textos corrigidos na v4

- Instituto: "Desde 2012, ele dá" virou **"Desde 2012, passa a faixa adiante"**.
- Ferguson: "em cima de Tony Ferguson" e "não saiu de baixo" viraram **"Uma aula de jiu-jítsu para Tony Ferguson"** e "passou os três rounds se defendendo".
- Holloway: "ficou por cima quase a luta inteira" virou **"controlou quase a luta inteira"**.
- Legendas: as fotos de Lee e Makhachev no chão diziam "O fim", mas não dá para garantir que são do momento da finalização. Agora dizem "No chão".

Site estático, sem build. Abra o `index.html` direto no navegador ou suba a pasta inteira na Vercel, Netlify ou GitHub Pages.

```
index.html     a história em 9 cenas
cartel.html    cartel completo luta por luta, números e fontes
404.html       "Essa página bateu"
css/style.css  sistema visual, movimento, celular
js/main.js     intro, relógio do UFC 262, balança, fases do ouro, listras, fitas, parede, menu
fonts/         Londrina Solid, Host Grotesk e Mrs Saint Delafield em woff2, embutidas
img/           fotos recortadas no tamanho exato, em webp, todas com o mesmo tratamento
ROTEIRO-v1.md  logline, arco, cenas, textos e mapa de fotos
```

## O conceito em uma frase

**O site é a faixa do Charles: cada luta é uma listra, e o ouro só aparece quando ele ganha o cinturão.**

Tudo que ele conquistou foi amarrado na cintura: a faixa branca de graça aos 12, a faixa preta em 2010, o cinturão peso-leve em 2021 e o BMF em 2026. O pior momento também foi na cintura: o cinturão perdido na balança por meia libra.

## Onde a faixa aparece

| Parte | Como |
|---|---|
| Topo | Charles recortado da pesagem do UFC 262, punhos erguidos, na frente de um "DO BRONX" gigante. Atrás dele passa a faixa, com a ponteira e as 7 listras. O contorno do nome passa por cima do corpo, então o nome se lê inteiro mesmo com ele na frente. As três camadas (nome, faixa, Charles) se mexem em profundidades diferentes com o mouse; parado ou no celular, se mexem sozinhas |
| Intro | Três versões (veja acima). Na do nó, a faixa entra, é amarrada e sobe para virar a barra do topo | **O mata-leão.** "Encaixou o mata-leão" se embaralha, e a contagem de 01 a 17 (as finalizações no UFC) acelera como batimento enquanto a visão se fecha pelas bordas e a faixa é apertada. No 17, três batidas: a tela treme e uma onda de impacto sai do centro a cada uma. Depois solta: a visão abre de uma vez, clarão branco, a tela se parte na linha da faixa e ela sobe para virar a barra do topo |
| Barra do topo | É a faixa: tecido com costura e a ponteira vermelha com 7 listras, uma por luta, que se acendem conforme a leitura (a da derrota para Makhachev acende em cinza). O centro mostra o capítulo atual, embaralhando |
| Menu | A ponteira abre "a faixa" em tela cheia, com as 7 lutas |
| Capítulos | Cada luta começa com a faixa sendo puxada de um lado ao outro da tela, com o número na ponteira |
| Fichas | Cada luta tem uma **etiqueta** em forma de ponta de faixa: evento e resultado no tecido, round e tempo na ponteira e, quando foi finalização, as 17 marcas com a daquela luta acesa ("finalização 14 de 17") |
| Fotos | As fotos de cada luta ficam **costuradas numa fita** que se arrasta (Antes ➜ Durante ➜ O fim), terminando na ponteira com o número da luta |
| Origem | Uma faixa branca desenhada que se costura e vira preta (12 anos ➜ 2010) |
| Fecho | A próxima luta (UFC 335) é uma etiqueta grande, e a parede das 17 finalizações se destrava com as 7 listras acesas |
| Instituto | A faixa branca do começo volta: o jiu-jítsu de graça que ele ganhou aos 12 é o que ele dá desde 2012 |
| 404 e rodapé | Faixa solta ("Essa página bateu") e faixa com brilho passando |

## A cor como evento

- Até o UFC 262, o site é tinta e osso, e **todas as fotos são preto e branco**.
- **Momento assinatura:** o relógio de round fica preso na tela e corre com a rolagem (Round 1 até 5:00, Round 2 até 0:19). No 0:19 há um clarão, "Campeão" entra em ouro, a faixa do topo fica dourada e as fotos ganham cor.
- **Na balança do UFC 274**, o visor sobe de 154,0 para 155,5 lb nas três tentativas. Ao passar do limite, o ouro **escorre** da faixa e as fotos voltam ao preto e branco.
- **Contra Holloway**, quando os três 50-45 aparecem, o ouro volta.

## Sistema

- Cores tiradas das fotos por k-means: tinta #0B0A0A, carvão #151312, osso #EDE6DA, ouro do cinturão #E0A93B (ouro escuro #7A5410 para texto sobre osso), ponteira #5A1A16.
- Fontes: **Londrina Solid** (impacto: nome, números, palavras-chave), letra de cartaz feita à mão e desenhada no Brasil, com cara de lambe-lambe de rua e não de transmissão de TV. **Host Grotesk** no texto. E **Mrs Saint Delafield** como "a mão" dele: a cursiva fina das tatuagens (como o "Tayla" no peito), usada só no nome "Charles". Nenhuma das três foi usada nos outros sites.
- Fotos: mesmo tratamento em todas (curva, preto quente, branco osso, leve dessaturação e grão), para não parecer mural de agências diferentes.

## Segredo e desbloqueio

- **Segredo:** a cada visita o rodapé mostra uma "finalização da visita" diferente, sorteada entre as 17.
- **Desbloqueio:** a parede das 17 finalizações fica apagada até as 7 listras da faixa se acenderem (ou até clicar em "Acender agora").

## Movimento contínuo

Camadas do topo em profundidade e luz de arena seguindo o mouse (parado ou no celular, andam sozinhas), trilho das lutas de 2010 a 2017 correndo, marca da finalização pulsando nas etiquetas, fotos de tela cheia em leve paralaxe, faixa do Instituto respirando, brilho na faixa do rodapé. Com "reduzir movimento", tudo fica mais lento, não parado.

## Rolagem nativa

Ficou de fora a biblioteca de rolagem suave (Lenis). A Régua pede rolagem nativa, e os momentos presos na tela (relógio e balança) funcionam melhor com ela.

## Conferido

- Playwright em 1440×900 e 390×844: zero rolagem lateral, 4 fontes carregadas, nenhum erro no console.
- Sem JavaScript: tudo visível, fotos em cor, relógio parado em 0:19 com "Campeão".
- Teclado: Tab chega na ponteira, Enter abre o menu com foco no primeiro item, Esc fecha.
- Todos os fatos vêm do `Dossiê Charles do Bronx.md` (25/11/2026), com fontes no `cartel.html`.

## Nota na Régua

| Critério | Nota | Por quê |
|---|---|---|
| Conceito | 9,5 | Um objeto real e só dele (a faixa) em intro, barra, menu, capítulos, fichas, fotos, origem, Instituto e 404 |
| Fio narrativo | 9 | Origem, subida, topo, queda (balança e Makhachev), volta (Holloway). Três detalhes plantados e colhidos: o médico, a faixa branca e o Holloway de 2015 |
| Tipografia | 9,5 | Duas famílias com papéis fixos, mais a cursiva das tatuagens como assinatura. Nada de letra genérica de esporte |
| Cor | 9,5 | Base + ouro, e o ouro aparece, escorre e volta junto com a história |
| Movimento | 8,5 | Cada movimento tem função. Rolagem medida em ~48 fps no teste automático; dá para ganhar mais tirando a máscara da luz do topo do quadro a quadro |
| Interação | 9 | Relógio, balança, fitas arrastáveis, menu-faixa, segredo e parede |
| Intro | Três versões (veja acima). Na do nó, a faixa entra, é amarrada e sobe para virar a barra do topo | 9,5 | É uma finalização de verdade (aperto, batidas, soltura), nasce do recorde de 17 e vira a barra do topo sem corte |
| Transições | 9 | Faixa puxada, tela partida, ouro que escorre |
| Rolagem e ritmo | 8,5 | Cerca de 5 minutos; alterna cenas intensas e respiros. A página é longa por causa das duas cenas presas na tela |
| Acabamento | 9 | Celular desenhado, teclado, foco, contraste, sem JS, alt em todas as fotos |
| **Total** | **9,1** | Nenhum critério abaixo de 8 |

## Pendências

- **Fotos da origem:** não há foto dele criança, de kimono, em Guarujá ou no Instituto. Hoje essas cenas são tipografia e faixa desenhada. Se aparecerem, entram ali.
- **Gamrot:** a Wikipedia diz face crank e o UFC.com diz mata-leão (marcado com * na parede e no cartel).
- **UFC 335 (12/12/2026):** depois da luta, atualizar a etiqueta da próxima listra, o cartel e a parede (se for finalização, vira a 18ª).
- **Ferguson:** o site diz "três rounds de jiu-jítsu", com base no título do ge que você mandou e na foto da chave de braço.

## O que mudou na v6

- Número gigante de cada luta (01 a 07) aparece inteiro, logo abaixo da barra da luta, sem ser cortado
- Foto de tela cheia começa colada na barra da luta, sem o espaço preto antes
- Menos espaço vazio entre o fim da esteira e a próxima luta
- Fotos de tela cheia enquadradas nos rostos (Ferguson, Poirier, Holloway, relógio do Chandler e frase do leão), inclusive em monitor grande
- Legenda da foto com mais contraste
- Prêmio do UFC 262 escrito como "Comeback of the Year" (tirou o "por cima")

## O que mudou na v7 (leitura rápida)

- Cada título agora conta o que aconteceu sozinho, sem precisar ler o parágrafo
  - Luta 1 ➜ Em casa, finalizou na luta principal
  - Luta 2 ➜ 8ª vitória seguida, agora sobre Tony Ferguson
  - Luta 4 ➜ Defendeu o cinturão contra Poirier
  - Luta 5 ➜ Perdeu o cinturão na balança (com a regra explicada antes do número: precisava pesar no máximo 155 libras)
  - Luta 6 ➜ Perdeu para Makhachev e quase parou
  - Luta 7 ➜ A revanche, 11 anos depois
- Barra de cada luta mostra o nome do adversário em vez do nome do evento
- Índice com o resumo de cada luta em uma linha
- Lista dos anos depois do Makhachev com "venceu" e "perdeu" escritos por extenso
- Frase-guia depois das 11 vitórias: daqui para baixo, 7 lutas contam essa virada

## O que mudou na v8 (cada luta com formato próprio)

- Luta 1 ➜ desenho do ginásio visto de cima, com todas as cadeiras vazias e "Público 0": foi o primeiro evento do UFC sem torcida, por causa da pandemia
- Luta 2 ➜ a sequência de 8 vitórias desde 2018 acendendo uma a uma, com o Ferguson como a 8ª
- Luta 3 ➜ relógio (mantido)
- Luta 4 ➜ três quadros grandes: troca de golpes, mata-leão de pé e cinturão defendido (no lugar da foto cheia e da esteira)
- Luta 5 ➜ balança (mantida)
- Luta 6 ➜ gráfico sobe e desce dos anos seguintes (venceu, perdeu...) que termina com a linha dourada da volta
- Luta 7 ➜ ecos de 2015 e 2026, controle e juízes (mantido)
- Animações rápidas: o título aparece na hora e ganha um sublinhado; a barra da luta entra em meio segundo

## O que mudou na v9

- Luta 1: o ginásio vazio foi refeito. Agora é o Nilson Nelson visto do alto, em perspectiva, com arquibancada em fileiras, setores, corredores e túneis, o octógono com grade iluminado por um foco de luz e o placar pendurado no centro
- Quando a cena aparece, as cerca de 11 mil cadeiras acendem e o placar sobe até 11.000. Depois elas se apagam uma a uma até o placar marcar 0, em vermelho
- Legenda nova: cabem cerca de 11 mil pessoas (Wikipedia: 11.105 lugares desde 2017; Secretaria de Esportes do DF via Jornal de Brasília: 11 mil)

## O que mudou na v10

- Luta 1: o ginásio vazio agora acompanha a rolagem, como o relógio do Chandler. A tela fica parada enquanto a pessoa rola
  - O ginásio enche cadeira por cadeira e o placar sobe até 11.000
  - Lotado: o ginásio pisca e o placar fica dourado com "LOTADO"
  - Depois o público vai embora até o placar marcar 0 em vermelho, e só então a página segue
- Frase de cada fase embaixo da arena e uma barrinha dourada de progresso
- Funciona mesmo com as animações do Windows desligadas (antes o site pulava direto para o 0)

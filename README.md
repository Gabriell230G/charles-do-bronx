<div align="center">

<img src="readme/capa.svg" alt="Charles do Bronx: ouviu de um médico que não poderia fazer esporte e virou o maior finalizador da história do UFC" width="100%">

<br>

<img src="readme/selos.svg" alt="Selos: Página de fã, não oficial; A história em 7 lutas; 3 intros; Cartel luta por luta; Sem build; Do celular ao desktop" width="100%">

<br>

<a href="https://gabriell230g.github.io/charles-do-bronx/"><img src="readme/botao-site.svg" alt="Abrir o site" height="44"></a>&nbsp;
<a href="https://gabriell230g.github.io/charles-do-bronx/cartel.html"><img src="readme/botao-cartel.svg" alt="Cartel completo" height="44"></a>&nbsp;
<a href="LEIA-ME.md"><img src="readme/botao-diario.svg" alt="Diário de bordo" height="44"></a>

</div>

<br>

> [!NOTE]
> **Página conceito de fã, não oficial.** Feita como estudo de design, texto e front-end, sem ligação com o Charles Oliveira, com o UFC ou com o Instituto Charles do Bronx. Os dados vão até 25/11/2026, com as fontes de cada luta no cartel.

## O site é a faixa

Tudo que o Charles conquistou foi amarrado na cintura: a faixa branca que ganhou de graça aos 12 anos, a faixa preta em 2010, o cinturão peso-leve em 2021 e o BMF em 2026. O pior momento da carreira também foi na cintura, quando perdeu o título na balança por meia libra.

Então o site inteiro é a faixa dele. **Cada luta é uma listra**: são 7, presas na ponteira vermelha do topo, e cada uma acende quando você passa por ela. A página é em preto e branco até o round 2 do UFC 262. Quando o relógio chega a 0:19, ele vira campeão e o ouro aparece. Na balança do UFC 274, o ouro escorre da faixa e as fotos perdem a cor. Contra o Holloway, com os três 50-45, ele volta.

## Brasília, 2020

A luta em casa, contra o Kevin Lee, foi a primeira da história do UFC sem torcida. No site, a arena enche cadeira por cadeira enquanto você rola a página, e depois apaga até o placar marcar zero.

<div align="center">

<img src="readme/arena.svg" alt="A arena de Brasília enche até 11 mil lugares e esvazia até zero, porque a pandemia fechou os portões" width="100%">

</div>

## Phoenix, 2022

Para continuar campeão, ele precisava pesar no máximo 155 libras. A carta da pesagem inclina com o mouse e, quando o visor passa do limite, o carimbo bate.

<div align="center">

<img src="readme/balanca.svg" alt="A pesagem do UFC 274: o limite era 155 libras e ele marcou 155,5" width="100%">

</div>

## As 17

O menino que não podia fazer esporte tem o recorde de finalizações do UFC. No fim das 7 lutas, as 17 viram uma a uma, com filtro por golpe.

<div align="center">

<img src="readme/parede.svg" alt="As 17 finalizações do Charles no UFC, em cartas que viram" width="100%">

</div>

## Por dentro do site

<div align="center">

<img src="readme/telas.svg" alt="As telas do site, no computador e no celular" width="100%">

</div>

## Os detalhes

<div align="center">

<img src="readme/detalhes.svg" alt="Os detalhes do site: três intros, índice de 7 listras, esteiras de fotos, relógio do UFC 262, balança, parede das 17, cartel completo, finalização da visita e página 404" width="100%">

</div>

## A identidade

<div align="center">

<img src="readme/identidade.svg" alt="Paleta e fontes do site" width="100%">

</div>

As cores saíram das fotos dele. A **Londrina Solid** é letra de cartaz feita à mão, desenhada no Brasil, com cara de lambe-lambe de rua e não de transmissão de TV. A **Mrs Saint Delafield** é a cursiva fina das tatuagens e aparece só no nome "Charles".

## Como funciona por dentro

| Parte | O quê |
|---|---|
| **Estrutura** | `index.html` com a história em 9 cenas, `cartel.html` com as 49 lutas e `404.html`, sem framework e sem etapa de build |
| **Estilo** | CSS puro, com variáveis, `clamp()` e cenas presas na tela com `position: sticky` |
| **Movimento** | JavaScript puro: o relógio e a balança correm com a rolagem, a arena é desenhada em SVG e as fotos andam em esteiras |
| **Rolagem** | Nativa do navegador, sem biblioteca de rolagem suave |
| **Sem JavaScript** | Tudo continua visível, com as fotos em cor e o relógio parado em 0:19 |
| **Fontes** | Londrina Solid, Host Grotesk e Mrs Saint Delafield, em `fonts/` |

## Rodar no seu computador

```bash
git clone https://github.com/Gabriell230G/charles-do-bronx.git
cd charles-do-bronx
python3 -m http.server 8080   # e abra http://localhost:8080
```

> [!TIP]
> O site tem três intros. Sem nada no endereço abre a da entrada. Para ver as outras, use `index.html?intro=nocaute` ou `index.html?intro=no`.

```text
charles-do-bronx/
├── index.html     a história em 9 cenas
├── cartel.html    as 49 lutas, os números e as fontes
├── 404.html       "Essa página bateu"
├── LEIA-ME.md     o diário de bordo, versão por versão
├── README.md      este arquivo
├── css/           a faixa, o ouro e o movimento
├── fonts/         Londrina Solid, Host Grotesk e Mrs Saint Delafield
├── img/           as fotos, todas com o mesmo tratamento
├── js/            intros, relógio, balança, arena, parede e cartel
└── readme/        os cartões animados deste README
```

## Fontes e licenças

| O quê | De onde |
|---|---|
| **Lutas e números** | UFC.com, Wikipedia, ESPN e imprensa, com a fonte de cada luta no `cartel.html` |
| **Fotos** | Usadas como referência neste estudo de fã. Pertencem aos seus autores |
| **Fontes** | Londrina Solid, Host Grotesk e Mrs Saint Delafield, licença SIL Open Font |

Página conceito sem fins comerciais. Se alguém citado aqui quiser alguma mudança, é só pedir.

## Quem faz

<div align="center">

<a href="https://www.linkedin.com/in/gabrielvasconcellosgomes"><img src="readme/botao-linkedin.svg" alt="LinkedIn de Gabriel Vasconcellos Gomes" height="44"></a>

<br><br>

<img src="readme/rodape.svg" alt="Charles do Bronx, por Gabriel Vasconcellos Gomes" width="100%">

</div>

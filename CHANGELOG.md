# Noite Sem Fim: histórico de mudanças

As versões mais novas ficam em cima.

## 1.17.2 · 17/11/2026 · Botão Loja e endereço no compartilhar

### Mudanças
- Na tela inicial, o botão "Códex da Noite" agora se chama **Loja** e fica logo abaixo do Jogar, em cima de Desafios Diários.
- O botão **Configurações** saiu do canto de cima e virou o último botão do menu, embaixo do Tesouro Real. No celular deitado, os botões ficaram um pouco mais juntos para caber tudo sem encostar no rodapé.
- O cartão de compartilhar resultado agora mostra o endereço do jogo, noite-sem-fim.pages.dev, embaixo. O texto que vai junto com a imagem também traz o endereço, para quem receber poder abrir e jogar.

## 1.17.1 · 16/11/2026 · Escolha de mapa mais simples e Cemitério novo

### Balanceamento
- **Os pactos da loja ficaram um terço mais fracos.** Os preços continuam os mesmos. Cada nível agora dá:
  - Vitalidade: +7 de vida máxima (antes +10)
  - Poder: +3,5% de dano (antes +5%)
  - Agilidade: +2,5% de velocidade (antes +4%)
  - Atração: +10% de alcance de coleta (antes +15%)
  - Sabedoria: +5,5% de experiência (antes +8%)
  - Cobiça: +7% de ouro (antes +10%)
- Quem já comprou pactos fica com os mesmos níveis, mas o bônus de cada nível passa a ser o novo.

### Rock Girl
- **Visual novo, no mesmo estilo dos outros heróis:** cabelo preto comprido com mecha rosa, jaqueta de couro sobre blusa rosa, calça jeans rasgada, coturnos e guitarra preta e rosa. Ela continua do mesmo tamanho dos outros e anda abrindo os pés como eles.

### Cemitério
- **Novos elementos no chão, no estilo "Velas e ossos":**
  - O pote redondo virou uma ânfora de barro com alças.
  - O castiçal virou um grupo de três velas derretidas, com um brilho redondo no lugar do quadrado.
  - A cruz de pedra virou uma cruz de madeira cravada num monte de terra.
  - As lápides pequenas do chão ganharam uma caveira, o que deixa as tumbas amaldiçoadas mais fáceis de reconhecer.
- **Tumba amaldiçoada:** o quadrado verde em volta sumiu. Agora aparecem exclamações verdes em cima dela: três pulando quando você chega perto e uma piscando quando você está longe.

### Mudanças
- **Nova tela de escolha de mapa, em carrossel.** Um mapa por vez, grande e animado, com o nome e as caveiras de dificuldade em cima da imagem. Troque de mapa pelas setas, deslizando o dedo sobre o mapa, tocando nas bolinhas ou com as setas do teclado.
- Tudo cabe numa tela só, sem rolar, no celular deitado, no celular em pé e no computador.
- Saíram o título, a descrição longa, o texto de vida extra e a lista de inimigos. Ficou só uma linha com o perigo do mapa.
- O Modo Pesadelo virou um botão pequeno na barra de baixo. Ligado, ele deixa a moldura vermelha e mostra o que muda numa linha. Se ainda estiver bloqueado, um aviso diz como liberar.
- O botão do Familiar só aparece quando você já tem algum.
- Mapas bloqueados também aparecem no carrossel, com o cadeado e o que falta vencer, e o botão Começar fica apagado neles.

## 1.17.0 · 14/11/2026 · O Bêbado

### Novidades
- **Novo herói: Bêbado (650 de ouro).** O último cliente da taverna: careca com topete, nariz vermelho, bochechas rosadas, barba por fazer, regata manchada, suspensório e uma garrafa verde na mão.
  - **Bônus, Cambaleante:** 15% de chance de um golpe passar direto, porque ele cambaleia na hora certa. Aparece "CAMBALEOU!" em cima dele.
  - **Ataque básico, Vômito:** um jato de vômito cai à frente e espalha, fere todos na área e deixa os monstros lentos. No chão fica uma poça borbulhante que continua ferindo e atrasando quem pisa nela por quase 2 segundos. Cada nível do ataque solta um jato a mais.
  - **Habilidade, Champagne! (20s):** a rolha voa e um jato de espuma dourada sai para a frente por 3 segundos, como um lança-chamas. O jato fere e empurra os monstros para longe e acompanha a direção em que ele anda.

## 1.16.3 · 13/11/2026 · Esquiva no Shift

### Mudanças
- **No computador, a esquiva agora fica no Shift** (esquerdo ou direito). Q e C continuam funcionando para quem já se acostumou.
- O Shift deixou de ativar a habilidade especial, que continua no Espaço e no E.
- O tutorial, a dica do começo da partida, o aviso "ESQUIVE!" do Lich e do Ceifador e o rodapé da tela inicial agora falam em Shift.

## 1.16.2 · 13/11/2026 · Esquiva no tutorial

### Correções
- **O tutorial agora ensina a esquiva.** Antes, a primeira partida ensinava a andar, as magias e as gemas, mas a dica da esquiva só aparecia a partir da segunda partida, por poucos segundos. Quem jogava pela primeira vez não aprendia a esquivar.
- O tutorial tem 4 passos: **Mova-se**, **Esquive**, **Suas magias são automáticas** e **Pegue as gemas**.
- No passo da esquiva, um anel pulsa em volta do herói com o comando escrito em cima. No celular: "toque com outro dedo"; no computador: "aperte Q". A noite só começa depois de andar e testar a esquiva. Quem não esquivar em 15 segundos segue o tutorial assim mesmo.
- Quem já fez o tutorial pode ver de novo pelo botão "Ver o tutorial de novo" nas Configurações.

## 1.16.1 · 13/11/2026 · Fonte certa no site novo

### Correções
- **Fonte do jogo no Cloudflare Pages:** no site novo (noite-sem-fim.pages.dev), as letras de pixel não carregavam e o jogo aparecia com a fonte padrão do sistema. O jogo procurava a fonte num arquivo que não vem junto no site. O Cloudflare respondia com a página do jogo no lugar do arquivo, e o jogo achava que a fonte existia. Agora o jogo confere se o que chegou é mesmo uma fonte; se não for, baixa do Google Fonts, como já fazia no Netlify.
- O site ganhou uma página de "não encontrado" (`404.html`). Endereços que não existem mostram um aviso com um botão para voltar ao jogo.

## 1.16.0 · 13/11/2026 · Rock Girl

### Novidades
- **Nova heroína: Rock Girl (750 de ouro).** Morena de cabelo comprido e ondulado, regata preta com caveira, gargantilha, saia xadrez vermelha, meia rasgada, coturnos e uma guitarra em V roxa. Ela é desenhada com mais detalhe que os outros heróis, mas ocupa o mesmo espaço na tela. Ao andar, as pernas se abrem a cada passo, como nos demais.
  - **Bônus, Ritmo:** magias e ataque básico recarregam 8% mais rápido.
  - **Ataque básico, Nota Musical:** uma nota rosa e brilhante que balança no ar, deixa um rastro de brilhos e atravessa 2 inimigos. Cada nota toca um som diferente da escala, e cada nível do ataque solta uma nota a mais.
  - **Habilidade, Solo de Guitarra (22s):** por 5 segundos ela toca um solo. Duas notas saem a cada décimo de segundo em espiral para todos os lados, com uma luz de palco em volta dela. Ela continua andando durante o solo.

## 1.15.4 · 13/11/2026 · Lich perigoso e dica de esquiva

### Mudanças
- **Lich com magias mais perigosas:**
  - **Anéis Profanos:** agora são dois anéis de projéteis. O segundo sai logo depois, mais rápido e encaixado nos buracos do primeiro.
  - **Cruz Profana:** a cruz mira em você e gira em quatro ondas seguidas, varrendo o campo em volta do Lich.
  - **Túmulos Erguidos:** os túmulos fecham um anel colado em você e, logo depois, cai um no meio. Para sair, esquive por cima do anel.
- **Dica de esquiva:** quando o Lich ou o Ceifador aparecem, logo depois da apresentação a tela mostra "ESQUIVE!" por alguns segundos. A dica explica o comando (no computador, a tecla Q; no celular, tocar com outro dedo) e avisa que os ataques desse chefe são rápidos.
- No teste com o robô, quem só anda leva cerca de 3 vezes mais dano do Lich do que antes; quem esquiva no momento certo não leva nada.

## 1.15.3 · 13/11/2026 · Lich e Ceifador mais exigentes

### Mudanças
- **Lich e Ceifador avisam mais rápido:** a área marcada no chão aparece com metade do tempo original, e os avisos mais curtos têm 0,6 segundo. Só andando, nem sempre dá tempo de sair; a esquiva passa a ser importante contra esses dois.
- O Rei da Noite Eterna, a Rainha Aranha e o Dragão continuam como na 1.15.1, com aviso de no mínimo 0,85 segundo.

## 1.15.2 · 13/11/2026 · Esquiva e habilidade andando (celular)

### Melhorias
- **Esquivar sem parar de andar:** com um dedo andando, toque com outro dedo em qualquer lugar da tela e o herói esquiva na direção em que está indo. Os dois toques rápidos com o herói parado continuam funcionando.
- As dicas da tela inicial e do começo da partida explicam o jeito novo.

### Correções
- **Habilidade especial andando:** no celular, o botão da habilidade não respondia enquanto um dedo estava na tela para andar. Agora responde na hora do toque, mesmo andando.
- Um segundo dedo na tela não toma mais o controle do movimento do primeiro.

## 1.15.1 · 13/11/2026 · Chefes com o ritmo de antes

### Mudanças
- Do segundo chefe em diante, os chefes voltam a usar as habilidades no ritmo de antes da 1.15.0: cerca de 25 por minuto.
- Continua só o aviso mais longo: a área marcada no chão aparece com quase o tempo original antes da magia cair, e nunca menos de 0,85 segundo.
- O dano dos chefes nunca mudou: é o mesmo em todas essas versões.

## 1.15.0 · 13/11/2026 · Chefes mais justos e baú com sorteio de relíquia

### Mudanças
- **O Lobisomem saiu do jogo.** Quem tinha comprado recebe as 850 moedas de volta automaticamente na próxima vez que abrir o jogo, com um aviso na tela. Partidas antigas com ele continuam no Ranking.
- **Caçadora de Vampiros no mesmo tamanho dos outros heróis.** Ela foi redesenhada menor, mantendo o chapéu de abas, o casaco vinho e a besta de prata.
- **Novo jeito de andar para todos os heróis:** a cada passo os pés se abrem para os lados, como já acontecia com a Caçadora. Vale no jogo, na tela inicial e na escolha de herói.

### Chefes mais fáceis de desviar
- Do segundo chefe em diante (Rainha Aranha, Lich, Dragão e os que voltam depois), o aviso no chão dura quase o tempo original, em vez da metade. Nenhum ataque avisa com menos de 0,85 segundo.
- Eles também usam as habilidades com menos frequência: cerca de 15 por minuto, antes eram 25.
- No teste com o robô desviando, o dano levado dos ataques avisados caiu cerca de 80% contra a Rainha Aranha e 60% contra o Lich e o Dragão.
- O primeiro chefe, o Rei da Noite Eterna, continua como estava.

### Baú do chefe
- A roleta do baú agora só mostra magias que você já liberou. Antes apareciam também magias ainda bloqueadas.
- **Sorteio da relíquia:** depois das melhorias, a relíquia é sorteada na frente do jogador. O ícone e o nome giram entre as relíquias que você ainda não tem e param na sorteada, com um brilho dourado. O botão "Pegar tudo" aparece no fim do sorteio.

### Correções
- **Tela inicial no celular:** a moldura do contador de ouro ficava encostada na borda direita e era cortada nos celulares de cantos arredondados. Agora ela fica à mesma distância da borda que o botão Configurações.

## 1.14.3 · 11/11/2026 · Etiqueta "Bloqueado"

### Correções
- **Escolha seu herói:** a etiqueta "Bloqueado" era cortada ("BLOQ...") nos heróis de nome comprido, como Ladino das Sombras e Caçadora de Vampiros. Agora ela fica presa na borda de cima do painel, sempre inteira. Com a tela deitada, vai para o canto esquerdo, para não ficar embaixo do contador de ouro.
- Se um nome não couber na largura da tela, a letra diminui até ele aparecer inteiro.

## 1.14.2 · 11/11/2026 · Seus heróis na tela inicial

### Melhorias
- **Tela inicial:** todos os heróis que você já desbloqueou aparecem juntos no chão do cemitério, embaixo do menu. Cada herói novo que você compra entra no grupo.
  - Antes só apareciam 6 heróis fixos, e os bloqueados viravam sombras quase invisíveis. Agora os bloqueados não aparecem.
  - Quando não cabem numa fila, formam fileiras: os primeiros (do mais barato ao mais caro) ficam na frente, e as fileiras de trás aparecem um pouco mais altas e mais escuras.
  - Os heróis do lado direito olham para o centro.

## 1.14.1 · 11/11/2026 · Heróis em ordem de preço

### Melhorias
- **Escolha seu herói:** ao tocar em Jogar, os heróis aparecem do mais barato ao mais caro. A ordem é Mago Aprendiz (grátis), Midas, Walker, Pyromania, Alquimista, depois os de 650, os de 750 (incluindo a Caçadora), os de 850 (incluindo o Lobisomem) e, por último, a Arcanista. Os pontinhos embaixo do nome seguem a mesma ordem.

## 1.14.0 · 11/11/2026 · A Caçadora e o Lobisomem

### Novidades
- **Novo herói: Caçadora de Vampiros (750 de ouro).** Chapéu de abas, casaco vinho e uma besta de prata.
  - **Bônus:** +25% de dano contra chefes e elites.
  - **Ataque básico, Besta de Prata:** um virote prateado com rastro de luz que atravessa até 3 inimigos. Ganha um virote a mais por nível do ataque.
  - **Habilidade, Chuva de Estacas (24s):** marca o chefe por perto (ou o maior grupo de monstros) com um círculo prateado que segue o alvo. Logo depois, 22 estacas de prata caem do céu, ferem e atordoam os monstros por meio segundo. O chefe sente o dano, mas não fica atordoado.
- **Novo herói: Lobisomem (850 de ouro).** Fera roxa de olhos vermelhos, desenhada com mais detalhes que os outros heróis.
  - **Bônus:** +20 de vida máxima. Na Lua de Sangue fica 30% mais forte e 20% mais rápido, e brilha em vermelho. Com ele, a Lua de Sangue aparece mais vezes.
  - **Ataque básico, Garras:** três rasgos vermelhos em leque à frente.
  - **Habilidade, Uivo da Lua (28s):** uiva com ondas de choque vermelhas, fere, empurra e atordoa quem está em volta. Depois vira fera por 8 segundos: fica maior, com contorno vermelho, 40% mais rápido, e as garras passam a acertar em volta com quase o dobro de força.
## 1.13.2 · 11/11/2026 · Texto da Onda

### Correções
- **Descrição da Onda:** agora fala em "onda azul com crista de espuma", como ela aparece no jogo. Antes dizia "onda escura", o que não combinava com o visual.

## 1.13.1 · 11/11/2026 · Meteoro em brasa

### Melhorias
- **Nova animação do Meteoro:** agora cai uma rocha escura com rachaduras de lava acesas, girando, envolta num brilho laranja que ilumina o chão e os monstros. Ela deixa um rastro de brasas e fumaça.
- **Impacto:** clarão quente, pedaços de rocha voando e quicando, nuvem de poeira, brasas subindo e uma cratera com a borda brilhando. O fogo no chão, o dano e a área continuam iguais.
- Vale também para a evolução Apocalipse. No celular, o número de partículas é menor para não pesar.

## 1.13.0 · 11/11/2026 · Tutorial da primeira noite

### Novidades
- **Tutorial rápido na primeira partida:** caixas curtas, no estilo da Pausa, ensinam passo a passo enquanto você joga.
  1. **Mova-se:** no celular, arrastar o dedo; no computador, W A S D ou setas. O relógio e os monstros só começam depois do primeiro passo.
  2. **Suas magias são automáticas:** uma seta aponta para a magia no HUD.
  3. **Pegue as gemas:** uma seta aponta para a gema mais próxima no chão. Termina quando você sobe de nível pela primeira vez.
  4. **Muito bem!:** lembra de escolher melhorias e sobreviver até o amanhecer.
- **Rever o tutorial:** nas Configurações, o botão "Ver o tutorial de novo" ativa o tutorial para a próxima partida.
- Quem já tinha jogado antes desta versão não vê o tutorial automaticamente.
- Durante o tutorial, a dica da esquiva espera a próxima partida.

## 1.12.2 · 11/11/2026 · Onda mais calma

### Melhorias
- **A Onda anda mais devagar:** cerca de 30% mais lenta. O trajeto agora dura pouco mais de 1 segundo, e dá para ver a onda atravessar a horda. O alcance, o dano e o empurrão continuam iguais.

## 1.12.1 · 11/11/2026 · Barra do celular e chama do nível

### Melhorias
- **O nível do herói agora aparece numa chama de alma azul**, no lugar da caveira, ao lado da barra de experiência. A chama tremula e solta faíscas azuis que sobem e somem. O número é branco com contorno escuro, para ler bem sobre a chama.

### Correções
- **A barra de notificações do celular (hora, bateria) não cobre mais o jogo.** O HUD (nível, barra de experiência, magias, tempo), os menus, a pausa, a loja e os avisos começam logo abaixo dela. As setas que apontam para o chefe e o baú também respeitam a barra. A barra de gestos, embaixo, também é respeitada. No computador nada muda.

## 1.12.0 · 11/11/2026 · Magia nova: Onda

### Novidades
- **Onda (magia grátis, elemento água):** uma onda azul-escura sai na direção em que você anda, abre enquanto avança, acerta cada inimigo uma vez e arrasta a horda um pouco para trás. O chefe leva o dano, mas não é empurrado. Por ser dano em área, passa pelo escudo do Legionário.
- **Inimigos molhados:** quem é atingido pela Onda fica molhado por alguns segundos, pingando água e com uma poça nos pés.
- **Sinergia Condutor (Onda + Relâmpago):** o Relâmpago causa +30% de dano em inimigos molhados.
- **Evolução Tsunami (Onda no nível 8 + Botas Aladas):** duas ondas de uma vez, para frente e para trás, mais largas, mais longas e mais fortes.
- **Equilíbrio:** contra a horda, no nível 5, rende o mesmo que o Orbe Arcano. É a magia grátis mais fraca contra chefe: o valor dela é empurrar a horda.

## 1.11.1 · 11/11/2026 · Pyromania

### Melhorias
- **A heroína Pyra agora se chama Pyromania.** Só o nome mudou; habilidades, preço e progresso continuam iguais.

## 1.11.0 · 11/11/2026 · Chefes justos e Necromancer equilibrado

### Balanceamento
- **Todo ataque de chefe avisa com pelo menos 0,6 segundo de antecedência.** A Investida do Senhor da Noite avisava com só 0,3 s, e o primeiro círculo da Chuva de Sangue caía em cima do herói com 0,48 s: não dava tempo de reagir. Quando um ataque tem vários avisos em sequência, a sequência inteira é adiada junto, mantendo a ordem. O dano e a velocidade dos chefes não mudaram.
- **O primeiro chefe da noite (2:00) ataca no ritmo antigo**, uma magia a cada 4 segundos em vez de 2. Os chefes seguintes continuam rápidos.
- **Necromancer:** no máximo 5 aliados erguidos ao mesmo tempo (era 10), e o dano dos aliados caiu de 1,5 para 1,25 vez o do monstro original. Os 5 esqueletos do Exército dos Mortos continuam vindo além do limite.

## 1.10.1 · 11/11/2026 · Visual dos aliados e novo Esqueleto

### Melhorias
- **Novo visual do Esqueleto Guerreiro:** agora com escudo redondo de madeira, espada enferrujada erguida e tanga de pano, no mesmo estilo detalhado do Zumbi e do Brutamontes. Ele ficou do tamanho do Zumbi (a área de colisão é a mesma de antes). Vale para o inimigo, para os esqueletos do Exército dos Mortos e para o retrato no Bestiário.
- **Novo visual dos aliados do Necromancer ("contorno de alma"):** os mortos erguidos mantêm as cores do monstro, só um pouco mais escuras, com um contorno verde-neon e olhos verdes acesos. Antes eram o inimigo com um filtro verde por cima. A aura verde no chão ficou um pouco mais forte.

### Correções
- **Esqueletos do Exército dos Mortos:** com o filtro verde, os esqueletos chamados pela habilidade ficavam com pele verde e pareciam o antigo Carniçal. Agora mantêm a cor de osso.

## 1.10.0 · 11/11/2026 · Aliados do Necromancer

### Melhorias
- **Os aliados crescem junto com a noite:** vida e dano dos mortos erguidos acompanham o fortalecimento dos monstros com o tempo, o mapa, o modo Pesadelo e a Lua de Sangue. Os que já estão de pé também se atualizam, então um aliado erguido no começo não fica para trás.
- **Cada aliado luta com o poder que tinha:**
  - O Arqueiro da Legião atira 3 flechas de longe.
  - A Bruxa lança uma bola verde que explode numa pequena área.
  - A Gárgula mergulha atravessando os inimigos.
  - O Invocador de Ossos chama 2 esqueletos temporários.
  - O Carniçal Explosivo agora também pode ser erguido: ele corre até os inimigos e explode.
  - Arqueiro e Bruxa mantêm distância dos inimigos.
- **Exército dos Mortos e esqueletos do Invocador não ocupam mais vaga:** enquanto estão em campo, o Necromancer continua erguendo aliados normais até o limite de 10. O contador embaixo do herói mostra só os aliados fixos.

## 1.9.4 · 11/11/2026 · Herói sem círculo

### Melhorias
- **Saiu o círculo azul pontilhado em volta do herói.** Era só um enfeite de luz no chão, sem função no jogo.

## 1.9.3 · 11/11/2026 · Luz da tela

### Melhorias
- **Centro da tela um pouco mais claro:** uma luz suave em volta do herói, e a área sem escurecimento no meio ficou maior.
- **Bordas da tela bem mais escuras:** os cantos quase pretos, o que deixa o herói e os inimigos próximos em destaque. Vale também para a escuridão que aumenta com o passar da noite.

## 1.9.2 · 11/11/2026 · Experiência e desafios

### Balanceamento
- **Experiência a partir do nível 20: 33% a menos.** Cada cristal vale 67% do normal depois que o herói chega ao nível 20. Até o nível 19 nada muda.
- **Recompensas dos desafios diários dez vezes maiores:** Caçada (fácil) 150 de ouro, Resistência (médio) 250 e Caçador de Chefes (difícil) 400. Antes, 15, 25 e 40.

## 1.9.1 · 11/11/2026 · Caveira Uivante

### Mudanças
- **Necromancer com ataque novo, a Caveira Uivante:** no lugar do giro da foice, ele lança uma caveira verde que persegue o inimigo e explode numa pequena área, soltando almas. Dano de 17 na explosão, a cada 1,3 s.
- Como agora é projétil, cada nível do ataque básico dá +1 caveira (no nível 5, 5 caveiras por disparo).
- Projéteis que perseguem inimigos (Caveira Uivante e os Mísseis Arcanos do Arcanista) agora miram em inimigos diferentes quando há mais de um projétil.

## 1.9.0 · 11/11/2026 · Desafios diários

### Novidades
- **3 desafios diários no lugar do Desafio Diário antigo.** Valem em qualquer partida, com qualquer herói e mapa, e renovam à meia-noite:
  - **Fácil, Caçada:** derrote 500 monstros. Recompensa: 15 de ouro.
  - **Médio, Resistência:** sobreviva 20 minutos, somando as partidas do dia. Recompensa: 25 de ouro.
  - **Difícil, Caçador de Chefes:** derrote um chefe. Recompensa: 40 de ouro.
- A tela mostra o progresso de cada desafio, o tempo até os próximos e um botão para resgatar o ouro.
- Durante a partida aparece um aviso quando um desafio é concluído, e o botão do menu ganha um "!" enquanto houver ouro para resgatar.

### Mudanças
- O desafio antigo (herói, mapa e regra sorteados, com 45 de ouro) foi removido.
- A conquista "Disciplina" agora pede os 3 desafios de um mesmo dia.

## 1.8.3 · 11/11/2026 · Mais projéteis no ataque básico

### Balanceamento
- **Heróis que atiram projéteis ganham +1 projétil por nível do ataque básico**, em vez de mais área. No nível 5 são 4 projéteis a mais por disparo, abertos em leque. Vale para Mago Aprendiz, Midas, Walker, Cronos, Pyra, Bruxa do Pântano, Ladino das Sombras, Alquimista, Arcanista e Apostador.
- Os heróis de golpe, feixe ou pisão (Guardian, Necromancer, Berserker, Sacerdotisa, Colosso e Domadora de Feras) continuam ganhando área e alcance.
- O dano (+25% por nível) e a recarga (6% menor por nível) continuam iguais para todos.

## 1.8.2 · 11/11/2026 · Fonte do combo

### Melhorias
- **Nova fonte no combo:** o contador do lado direito, o aviso "COMBO x50!" no meio da tela e o "COMBO QUEBRADO" agora usam a Press Start 2P, a clássica letra de fliperama 8-bit.

## 1.8.1 · 11/11/2026 · Aviso de combo

### Melhorias
- **Aviso de combo no meio da tela:** os tracinhos em volta do "COMBO x25!", "x50!" e outros marcos foram trocados por faíscas e estrelinhas que sobem atrás do texto e somem.

## 1.8.0 · 11/11/2026 · Ataque básico aprimorável

### Novidades
- **O ataque básico de cada herói agora sobe de nível**, do 1 ao 5. Ele aparece como opção ao subir de nível, com o retrato do herói e a etiqueta "ATAQUE · NÍVEL".
- Cada nível dá **+25% de dano**, **6% menos recarga** e **+8% de área e alcance**. No nível 5, o ataque básico dá o dobro de dano, recarrega 24% mais rápido e cobre 32% mais área.
- O nível do ataque aparece no arsenal, no retrato do herói.
- Vale para todos os 16 heróis. O aprimoramento não ocupa espaço de magia nem de passiva.

### Balanceamento
- O Banquete automático só acontece quando o ataque básico também estiver no nível máximo.

## 1.7.0 · 11/11/2026 · Códigos de resgate

### Novidades
- **Códigos do jogo:** a tela de Configurações ganhou o campo "Códigos". Digite o código e toque em Resgatar para ganhar a recompensa. Cada código vale uma vez.
- **Primeiro código: METROPOLITANAFM**, que dá 10.000 de ouro.
- Não importa se o código é digitado com letras minúsculas ou com espaços.

## 1.6.2 · 11/11/2026 · Machadada do Berserker

### Mudanças
- **Berserker com ataque novo, a Machadada:** em vez de arremessar o machado em linha, ele crava o machado no chão à frente e acerta todos os inimigos numa área, empurrando para longe. A tela treme, o chão racha e o machado fica cravado por um instante.
- Dano de 24 por golpe (antes, 20), a cada 1,4 s (antes, 1,5 s). O bônus de dano com pouca vida continua valendo.

## 1.6.1 · 10/11/2026 · Preparação para a Play Store

### Mudanças
- **Fim do modo de teste:** heróis, mapas, magias e familiares agora começam bloqueados e são liberados com ouro, como na versão final.
- **Anúncios de verdade no app Android**, pelo Google AdMob. No navegador continua a simulação.
- **Política de privacidade** publicada no site, na página `privacidade.html`.

## 1.6.0 · 10/11/2026 · Reforços do fim da noite

### Novidades
- **3 inimigos novos nos minutos finais**, cada um com ficha no Códex:
- **Carniçal Explosivo (a partir de 6:00):** corre até você, para e explode depois de 0,75 s. Um círculo vermelho mostra a área. Se morrer com o pavio aceso, explode do mesmo jeito.
- **Arqueiro da Legião (a partir de 7:00):** fica longe e dispara 3 flechas vermelhas em leque a cada 2,4 s.
- **Gárgula (a partir de 8:00):** marca uma linha no chão e mergulha em você em alta velocidade.

### Balanceamento
- Depois dos 8:00, cerca de 1 em cada 6 inimigos comuns é um dos três novos.
- O Necromante pode levantar Arqueiros e Gárgulas como aliados.

## 1.5.0 · 10/11/2026 · Magias compradas e preços novos

### Novidades
- **Magias compradas com ouro:** 10 magias agora começam bloqueadas e são compradas no Códex, aba Magias. Enquanto não é comprada, a magia não aparece nas opções ao subir de nível.
- **Magias que já vêm liberadas:** Orbe Arcano, Aura Sagrada, Bola de Fogo, Nova Glacial e Fúria da Terra. A Ampulheta continua vindo com o Cronos.
- **Heróis pelo Códex:** a aba Heróis ganhou o botão de compra em cada linha. A compra na tela Jogar continua igual.

### Balanceamento
- **Preços novos para tudo**, pensados para levar uns 3 meses jogando cerca de 20 minutos por dia (perto de 250 de ouro por dia). A soma de tudo é 22.575 de ouro.
- **Heróis:** de 300 (Midas) a 1.000 (Arcanista). Antes, de 150 a 450.
- **Magias:** 500 (Corrente Sombria, Mordida Vampiro, Lanças de Osso, Chuva de Flechas), 600 (Raízes Famintas), 750 (Meteoro, Pilar de Luz), 800 (Buraco Negro), 900 (Tornado) e 1.000 (Relâmpago).
- **Familiares:** Coruja 550, Morcego de Estimação 600 e Gato Preto 650. Antes, 400 a 500.
- **Pactos da loja:** ficaram mais baratos, porque o ouro agora rende menos. O primeiro nível custa de 30 a 60 (antes, de 50 a 100).

## 1.4.5 · 10/11/2026 · Magias de área mais fracas

### Balanceamento
- **Magias de área: 33% menos dano**, em todos os níveis e também nas evoluções. Vale para 11 magias: Aura Sagrada, Relâmpago, Bola de Fogo, Fúria da Terra, Buraco Negro, Meteoro, Tornado, Chuva de Flechas Sombrias, Pilar de Luz Sagrada, Lanças de Osso e Raízes Famintas.
- O corte inclui o dano das chamas da Bola de Fogo e do Meteoro, a explosão final do Buraco Negro e o dano contínuo da Floresta Devastadora.
- Ficam como estavam as magias de alvo único ou projétil: Orbe Arcano, Nova Glacial, Corrente Sombria e Mordida Vampiro.

## 1.4.4 · 10/11/2026 · Abas do Códex

### Correções
- **Abas cortadas no Códex:** no computador, a aba Relíquias aparecia só com a letra "R" e a de Conquistas ficava fora da tela, sem como rolar para o lado. Agora as 9 abas aparecem sempre, em duas fileiras.
- No celular, as abas viraram uma fileira só de ícones que cabe inteira na tela, com o nome da aba aberta escrito logo abaixo. Antes, as últimas abas também ficavam escondidas.
- No Ranking, as abas dos mapas ganharam a miniatura de cada mapa.

## 1.4.3 · 10/11/2026 · Chefes mais perigosos

### Melhorias
- **Projéteis inimigos em vermelho:** as bolas de fogo da Bruxa da Névoa e os anéis de projéteis dos chefes agora são vermelhos e piscam, para não se confundirem com as magias do herói.

### Balanceamento
- **Dano dos chefes: +33%**, no toque e em todas as habilidades. Vale para todos, incluindo o Ceifador e a Lua de Sangue.
- **Velocidade dos chefes: +20%** em cima do aumento anterior. Agora andam 50% mais rápido que o valor base. O Ceifador continua na velocidade de antes.
- **Magias dos chefes preparadas na metade do tempo:** o aviso no chão dura metade do que durava, e o chefe fica parado só metade do tempo ao conjurar. Vale para todos os chefes.

## 1.4.2 · 10/11/2026 · Ouro mais raro

### Balanceamento
- **Ouro ganho jogando: 85% a menos.** Cada moeda coletada agora vale 0,15 de ouro, então 100 moedas viram 15 de ouro. O contador da partida já mostra o valor em ouro.
- O mesmo corte vale para os bônus: vitória de 150 para 23, final secreto de 500 para 75, Desafio Diário de 300 para 45 e Carta Misteriosa de 50 para 8.
- As recompensas das conquistas também caíram 85%, arredondadas de 5 em 5: vão de 10 a 150 de ouro (antes, de 50 a 1.000).
- Os preços da loja, dos heróis e dos familiares não mudaram. O ouro comprado no Tesouro Real também não.

## 1.4.1 · 10/11/2026 · Banquete automático

### Melhorias
- **Banquete automático:** quando você sobe de nível e não há mais nada para aprender, o jogo aplica o Banquete (vida cheia) sozinho e a partida segue, sem abrir a tela de escolha. Aparece só o aviso "BANQUETE!" em cima do herói.

## 1.4.0 · 10/11/2026 · Setas, reroll e chefes mais agressivos

### Novidades
- **Seta do chefe:** quando o chefe está fora da tela, uma seta vermelha na borda mostra a direção, com o retrato dele.
- **Seta do baú:** o baú do chefe e o baú de elite ganham uma seta dourada na borda enquanto estiverem fora da tela.
- **Trocar opções (reroll):** ao subir de nível, um botão troca as opções por outras. São 3 trocas por partida. No teclado, tecla R.

### Balanceamento
- **Chefes mais rápidos:** todos andam 25% mais rápido, menos o Ceifador.
- **Chefes atacam mais:** a recarga das habilidades caiu pela metade, para todos os chefes, incluindo o Ceifador e a Lua de Sangue.

## 1.3.1 · 10/11/2026 · Códex mais claro

### Correções
- **Compra no item errado:** no computador, o Códex trocava a seleção só de passar o mouse por cima de uma linha. Ao levar o mouse até o botão "Comprar", a compra ia para a última linha tocada. Agora a seleção só muda com clique, toque ou Enter. O Ranking tinha o mesmo comportamento e também foi corrigido.

### Melhorias
- **Loja do Alquimista:** cada pacto tem o próprio botão de compra na linha, com o preço. O botão fica cinza, com o preço em vermelho, quando falta ouro, e a linha mostra "Máximo" quando não há mais níveis.
- O painel do pacto mostra o bônus de agora ao lado do bônus do próximo nível, o preço, o seu ouro e quanto falta.
- Depois da compra, a linha pisca e aparece uma mensagem com o novo nível e o bônus.
- **Familiares:** cada linha tem o botão "Comprar", "Levar" ou "✓ Na partida".

## 1.3.0 · 10/11/2026 · Configurações

### Novidades
- **Configurações:** botão novo no canto do menu inicial. Dá para ajustar o volume da música e o volume dos efeitos, cada um de 0 a 100%, e silenciar tudo de uma vez.
- O jogo guarda os volumes e o silenciar. Antes, o som voltava ligado toda vez que o jogo abria.

### Melhorias
- **Baú do chefe:** a tela de recompensa foi refeita no visual da Pausa, com a roleta de 1, 3 ou 5 melhorias, a lista do que veio, a cura do baú e a relíquia encontrada.
- **Tesouro Real:** a tela de compras foi refeita no visual da Pausa, com o seu ouro no topo e o preço de cada oferta à direita. No navegador, ela avisa que as compras só funcionam no app.

## 1.2.0 · 10/11/2026 · Balanceamento

Ajustes feitos a partir de 128 partidas jogadas por um robô. Os números do teste estão em `balanceamento.md`.

### A noite
- O primeiro chefe da noite tem 20% menos vida.
- O primeiro elite aparece aos 1:30 (antes, 1:00).
- Depois dos 5:00 a noite aperta: a vida dos monstros cresce 50% por minuto (antes, 40%) e surge um elite a cada 25 s (antes, a cada 35 a 50 s).

### Heróis
- **Ladino das Sombras:** a invisibilidade ao levar dano dura 0,6 s (antes, 1 s) e só acontece uma vez a cada 3 s.
- **Arcanista:** o +1 projétil, alvo, salto ou pilar vale só para magias no nível 3 ou mais.
- **Bruxa do Pântano:** a aura de lama agora também envenena, com 3 de dano por segundo, +0,5 por nível do herói.
- **Alquimista:** a magia sorteada no começo já vem no nível 2.
- **Cronos:** a Ampulheta recarrega 2 s mais rápido em todos os níveis.
- **Domadora de Feras:** o lobo tem 20% mais vida e dano.

### Magias
- **Nova Glacial:** dano de 10 + 6 por nível (antes, 7 + 4). Cada estilhaço atravessa 3 inimigos (antes, 2).
- **Aura Sagrada:** dano de 5 + 3 por nível (antes, 3 + 2).
- **Mordida Vampiro:** com menos inimigos do que mordidas, as que sobram vão no mesmo alvo. A cura não muda.
- **Corrente Sombria:** sem outro inimigo por perto, a corrente volta a bater no mesmo alvo, até metade dos saltos.
- **Relâmpago e Tornado:** 10% menos dano em todos os níveis.
- **Inferno:** cada inimigo só sofre a queimadura de uma área de chamas por vez.
- **Ira da Montanha:** cada fileira de pilares acerta o mesmo inimigo no máximo 2 vezes.

## 1.1.0 · 10/11/2026 · A Lua de Sangue

### Novidades
- **Final secreto:** quem chega ao amanhecer com 3 magias evoluídas enfrenta a Lua de Sangue, com tela de vitória e conquista próprias.
- **8 evoluções novas:** Ira da Montanha, Correntes do Abismo, Singularidade, Apocalipse, Tempestade de Flechas, Aurora Eterna, Catedral de Ossos e Fim dos Tempos. Agora as 16 magias evoluem.
- **6 relíquias novas:** Máscara do Carrasco, Lanterna das Almas, Dado Viciado, Sino de Prata, Garra do Lobo e Trevo Negro.
- **Sinergias entre magias:** Estilhaço, Tempestade de Fogo, Esmagamento e Juízo Sagrado, com aba no Códex e aviso no cartão de nível.
- **Familiares:** Coruja, Gato Preto e Morcego de Estimação, comprados com ouro no Códex.
- **Esquiva:** toque duplo na tela ou tecla Q, com recarga de 4 s.
- **Perigos em cada cenário:** tumbas amaldiçoadas no Cemitério, árvores que param projéteis na Floresta, espinhos no Castelo e poças de lama no Pântano.
- **Clima:** vagalumes no Cemitério, folhas na Floresta, cinzas no Castelo e chuva no Pântano.
- **Perfil do Caçador:** botão novo no menu, com totais, favoritos e coleção.
- **Compartilhar resultado:** botão nas telas de fim de partida que monta uma imagem com herói, números e arsenal.
- **Aviso de novo recorde** de tempo ou de abates durante a partida.
- **2 conquistas novas:** Alquimia de Batalha e Eclipse.

### Melhorias
- Entrada dos chefes com barras de cinema, retrato e nome batendo na tela.
- Morte do herói em câmera fechada e sem cor, antes da Segunda Chance.
- A música ganha camadas com o tempo de partida, com o chefe ferido e com combo acima de 100.
- O Relâmpago mira primeiro nos inimigos lentos ou congelados quando você também tem a Nova Glacial.

### Correções
- No celular em pé, as relíquias cobriam os ícones das passivas. Agora elas têm uma linha própria.

## 1.0.1 · 09/11/2026

### Novidades
- **Magia nova:** Raízes Famintas, com a evolução Floresta Devastadora.
- **3 inimigos novos:** Legionário, Invocador de Ossos e Mímico.
- **Parede de morcegos:** uma linha de morcegos atravessa a tela e é preciso achar o buraco.
- **Ciclo da noite:** a tela escurece e a névoa sobe com o passar do tempo.
- Câmera lenta e chuva de moedas no golpe final de cada chefe.
- O cartão de nível avisa quando uma magia pode evoluir e o que falta para isso.

### Melhorias
- Telas de Segunda Chance, escolha de feitiço, fim de partida, vitória, Desafio Diário, Códex e Ranking refeitas no visual da Pausa.
- Ícones novos para Mordida Vampiro, Meteoro e Corrente Sombria.
- Zumbi com os braços mais curtos.

### Correções
- O Códex mostrava só 1 item por aba em telas pequenas.
- No celular, partes do HUD ficavam umas por cima das outras. O botão de habilidade foi para o canto inferior esquerdo.

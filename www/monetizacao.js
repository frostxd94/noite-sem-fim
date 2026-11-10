// =====================================================================
//  CONFIGURAÇÃO DE MONETIZAÇÃO — edite só este arquivo.
//  Os IDs abaixo são os IDs de TESTE oficiais do Google: funcionam em
//  qualquer app e nunca geram receita. Troque pelos seus IDs do AdMob
//  e mude "testing" para false antes de publicar.
// =====================================================================
window.MONETIZACAO = {
  admob: {
    appId:          'ca-app-pub-5203714045531478~5815684365', // ID do APP no AdMob (tem "~")
    rewardedRevive: 'ca-app-pub-5203714045531478/3139605472', // bloco "Premiado" - renascer
    rewardedGold:   'ca-app-pub-5203714045531478/8599815719', // bloco "Premiado" - dobrar ouro
    interstitial:   'ca-app-pub-5203714045531478/8254320458', // bloco "Intersticial" - entre partidas
    testing: false,
    interstitialEvery: 3,   // mostra o intersticial a cada N partidas
  },
  // IDs dos produtos: crie EXATAMENTE com esses IDs no Play Console > Monetizar > Produtos no app
  produtos: [
    { id: 'remove_ads', tipo: 'nao_consumivel', nome: 'Noite Sem Anúncios', desc: 'Remove os anúncios entre partidas. Os anúncios opcionais (renascer e dobrar ouro) continuam à sua escolha.', icone: 'chest' },
    { id: 'gold_500',   tipo: 'consumivel', ouro: 500,  nome: 'Saco de Ouro',    desc: '+500 de ouro no seu tesouro.',  icone: 'coin' },
    { id: 'gold_1500',  tipo: 'consumivel', ouro: 1500, nome: 'Baú de Ouro',     desc: '+1.500 de ouro no seu tesouro.', icone: 'coin' },
    { id: 'gold_4000',  tipo: 'consumivel', ouro: 4000, nome: 'Tesouro do Rei',  desc: '+4.000 de ouro no seu tesouro.', icone: 'coin' },
  ],
};

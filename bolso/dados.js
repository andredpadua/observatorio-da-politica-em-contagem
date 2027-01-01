/* No seu bolso, Contagem. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, água e combustível na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 7,25", "detalhe": "Tarifa das linhas municipais. Custava R$ 6,75, alta de 7,41%.", "fonte": "Prefeitura de Contagem", "url": "https://portal.contagem.mg.gov.br/portal/noticias/0/3/85316/tarifa-de-onibus-em-contagem-sera-de-r-725-a-partir-de-1-de-janeiro", "periodo": "Desde 1º/1/2027"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "12%", "detalhe": "Foi a regra de 2026, com vencimento em 10 de março ou até 10 parcelas. O imposto subiu 4,46%.", "fonte": "Prefeitura de Contagem", "url": "https://portal.contagem.mg.gov.br/portal/noticias/0/3/83149/iptu-2026-em-contagem-confira-prazos-descontos-isencoes-e-como-pagar", "periodo": "IPTU 2026"},
  {"rotulo": "Isenção do IPTU", "valor": "até R$ 200.563", "detalhe": "Valor venal máximo do imóvel residencial isento. A lei aprovada em dezembro estende a isenção a quem tem mais de um imóvel nessa faixa.", "fonte": "Câmara de Contagem", "url": "https://www.cmc.mg.gov.br/?p=30171", "periodo": "Aprovada em 15/12/2026"},
  {"rotulo": "Reajuste da conta de água", "valor": "7,74%", "detalhe": "Aumento médio de água e esgoto da Copasa a partir de 22 de janeiro. A inflação do período foi de 4,04%.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf", "periodo": "A partir de 22/1/2027"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,42", "detalhe": "Preço médio na pesquisa da Agência Nacional do Petróleo.", "fonte": "ANP, via Tecnovix", "url": "https://tecnovix.com.br/dados/gasolina/mg", "periodo": "29/11 a 5/12/2026"}
 ],
 "agenda": [
  {"data": "2026-12-30", "rotulo": "30 dez 2026", "evento": "Último dia para quitar dívida de ISS e taxas municipais sem multa nem juros. O IPTU não entra.", "fonte": "Prefeitura de Contagem", "url": "https://portal.contagem.mg.gov.br/portal/noticias/0/3/85276/concilia-contagem-contribuinte-tem-ate-o-dia-3012-para-regularizar-dividas-com-taxas-e-juros-zero"},
  {"data": "2027-01-01", "rotulo": "1º jan 2027", "evento": "Passagem dos ônibus municipais sobe de R$ 6,75 para R$ 7,25.", "fonte": "Prefeitura de Contagem", "url": "https://portal.contagem.mg.gov.br/portal/noticias/0/3/85316/tarifa-de-onibus-em-contagem-sera-de-r-725-a-partir-de-1-de-janeiro"},
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-09", "rotulo": "9 jan 2027", "evento": "Ônibus metropolitanos sobem 7,88%. A menor tarifa passa a R$ 6,60.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/cidades/2026/12/29/passagens-de-onibus-da-grande-bh-sobem-7-88-em-9-de-janeiro-veja-novos-precos"},
  {"data": "2027-01-22", "rotulo": "22 jan 2027", "evento": "Conta de água e esgoto da Copasa sobe 7,74%, em média.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Combustível", "titulo": "Gasolina perde parte do desconto de imposto federal", "resumo": "O desconto caiu de R$ 0,89 para R$ 0,79 por litro em 1º de janeiro e vale até o dia 31. O etanol segue sem PIS e Cofins no período.", "angulo": "Se os postos repassarem tudo, o litro da gasolina comum sobe perto de 7 centavos.", "fonte": "Portal G37", "url": "https://portalg37.com.br/brasil/governo-lula-reduz-beneficio-tributario-da-gasolina-em-janeiro-e-motoristas-poderao-pagar-mais-pelo-combustivel/", "data": "2026-12-31"},
  {"tag": "Tarifas", "titulo": "Conta da Copasa sobe 7,74% em janeiro", "resumo": "O reajuste médio de água e esgoto foi aprovado pela agência reguladora do estado e vale a partir do dia 22.", "angulo": "O aumento é quase o dobro da inflação de 4,04% usada no cálculo. Incentivos e compensações explicam a diferença.", "fonte": "Diário do Comércio", "url": "https://diariodocomercio.com.br/economia/reajuste-tarifario-copasa-2027/", "data": "2026-12-22"}
 ]
};

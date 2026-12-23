/* Deputados e senadores da cidade: quem mora ou tem domicílio eleitoral aqui (com fonte), quem muda de casa e quem assume em 2027.
   Quem nasceu na cidade entra sozinho, pelos dados oficiais. Chave: casa-id do Observatório de Minas. */
const PARLAMENTARES = {
 mora: {
  "federais-204520": ["Votou em Contagem em 2024, quando foi candidato a prefeito", "Band Minas", "https://www.band.com.br/minas-gerais/noticias/na-disputa-pela-prefeitura-de-contagem-marilia-campos-e-cabo-junio-amaral-votam-acompanhados-de-familiares-202410061817"]
 },
 vai: {"federais-160758": "Eleito senador, assume em fevereiro de 2027", "estaduais-28869": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28860": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28862": "Eleito deputado federal, assume em fevereiro de 2027", "senadores-6337": "Governador eleito, deixa o Senado em janeiro de 2027"},
 novos: [
  {"nome": "Marília Campos", "cargo": "Senadora", "partido": "PT", "votos": 3990864, "liga": "Mudou-se para Contagem ao se casar e foi prefeita da cidade quatro vezes", "fonte": "Estado de Minas", "url": "https://www.em.com.br/politica/2026/10/7514475-marilia-campos-e-eleita-senadora-por-minas-gerais.html", "quando": "1º de fevereiro de 2027"}
 ]
};

# Bíblia em 12 meses

Plano de leitura da Bíblia em 365 dias (1º/01 a 31/12/2027). Para cada dia, o app desenha uma imagem para mandar, com o link do app na legenda, no grupo do WhatsApp. Site estático, sem etapa de build; só o login e o controle de leitura usam banco de dados.

Endereço: https://biblia12meses.vercel.app (Vercel, pasta raiz `biblia`, publica sozinha a cada push na `main`). Painel: `/admin.html`. O endereço antigo, https://ivopires77.github.io/meus-sistemas/biblia/, continua funcionando.

## Arquivos

- `index.html`: página e estilos
- `app.js`: desenho da imagem (canvas de 1080 × 1440), legenda, envio e edição
- `dados.js`: leituras, versículos, músicas e a música de cada dia
- `fontes/`: Alegreya Sans, licença OFL

## Regras do plano

- Segunda a sexta: Antigo Testamento e 1 capítulo do Novo. Sábado: só Antigo. Domingo: Salmos e Provérbios.
- As 365 leituras somam os 1.189 capítulos e foram equilibradas pelo número de versículos. Lucas 1 e Salmo 119 estão divididos em dois dias.
- O versículo do dia sai sempre da leitura daquele dia, no texto da Almeida Revista e Corrigida 1911 (domínio público). Os longos estão cortados em um trecho. Não reescrever de memória: conferir em `dados/arc/` do repositório `sermoes`.
- As músicas vêm só da playlist "Leitura da palavra": https://music.youtube.com/playlist?list=PLcI5-iNK1ck0
- São 101 músicas. Em 50 dias a música foi escolhida pelo título, para combinar com a leitura. A mesma música só volta depois de pelo menos 45 dias.

## Envio no WhatsApp

- A legenda é só o link do app (`APP` em `app.js`), a pedido do Ivo.
- São dois desenhos em `draw`: com `marks`, a imagem da tela do admin (círculos, pergunta e música); sem `marks`, a que vai ao grupo (capítulos grandes e "Toque no link e leia agora").
- Android: a imagem vai com o link.
- iPhone: o compartilhamento da web não leva imagem e texto juntos. Só a imagem é enviada, e o link fica copiado para colar. Não juntar `text` e `files` no iPhone.

## Onde ficam as edições

As trocas de nome, versículo, pergunta e música ficam no navegador de quem editou (`localStorage`, chave `biblia12`). Não passam de um aparelho para outro.

## Botão Ler

Abre o capítulo dentro do app, na Bíblia Livre (2018), licença CC BY 3.0 BR: manter o crédito no fim da leitura e o `textos/LICENCA.txt`. Um JSON por livro em `textos/`. Cada linha começa com o tipo (`p` parágrafo, `q`/`r` poesia, `h` título, `b` espaço), `{n}` é o versículo e `~Senhor~` vai em versalete.

NVT e NTLH foram pedidas, mas têm direitos autorais: só entram com autorização da Mundo Cristão ou da SBB. O Ivo não quis a Nova Bíblia Viva.

## Como funciona

`guia.js`: menu de assuntos com exemplos para tocar. Abre sozinho só no primeiro login de cada número (`biblia_primeiro_acesso`), em qualquer aparelho, e pelo botão "Como funciona". O admin vê também os assuntos da tela dele. Ao mudar o app, atualizar o assunto correspondente.

## Anotações

`notas.js`: devocional por dia (o que entendi, para a minha vida, minha oração). Ficam só no aparelho (`biblia12-notas`, separadas por telefone) e não vão ao banco: o login não tem senha e o Ivo pediu para salvar só os dias lidos.

## Música do dia

O botão "Ouvir aqui" abre o player do YouTube dentro do app. Se o dono do vídeo não permitir, usar "Abrir no YouTube".

- Cada capítulo é uma leitura separada, com o seu círculo. `PLANO` guarda os trechos ("Gênesis 1 e 2") e o fim de `dados.js` separa os capítulos.

## Login e controle de leitura

- A pessoa entra só com o celular (DDD + 9 dígitos), sem senha. Quem digitar o número vê e muda as leituras dele: decisão do Ivo.
- Banco: Supabase do Cifras do Louvor, tabela `biblia_leitores` (telefone, leituras marcadas, datas). A tabela é fechada; o app só usa as funções `biblia_entrar` e `biblia_marcar` (`banco.js`).
- Duas telas: o telefone do admin (`biblia_admins`) vê o app completo (imagem, legenda, música, plano). Os demais veem só os capítulos do dia, os dias pendentes e o andamento do ano (`membro()` em `app.js`).
- As marcações também ficam no aparelho (`biblia12`). Sem internet, esperam em `pend` e são enviadas depois.
- `admin.html`: andamento de cada número. Entra com a conta do Cifras do Ivo, liberada em `biblia_admins`, e fica guardada no aparelho. O botão "Admin: ver andamento do grupo" só aparece para o telefone cadastrado nessa tabela; o telefone sozinho não abre o painel. "Atrasado" conta os dias não lidos até ontem.
- A imagem enviada ao grupo vai sempre sem marcações.

## Testar

```
python3 -m http.server
```

Abrir http://localhost:8000/biblia/ e conferir a largura de celular (390 px).

## Próximos passos

1. Publicar: juntar a branch `claude/biblia-12-meses` na `main`.
2. Incluir "Bíblia em 12 meses" na lista do `index.html` da raiz.
3. Testar no iPhone: enviar a imagem, colar o link na legenda e abrir o app por ele.

Ideias ainda não decididas com o Ivo: guardar as edições na nuvem.

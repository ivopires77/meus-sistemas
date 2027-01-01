# Bíblia em 12 meses

Plano de leitura da Bíblia em 365 dias (1º/01 a 31/12/2027). Para cada dia, o app desenha uma imagem e monta uma legenda para mandar no grupo do WhatsApp. Site estático, sem login, sem servidor e sem etapa de build.

Endereço, depois que esta pasta estiver na branch `main`: https://ivopires77.github.io/meus-sistemas/biblia/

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

- Android: a imagem vai com a legenda.
- iPhone: o compartilhamento da web não leva imagem e texto juntos. Só a imagem é enviada, e a legenda fica copiada para colar. Não juntar `text` e `files` no iPhone.
- O link da música só abre na legenda. Na imagem aparece apenas o nome.

## Onde ficam as edições

As trocas de nome, versículo, pergunta e música ficam no navegador de quem editou (`localStorage`, chave `biblia12`). Não passam de um aparelho para outro.

## Música do dia

O botão "Ouvir aqui" abre o player do YouTube dentro do app. Se o dono do vídeo não permitir, usar "Abrir no YouTube".

## Controle de leitura

Cada pessoa tem o seu: as leituras marcadas ficam na mesma chave `biblia12` (campo `lido`), só no aparelho dela. A imagem enviada ao grupo vai sempre sem marcações.

## Testar

```
python3 -m http.server
```

Abrir http://localhost:8000/biblia/ e conferir a largura de celular (390 px).

## Próximos passos

1. Publicar: juntar a branch `claude/biblia-12-meses` na `main`.
2. Incluir "Bíblia em 12 meses" na lista do `index.html` da raiz.
3. Testar no iPhone: enviar a imagem, colar a legenda e abrir o link da música.

Ideias ainda não decididas com o Ivo: link na legenda para abrir o texto dos capítulos e guardar as edições na nuvem.

# DripnAnimator — contrato do motor próprio de vídeo

Este documento define a integração entre o site estático e um motor de geração de vídeo hospedado pela equipe do DripnAnimator. O front-end **não gera vídeo sozinho**. Ele envia um trabalho ao backend e acompanha o progresso real retornado pelo backend.

## Arquitetura de produção

1. **Entrada**: título, descrição em linguagem natural, gênero, formato, duração e até seis imagens opcionais.
2. **Interpretação multimodal**: um modelo de linguagem/visão transforma o pedido em uma ficha estruturada de cena. Deve preservar a ordem temporal das ações e separar personagem, ambiente, câmera, estilo, iluminação e áudio.
3. **Bíblia visual**: criar fichas persistentes de personagem (rosto, cabelo, roupa, proporções, cores), cenário, objetos e estilo. As referências enviadas são anexadas às entidades correspondentes.
4. **Planejador**: dividir a duração em clipes de até cinco segundos, com sobreposição de contexto entre clipes. Cada clipe recebe o estado anterior, a ação seguinte e as referências relevantes.
5. **Inferência de vídeo**: executar o modelo generativo de vídeo em GPU. Texto-para-vídeo quando não houver imagem; imagem-para-vídeo quando houver referência. Não substituir esta etapa por animação de canvas ou slideshow.
6. **Controle de qualidade**: validar se os resultados respeitam prompt, identidade dos personagens, cenário, roupa, sequência de ações e continuidade temporal. Regerar clipes reprovados dentro de limites de custo.
7. **Pós-produção**: sincronizar áudio, diálogos e efeitos; montar os clipes na ordem; exportar MP4/WebM e gerar capa/thumbnail.
8. **Entrega**: armazenar os arquivos em object storage e devolver URLs assinadas/temporárias. O progresso deve refletir tarefas reais, nunca um temporizador artificial.

## Endpoint de criação

`POST /api/video/generations`

Content-Type: `multipart/form-data`

Campos:
- `project`: JSON serializado com:
  - `title`, `description`, `genre`, `format`
  - `durationSeconds`
  - `clipSeconds` (padrão 5)
  - `totalClips`
  - `sceneBeats`
  - `cameraHints`, `styleHints`
  - `continuity`
  - `references` (metadados; os arquivos reais seguem em campos `references`)
- `references`: zero a seis arquivos PNG/JPEG/WebP.

Resposta HTTP 202:
```json
{
  "jobId": "job_123",
  "statusUrl": "/api/video/generations/job_123"
}
```

## Endpoint de status

`GET /api/video/generations/{jobId}`

Resposta:
```json
{
  "jobId": "job_123",
  "status": "queued | interpreting | generating | checking | assembling | completed | failed",
  "progress": 42,
  "statusLabel": "Gerando clipe 9 de 60",
  "activity": "Gerando a cena da cidade na chuva",
  "coverUrl": "https://storage.example/cover.jpg",
  "videoUrl": "https://storage.example/final.mp4",
  "videoMimeType": "video/mp4",
  "error": null
}
```

O campo `progress` deve ser calculado a partir de tarefas concluídas e pesos reais. `videoUrl` só deve existir quando `status` for `completed`.

## Segurança e operação

- Nunca colocar chaves de modelo, tokens ou credenciais no JavaScript público, GitHub Pages ou localStorage.
- Validar sessão, tamanho e tipo MIME dos arquivos, limites de duração, cotas, rate limits e permissões no backend.
- Fazer varredura/validação de uploads e armazenar arquivos fora do repositório.
- Usar filas de trabalho e workers GPU; não manter requisições HTTP abertas durante a geração.
- Restringir CORS ao domínio oficial do aplicativo.
- Usar URLs assinadas e expiráveis para imagens e vídeos privados.
- Permitir cancelamento, retentativas e limpeza de trabalhos abandonados.
- Informar claramente quando o motor estiver indisponível.

## Estado atual do repositório

O front-end oferece o formulário guiado, aceita referências opcionais, prepara o pacote de instruções, exibe o plano de continuidade e sabe enviar/consultar um trabalho pelo contrato acima. O endereço configurável está em `DRIP_CONFIG.videoGenerationEndpoint`.

**Ainda falta implementar e hospedar o backend, os workers GPU e conectar/treinar o modelo generativo.** Sem esses componentes, o site não pode produzir vídeo real; ele deve informar que o motor não está conectado em vez de simular uma geração.

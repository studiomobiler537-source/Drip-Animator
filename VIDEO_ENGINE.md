# DripnAnimator — arquitetura de geração única de vídeo

## Objetivo do produto

O usuário envia uma descrição em linguagem natural e, opcionalmente, imagens de referência. O aplicativo envia **uma única solicitação de geração** ao servidor. O modelo pode produzir uma sequência multi-shot nativa dentro do mesmo arquivo. O site não divide o projeto em clipes de 5 segundos e não faz montagem artificial de clipes.

"Uma solicitação" não significa duração ilimitada: os limites dependem do modelo, resolução e GPU.

## Modelo de referência para hospedagem própria

O projeto está preparado para usar LTX-2.5 com pesos abertos, executado em infraestrutura controlada pelo DripnAnimator, em vez de expor uma chave de API de geração no navegador.

Documentação oficial:
- Modelo: https://docs.ltx.io/models/ltx-2-5
- Código e inferência: https://github.com/Lightricks/LTX-2
- Guia de instalação: https://docs.ltx.io/open-source-model/getting-started/quick-start/
- Requisitos: https://docs.ltx.io/open-source-model/getting-started/system-requirements/
- Guia de prompts multi-shot: https://docs.ltx.io/open-source-model/usage-guides/prompting-guide

LTX-2.5 oferece geração nativa multi-shot, vídeo e áudio sincronizados e variantes Fast/Pro. A matriz publicada para 4K (3840x2160 em 16:9) permite 6, 8 ou 10 segundos, a 24, 25, 48 ou 50 FPS. Em 720p/1080p, Fast oferece durações maiores, até 20 segundos em algumas configurações. Não prometer episódios inteiros de vários minutos em uma única geração 4K.

Requisitos oficiais mínimos documentados para execução local: GPU NVIDIA com pelo menos 32 GB de VRAM, 32 GB de RAM, 100 GB livres, CUDA 12.7+ e Python 3.12+. Recomendado: A100 80 GB ou H100, 64 GB+ RAM e SSD com 200 GB+ livres. A máquina do usuário/celular não executará esse modelo; é necessário servidor GPU.

Verificar e cumprir a licença específica dos pesos LTX-2.x antes de uso comercial. O código e os pesos têm licenças diferentes.

## Diretor multimodal e agentes

O backend deverá executar a seguinte cadeia antes da inferência:

1. **Diretor/Orquestrador**: um modelo real de linguagem e visão recebe o texto e as imagens. Extrai intenção, personagens, ações cronológicas, cenário, câmera, estilo, iluminação, diálogos e som. Faz perguntas de esclarecimento apenas quando faltar algo essencial.
2. **Roteirista**: transforma a ideia em uma descrição narrativa concisa, sem inventar eventos incompatíveis com o pedido.
3. **Personagens e Mundos**: cria uma bíblia visual estruturada e associa cada imagem enviada ao personagem, roupa, objeto ou cenário correspondente.
4. **Câmera e Animador**: traduz as ações para movimento de câmera, bloqueio, ritmo, expressões e continuidade.
5. **Áudio e Diálogos**: define falas, vozes, ambiente e efeitos; o modelo de vídeo/áudio recebe essas instruções.
6. **Editor**: prepara uma única instrução multi-shot, com cortes e continuidade explicitamente descritos. Não cria uma lista de arquivos/clipes para o front-end juntar.
7. **Validador**: valida saída, codec, resolução, duração e presença do arquivo antes de marcar o trabalho como concluído.

Os agentes são papéis especializados coordenados pelo Diretor. Não devem ser apresentados como dez IAs independentes se o backend não tiver dez modelos separados. O Diretor precisa ser um modelo real, hospedado no servidor e com visão quando houver referências.

## Endpoint de geração

`POST /api/video/generations`

Content-Type: `multipart/form-data`

- `project`: JSON com:
  - `title`, `description`, `genre`, `format`
  - `durationSeconds`, `resolution`, `aspectRatio`, `fps`, `quality`
  - `generationMode = single_request_native_multishot`
  - `continuity`, `agents`, `orchestration`
- `references`: zero a seis imagens PNG/JPEG/WebP (o servidor deve validar MIME, tamanho, dimensões e conteúdo).

O backend interpreta o pedido e as referências, gera um prompt enriquecido e encaminha **uma única tarefa** para o LTX-2.5 hospedado. Não enviar chaves privadas ao navegador.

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
  "status": "queued | interpreting | generating | validating | completed | failed",
  "progress": 42,
  "statusLabel": "Gerando o vídeo em 4K",
  "activity": "O Diretor concluiu a interpretação; o modelo está renderizando.",
  "videoUrl": null,
  "coverUrl": null,
  "resolution": "3840x2160",
  "fps": 24,
  "durationSeconds": 10,
  "error": null
}
```

O progresso deve refletir tarefas reais. Só informar 100% e liberar vídeo quando o arquivo final tiver sido armazenado e validado. Se o servidor estiver ausente, o site mostra "Servidor de IA não conectado" e para o indicador — nunca deixa um spinner infinito ou inventa um vídeo.

## Estado atual

O front-end tem formulário guiado, referências opcionais, opções de 720p/1080p/4K, proporção, FPS e duração compatível com a matriz publicada do LTX-2.5. O envio está preparado para uma única solicitação multi-shot e consulta de progresso.

**Ainda não há backend GPU implantado, modelo LTX-2.5 baixado/carregado nem Diretor multimodal hospedado.** Portanto, esta atualização não ativa geração real por si só. É necessário implantar o serviço de inferência e o endpoint descrito acima, definir `DRIP_CONFIG.videoGenerationEndpoint` no servidor e testar com uma tarefa real antes de anunciar a função como disponível.

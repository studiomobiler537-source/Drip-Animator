# DripnAnimator — plano do gerador próprio de vídeo

## Objetivo
Construir um gerador de vídeo próprio, hospedado e controlado pelo projeto, sem conectar APIs de outros provedores de IA. A interface atual não contém ainda um modelo generativo de vídeo.

## Pipeline de produção
1. O roteiro é dividido em cenas e tomadas.
2. Cada tomada recebe um prompt visual, referências aprovadas de personagens/cenário, duração-alvo de 5 segundos e instruções de continuidade.
3. Um gerenciador de filas envia os trabalhos para os workers de inferência do modelo próprio.
4. Cada clipe produzido passa por validação técnica e revisão de continuidade.
5. Áudio, diálogos e efeitos são sincronizados em uma linha do tempo.
6. O compositor monta os clipes, transições e faixas de áudio na ordem do episódio.
7. O renderizador gera o arquivo final e registra o estado do trabalho para retomada.

## Consistência entre clipes
Manter uma bíblia visual por projeto: fichas de personagens, roupas, paleta, cenários, objetos, estilo, proporção e referências visuais. Cada clipe recebe o resumo da cena anterior e o estado final aprovado do clipe anterior. A continuidade deve ser verificada antes de aceitar o próximo clipe.

## Arquitetura necessária
- API própria para autenticação, projetos, tarefas e arquivos.
- Banco de dados para usuários, projetos, cenas, tarefas e estados de renderização.
- Armazenamento de objetos para referências e clipes.
- Fila de tarefas com retomada, tentativas limitadas e cancelamento.
- Workers com GPU para inferência do modelo próprio.
- Pipeline de composição e renderização de áudio/vídeo.
- Monitoramento de custo, memória GPU, duração, falhas e uso de armazenamento.

## Treinamento e operação
É necessário selecionar uma arquitetura de modelo de vídeo com licença compatível, preparar um conjunto de dados com direitos de uso, treinar ou ajustar os pesos em infraestrutura GPU, avaliar qualidade/segurança e publicar uma versão controlada. Não baixar ou treinar com material sem direitos. O modelo e os pesos precisam ser hospedados pela equipe; não chamar endpoints de geração de terceiros.

## Limites honestos
GitHub Pages hospeda apenas os arquivos estáticos da interface. Não executa treinamento, inferência GPU, banco de dados nem filas de produção. O projeto precisa de backend e máquinas GPU próprias ou alugadas sob controle do projeto. Um episódio de 24 minutos dividido em trechos de 5 segundos contém 288 clipes; uma hora contém 720. A duração final pode variar se houver trechos curtos ou extensão de cenas.

## Sessão após atualização
A interface consulta um endpoint de sessão no servidor usando cookies HttpOnly, Secure e SameSite. O servidor valida a sessão e retorna apenas dados públicos do perfil. O navegador não grava ID token, access token ou senha no localStorage. A sessão sobrevive a publicação de novos arquivos enquanto o cookie e a sessão do servidor forem válidos.

# Segurança do login Google e arquitetura de vídeo

## Login Google
O GitHub Pages publica arquivos estáticos e não pode guardar segredos de servidor nem validar sozinho uma identidade de forma confiável.

1. Crie um projeto no Google Cloud e configure a tela de consentimento.
2. Crie uma credencial OAuth 2.0 do tipo Web application.
3. Cadastre como origem autorizada: https://studiomobiler537-source.github.io
4. Coloque somente o Client ID público em config.js. Nunca coloque Client Secret no GitHub.
5. Hospede um backend HTTPS separado e configure authEndpoint em config.js.
6. O backend recebe o ID token por POST HTTPS e valida assinatura, audience (aud), issuer (iss) e expiração (exp) usando uma biblioteca oficial do Google.
7. Use o claim sub como identificador estável. Não confie em IDs ou e-mails enviados livremente pelo navegador.
8. Depois de validar, o backend cria uma sessão e envia cookie HttpOnly, Secure, com SameSite e CORS restritos à origem do aplicativo.
9. Não salve ID tokens em localStorage nem registre tokens em logs.

O endpoint recebe JSON { "credential": "ID_TOKEN" } e, depois da validação e criação da sessão, retorna { "user": { "name": "...", "email": "..." } }. Segredos e chaves de sessão ficam exclusivamente no servidor.

## IA 11
A IA 11 é o orquestrador interno: planeja dependências, divide tarefas entre os dez agentes, verifica resultados e controla o fluxo. A implementação atual ainda é um protótipo determinístico, não um modelo generativo treinado.

## Geração de vídeo
A prévia WebM do navegador é um animatic de storyboard, não um episódio de anime gerado por IA. Um gerador de anime de até 60 minutos requer modelos generativos próprios, inferência em GPU, armazenamento, fila de trabalhos, renderização, montagem de áudio e controle de qualidade. GitHub Pages não executa esse processamento de servidor. Não anunciar geração completa de vídeo até o modelo e a infraestrutura existirem.

## Referências oficiais
- Google: https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
- Google: https://developers.google.com/identity/sign-in/web/backend-auth
- Google: https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid
- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

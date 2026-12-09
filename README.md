# WWE Central

Site em página única com todos os campeões atuais da WWE (títulos e data da conquista), elenco completo do Raw e SmackDown e lutas da semana, com foto dos lutadores ao lado.

## Como publicar no GitHub Pages (com atualização automática)

1. Crie um repositório no GitHub e envie os arquivos desta pasta (o `.gitignore` já protege arquivos pessoais, chaves, `.env`, configurações de editor e arquivos temporários do sistema).
2. No GitHub, acesse **Settings → Pages**:
   - Em **Source**, escolha **Deploy from a branch**.
   - Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
3. Em **Settings → Actions → General → Workflow permissions**, marque **Read and write permissions** para permitir que o robô atualize o `data.json`.
4. O workflow [update-wwe.yml](.github/workflows/update-wwe.yml) roda automaticamente **toda terça-feira (pós-Raw) e sábado (pós-SmackDown)** às 07:00 (horário de Brasília), ou manualmente na aba **Actions → Atualizar dados WWE semanalmente → Run workflow**.

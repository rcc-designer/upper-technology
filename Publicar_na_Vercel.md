# Publicar o redesign da Upper Technology

O ZIP inclui o projeto completo em `upper-technology/` e o patch `Upper_Technology_Redesign.patch`. A base do patch é `11aaa19`, que contém a correção de Instagram publicada anteriormente. O patch inclui os vídeos e inclui os commits do redesign e das animações de rolagem.

## Conferir localmente

Na pasta `upper-technology` extraída, rode `npm ci` e `npm run dev`. Abra `http://localhost:3000/pt`. Use Node.js 22–24.

## Enviar para o Preview da Vercel

No Windows, extraia o ZIP para Downloads ou outra pasta. Abra o PowerShell dentro da pasta do seu repositório GitHub. Confira com `git status -sb` se o repositório está sem mudanças pendentes. Execute os comandos na sequência e pare se houver um erro.

```powershell
git switch main
git pull --ff-only origin main
git switch -c redesign/cinematic-upper
```

Aplique o patch com o caminho para a pasta onde você o extraiu. Neste exemplo, ele está diretamente em Downloads.

```powershell
git am --3way "$env:USERPROFILE\Downloads\Upper_Technology_Redesign.patch"
git --no-pager log -1 --oneline
git push -u origin redesign/cinematic-upper
```

Na Vercel, abra o projeto Upper Technology e a aba Deployments. Abra a implantação Preview da branch. Confirme vídeo e botão de pausa na home, páginas internas, idiomas, Instagram e formulário de auditoria. Use credenciais de teste para confirmar o recebimento de e-mail e confira a configuração de produção separadamente.

Depois de aprovar a prévia, abra um pull request da branch `redesign/cinematic-upper` para a branch que a Vercel usa em produção, geralmente `main`. O merge inicia o deploy de produção quando a integração automática está ativa. Verifique o status Ready e teste o endereço público.

## Se você já aplicou a versão anterior do redesign

Use apenas `Upper_Technology_Animacoes.patch`. Abra o PowerShell dentro do repositório, confira se ele está sem alterações pendentes e selecione a branch que já contém o redesign. Se essa versão já estiver na produção, crie uma branch de teste a partir dela para revisar o Preview antes do merge.

```powershell
git am --3way "$env:USERPROFILE\Downloads\Upper_Technology_Animacoes.patch"
git push
```

Em uma branch nova, substitua `git push` por `git push -u origin NOME-DA-BRANCH`, usando o nome que você escolheu.

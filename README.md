# violinotab

## Modo leve e áudios offline
- **Modo leve ⚡**: liga sozinho em celular fraco (memória ≤ 2 GB ou ≤ 4 núcleos), pelo botão ⚡ no topo ou com `?lite=1` no endereço (`?lite=0` desliga na visita). Desliga animações/sombras/partículas, limita a resolução do desenho (DPR ≤ 1,5), zera o `shadowBlur` do canvas e anima a ~30 quadros/s.
- **Áudios offline**: botão **⬇ Baixar áudios offline** pré-baixa os soundfonts externos dos 6 instrumentos (cerca de 16 MB) mais o soundfont-player para o Cache Storage; o service worker serve do cache e preserva esses áudios nas atualizações.

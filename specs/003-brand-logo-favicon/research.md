# Phase 0 Research: Isolamento de Logo & Favicon Multi-Formato

**Feature**: `003-brand-logo-favicon` | **Date**: 2026-12-08

1. **Extração Fiel com `sharp` vs Recriação IA**: Extrair diretamente do cartão original (`1024x682`) via `sharp` garante 100% de fidelidade ao corte da folha dentro do `G`, proporção do telhado, janela de 4 quadros, onda azul e gota com brilhos.
2. **Remoção de Fundo Suave**: O fundo atrás da logo no cartão é branco/azul-gelo muito claro (`luminance > 235` e baixa saturação). Usar uma transição de canal alfa baseada em distância de cor/luminância preserva bordas suaves (anti-aliasing) sem serrilhado.
3. **Variante Clara para Footer `#0F172A`**: Pixels azul-marinho escuro (baixa luminância / azul profundo) são remapeados para branco puro `#FFFFFF`, enquanto o ciano vibrante (`#0284C7`/`#1483C4`) é preservado e levemente iluminado (`#38BDF8`) para contraste WCAG AA sobre `#0F172A`.
4. **Convenção Nativa Next.js App Router**: Colocar `favicon.ico`, `icon.png` e `apple-icon.png` diretamente em `src/app/` faz o Next.js gerar automaticamente as tags `<link rel="icon">` e `<link rel="apple-touch-icon">` no `<head>`.

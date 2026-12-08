# Design System e Arquitetura de UI

## 1. Direção Visual
- **Estética:** Clean, sofisticada, confiável e impecável.
- **Estilo Fotográfico:** Ambientes iluminados, superfícies brilhantes, texturas nítidas e comparações reais de Antes e Depois.

## 2. Tokens de Cores
- **Background Principal:** `#FFFFFF` (Crisp White)
- **Background Secundário / Seções Alternadas:** `#F8FAFC` (Soft Light Gray)
- **Cor Primária / Autoridade (Textos principais e containers de destaque):** `#0F172A` (Deep Navy Blue)
- **Cor Secundária / Frescor e Higiene (Destaques, ícones, badges):** `#0284C7` (Vibrant Cyan/Teal)
- **CTA Principal / Conversão (Botões WhatsApp e Envio):** `#10B981` (Emerald Green) — Hover: `#059669`
- **Texto Secundário / Descrições:** `#475569` (Slate 600)
- **Bordas Sutis:** `#E2E8F0` (Slate 200)

## 3. Tipografia
- **Família Principal:** `Plus Jakarta Sans` ou `Inter` (Sans-serif geométrica).
- **Hierarquia:**
  - `H1`: Bold (700), tamanho responsivo (`2.25rem` mobile / `3.5rem` desktop), line-height `1.15`.
  - `H2`: Bold (700), tamanho responsivo (`1.875rem` mobile / `2.5rem` desktop), line-height `1.2`.
  - `H3`: SemiBold (600), `1.25rem` a `1.5rem`.
  - `Body`: Regular (400), `1rem` (16px), line-height `1.6`.

## 4. Estrutura Obrigatória das Seções da Landing Page

1. **Sticky Header:**
   - Esquerda: Logo da empresa.
   - Centro: Links âncora (`Serviços`, `Antes e Depois`, `Diferenciais`, `Depoimentos`, `Dúvidas Frequentes`).
   - Direita: Botão CTA `"Solicitar Orçamento"` (WhatsApp).
   - *Mobile:* Menu hambúrguer + botão flutuante fixo no rodapé para WhatsApp.

2. **Hero Section (Acima da Dobra):**
   - Layout dividido (Texto à esquerda, imagem de alto impacto à direita).
   - Badge superior: `"Atendimento Residencial e Comercial • Rio Preto e Região"`.
   - `H1`: Deve conter os serviços principais + localização (ex: *"Higienização de Estofados, Recuperação de Mármore e Limpeza Pós-Obra em São José do Rio Preto"*).
   - Subheadline: Explicação técnica curta + menção às cidades do DDD 17.
   - Botões: CTA Primário Verde (`"Orçamento Rápido no WhatsApp"`) + CTA Secundário Outlined (`"Conhecer Serviços"`).
   - Trust Indicators: `"Produtos Biodegradáveis"`, `"Equipamentos Industriais"`, `"Secagem Rápida"`.

3. **Services Grid (5 Cards):**
   - Grid responsivo (3 colunas no topo + 2 centralizadas embaixo no desktop, ou grid fluido).
   - Cada card deve ter: Ícone técnico, `H3` com o nome do serviço, descrição focada no processo técnico e link `"Saiba mais"` apontando para a página dedicada do serviço.

4. **Before & After Showcase (Comparativo Visual):**
   - Componente interativo de slider (Antes / Depois) ou cards lado a lado para:
     1. Polimento e cristalização de mármore.
     2. Remoção de manchas em estofado.
     3. Restauração de vidro de box engordurado/calcificado.

5. **Diferenciais (Why Choose Us):**
   - Barra de 4 colunas: Equipamentos Industriais, Produtos Seguros (Pets/Crianças), Proteção de Mobiliário e Orçamento Transparente.

6. **Social Proof (Depoimentos Localizados):**
   - 3 cards com avaliação 5 estrelas, nome do cliente, **bairro/condomínio + cidade** (ex: *"Condomínio Damha - Rio Preto"*) e serviço realizado.

7. **FAQ Técnico (Acordeão Semântico):**
   - Mínimo de 5 perguntas frequentes com respostas diretas (40 a 60 palavras) otimizadas para Featured Snippets e LLMs.

8. **Formulário de Orçamento Rápido + Banner WhatsApp:**
   - Container escuro (`#0F172A`) com bordas arredondadas.
   - Campos: `Nome`, `WhatsApp` (com máscara `(17) 99999-9999`), `Serviço Desejado` (select com os 5 serviços), `Cidade/Bairro`.
   - Ao enviar, pode disparar webhook/API e abrir o WhatsApp com os dados formatados.

9. **Footer:**
   - Dados da empresa, links para todas as páginas de serviços e páginas de cidades atendidas (internal linking SEO), horário de atendimento e telefone DDD 17.
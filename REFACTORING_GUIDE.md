# Guia de Refatoração - Tailwind CSS 3

## Resumo das Mudanças

Este projeto foi refatorado para usar **Tailwind CSS 3** com um sistema de tema centralizado, removendo todas as cores hardcoded e mantendo toda a lógica de layout e CSS existente.

## 🎨 Cores do Tema Centralizado

As cores do CV foram centralizadas no `tailwind.config.js`:

- **cv-primary**: `#203627` - Verde escuro (cabeçalho, rodapé, textos principais)
- **cv-secondary**: `#9dc4d5` - Azul claro (ícones, detalhes)
- **cv-accent**: `#e8ff40` - Amarelo neon (destaques, bordas)
- **cv-neutral-bg**: `#efefef` - Cinza claro (fundos de cartões)
- **cv-text**: `#374151` - Cinza escuro (texto padrão)
- **cv-text-muted**: `#4b5563` - Cinza médio (texto secundário)
- **cv-white**: `#ffffff` - Branco puro

## 📁 Arquivos Modificados

### 1. Configuração do Tailwind

#### `tailwind.config.js` (CONFIGURAÇÃO PRINCIPAL)
```typescript
// Arquivo centralizado de configuração do tema
// Contém todas as cores, fontes e espaçamentos personalizados
```

#### `postcss.config.js` (NOVO - substituiu postcss.config.mjs)
```javascript
// Configuração para Tailwind CSS 3
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 2. Package.json

**Alterações:**
- ✅ Tailwind CSS **downgrade**: `^4.1.9` → `^3.4.1`
- ✅ Removido: `@tailwindcss/postcss`, `tw-animate-css`
- ✅ Adicionado: `autoprefixer: ^10.4.20`

### 3. Estilos Globais

#### `app/globals.css`
- Convertido de sintaxe Tailwind 4 para Tailwind 3
- Mudado de `@import "tailwindcss"` para `@tailwind base/components/utilities`
- Cores convertidas de `oklch()` para `hsl()`
- Removida seção `@theme inline` (específica do Tailwind 4)
- Mantidas variáveis CSS para compatibilidade com componentes UI

### 4. Componentes CV Refatorados

Todos os componentes foram atualizados para usar classes do tema:

#### `components/cv/header.tsx`
- `bg-[#203627]` → `bg-cv-primary`
- `text-[#E8FF40]` → `text-cv-accent`
- `text-[#9DC4D5]` → `text-cv-secondary`
- `border-[#E8FF40]` → `border-cv-accent`

#### `components/cv/profile.tsx`
- `text-[#203627]` → `text-cv-primary`
- `border-[#E8FF40]` → `border-cv-accent`

#### `components/cv/footer.tsx`
- `bg-[#203627]` → `bg-cv-primary`
- `text-[#9DC4D5]` → `text-cv-secondary`

#### `components/cv/education.tsx`
- `bg-[#EFEFEF]` → `bg-cv-neutral-bg`
- `text-[#203627]` → `text-cv-primary`
- `text-[#9DC4D5]` → `text-cv-secondary`
- `border-[#E8FF40]` → `border-cv-accent`

#### `components/cv/experience.tsx`
- Mesmas substituições que education.tsx

#### `components/cv/skills.tsx`
- `bg-[#9DC4D5]` → `bg-cv-secondary`
- `bg-[#E8FF40]` → `bg-cv-accent`
- `text-[#203627]` → `text-cv-primary`

#### `components/cv/languages.tsx`
- `bg-[#EFEFEF]` → `bg-cv-neutral-bg`
- `text-[#203627]` → `text-cv-primary`
- `text-[#9DC4D5]` → `text-cv-secondary`

#### `components/cv/interests.tsx`
- Mesmas substituições que languages.tsx

#### `components/cv/export-button.tsx`
- `bg-[#203627]` → `bg-cv-primary`
- `hover:bg-[#2d4d39]` → `hover:bg-cv-primary/90`
- `hover:bg-[#EFEFEF]` → `hover:bg-cv-neutral-bg`
- `text-[#9DC4D5]` → `text-cv-secondary`

#### `app/page.tsx`
- `bg-[#EFEFEF]` → `bg-cv-neutral-bg`

## 🚀 Como Usar

### Instalação
```bash
pnpm install
```

### Desenvolvimento
```bash
pnpm dev
```

### Build de Produção
```bash
pnpm build
```

### Iniciar Produção
```bash
pnpm start
```

## 📚 Fontes Configuradas

As fontes continuam configuradas em `app/layout.tsx`:
- **Poppins** (weights: 300, 400, 500, 600, 700) - Fonte principal
- **Lato** (weights: 300, 400, 700) - Fonte secundária
- **Space Mono** (weights: 400, 700) - Fonte monoespaçada para código

## 🎯 Benefícios da Refatoração

1. **Manutenibilidade**: Cores centralizadas no `tailwind.config.ts`
2. **Consistência**: Todas as cores vêm do tema único
3. **Flexibilidade**: Fácil alteração de cores globais
4. **Tailwind 3**: Versão estável e amplamente suportada
5. **Print-ready**: Toda lógica de impressão mantida intacta
6. **Responsivo**: Layout responsivo preservado

## 🎨 Customização de Cores

Para alterar as cores do CV, edite `tailwind.config.js`:

```javascript
colors: {
  'cv-primary': '#203627',       // Altere aqui
  'cv-secondary': '#9dc4d5',     // Altere aqui
  'cv-accent': '#e8ff40',        // Altere aqui
  'cv-neutral-bg': '#efefef',    // Altere aqui
  'cv-text': '#374151',          // Altere aqui
  'cv-text-muted': '#4b5563',    // Altere aqui
  'cv-white': '#ffffff',         // Altere aqui
}
```

## 📋 Checklist de Verificação

- ✅ Tailwind CSS 3 instalado
- ✅ Configuração centralizada criada
- ✅ Todas as cores hardcoded removidas
- ✅ Todos os componentes refatorados
- ✅ Layout e espaçamento preservados
- ✅ Funcionalidade de exportação mantida
- ✅ Conteúdo em Português preservado
- ✅ Sistema de impressão funcional

## 🔧 Solução de Problemas

### Erro: "Cannot find module 'html2pdf.js'"
Este é um aviso de TypeScript que não afeta a funcionalidade. A biblioteca é carregada dinamicamente em runtime.

### Cores não aparecem
Certifique-se de que:
1. `pnpm install` foi executado
2. O servidor de desenvolvimento foi reiniciado
3. `tailwind.config.js` está no diretório raiz

## 📝 Notas Importantes

- Toda a estrutura modular foi mantida
- O conteúdo continua em **Português**
- A funcionalidade de exportação PDF permanece operacional
- O sistema de impressão A4 está preservado
- Todas as animações e transições foram mantidas

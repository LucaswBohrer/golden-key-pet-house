# Golden Key Pet House — site conceito (Lucas Bohrer)

Esboço vivo criado por **Lucas Bohrer** para apresentação à Golden Key Pet House
(creche-escola e hospedagem pet, Vila Nova, Novo Hamburgo/RS).
Uso comercial somente mediante contrato.

## Identidade — "a chave da casa"

O chaveiro é a arquitetura: hero com a chave dourada (casinha + patinha, como no
logo real) balançando na argola, serviços como quatro chaves penduradas que giram
ao selecionar, rotina do dia em linha do tempo verde, reserva que "gira a chave"
e cai no WhatsApp com a mensagem pronta.

## Paleta @jorgedaweb (proporção áurea)

Principal dourado amostrado do logo real **#BA9740** (H 42,8° · S 65,6% · V 72,9%):

- Claro (S 61,8% · V 81%) → **#CFAA4F** dourado vivo interativo
- Escuro (V × 0,382) → **#473A18** marrom-dourado profundo (noite da casa)
- Destaque calculado (H −137,5° · V 95%) → #9653F2 violeta — **desvio documentado,
  não usado**: destruiria a identidade dourado + verde natureza. Destaque = verde
  real da casa/grama das artes (#2F5D33 / #3E7C43).

## Conteúdo

100% real a partir do perfil e posts públicos @goldenkeypethouse (15/12/2026):
creche-escola, hospedagem (dezembro 24h), adestramento, táxi dog, rotina,
adaptação e endereço. Sem preço, sem depoimento inventado, sem foto falsa —
logo real 150×150 embutido; quadros reservados para fotos com autorização.
Pesquisa completa em `../pesquisa.md`.

## Marca d'água Lucas Bohrer — mapa de remoção (após contratação e entrada)

1. `components/Watermark.tsx` — canvas runtime + console (remover componente e o
   uso em `app/layout.tsx`).
2. `app/layout.tsx` — `authors`, `creator` e `other.copyright` nos metadados.
3. `components/FaqFooter.tsx` — selo "Esboço conceito · Lucas Bohrer" no rodapé.
4. `LICENSE` e este README — substituir pela licença/documentação do cliente.

## Rodar

```bash
npm install
npm run dev
npm run lint && npm run typecheck && npm run build
```

# Sabor da Baía — Takeaway Moçambicano

Site institucional estático com catálogo interactivo, personalização de pratos e envio directo de pedidos via **WhatsApp**, desenvolvido para um takeaway em Maputo, Moçambique.

## Funcionalidades

- Apresentação institucional (hero, história, métricas, contactos e horários com estado em tempo real de Maputo `Africa/Maputo`).
- Catálogo interactivo com 10 pratos típicos moçambicanos e **Caixa Familiar da Baía**.
- Filtros por categoria, pesquisa sem acentos e etiquetas (*Mais pedidos*, *Com piri-piri*, *Clássicos tradicionais*, *Fresco do dia*).
- Modal de personalização por prato (acompanhamento, nível de piri-piri, adicionais e observações para a cozinha).
- Gaveta de pedido com persistência em `localStorage`, alternância **Entrega ao domicílio / Levantamento ao balcão**, taxas automáticas por bairro de Maputo, métodos de pagamento moçambicanos (**M-Pesa, e-Mola, M-Kesh, POS/Cartão, Dinheiro**) e pré-visualização da mensagem WhatsApp.

## Como personalizar

Edite o objecto `CONFIG` no topo de `app.js`:

- `whatsappNumber`: número real do restaurante com código do país (`258...`), sem espaços nem `+`.
- `displayPhone`, `address`, `openHour`, `closeHour` e `deliveryZones`: actualize os contactos, horário e taxas por bairro.
- `MENU_ITEMS`: adicione, remova ou ajuste pratos e preços em Meticais (`MT`).

## Ficheiros

- `index.html` — Estrutura semântica e modais
- `styles.css` — Sistema de design responsivo em Vanilla CSS
- `app.js` — Catálogo, carrinho e gerador de mensagem WhatsApp
- `assets/` — Fotografias optimizadas dos pratos e cozinha

# Cubo 3D com Three.js

Cena 3D interativa exibindo um cubo com câmera em perspectiva, desenvolvida com [Three.js](https://threejs.org/).

## Descrição

A aplicação renderiza um cubo 3D iluminado em uma cena escura. O cubo gira continuamente para dar um visual mais dinâmico e atraente. O usuário também pode manipular a câmera com o mouse para observar o cubo sob qualquer ângulo. A cena se adapta automaticamente ao redimensionamento da janela.

## Como executar

Sirva os arquivos com qualquer servidor HTTP estático (necessário por usar ES Modules):

```bash
# Opção 1 — Node.js
npx serve .

# Opção 2 — Python
python3 -m http.server
```

Depois abra `http://localhost:3000` (ou a porta indicada) no navegador.

> Não é necessário instalar dependências; o Three.js é carregado via CDN.

## Interação com o mouse

| Ação | Controle |
|---|---|
| Rotacionar | Clique esquerdo + arrastar |
| Zoom | Scroll do mouse |
| Mover (pan) | Clique direito + arrastar |

## Câmera e perspectiva

A câmera do tipo `PerspectiveCamera` simula a visão humana: objetos mais distantes aparecem menores, criando a sensação de profundidade. Os parâmetros usados são:

- **FOV (campo de visão):** 75°
- **Aspect ratio:** ajustado dinamicamente ao tamanho da janela
- **Near / Far:** 0.1 a 1000 unidades (define o volume de recorte visível)

O `OrbitControls` permite girar, aproximar e mover a câmera ao redor do cubo com suavidade (damping ativado).

# Renderização de videoaulas preliminares

Fonte: Roteiros e planos de cenas em docs/academy/videoaulas. Áudios e MP4 entregues separadamente, sem incorporar vídeos comerciais ao repositório público.

Narração existente, voz pública HeyGen Lucilene, pt-BR, sem clonagem. Geração interrompida na quarta aula por cota insuficiente. Não tentar novamente sem resolver o recurso e a autorização aplicável. Não substituir roteiro por vídeo nem marcar os 42 vídeos concluídos.

Para cada aula renderizável, colocar narracao.wav e timing.json em MEDIA_ROOT/LESSON_ID. timing.json contém duration e words com start_time/end_time retornados pela síntese. Executar:

    python scripts/academy/video/render.py m1-a01 MEDIA_ROOT REPOSITORY_ROOT

Dependências: Python, Pillow, FFmpeg com libx264 e fonte DejaVu Sans. Diagramação e relações desenhadas em código, sem diagramas técnicos gerados por imagem. Fotografia ilustrativa sintética reutilizada do acervo autorizado da Academia, offshore-plataforma.webp. Fonte DejaVu Sans sob licença própria, preservada em font-license.txt.

Direção visual: Petróleo, verde e dourado da Academia, texto legível e diagramas de processo. Narração preservada em velocidade natural. Legendas baseadas em tempos de palavra, sem distribuição artificial uniforme. Sequência editável e limites de revisão registrados por aula. Quadros e metadados não comprovam audição ou revisão humana integral.

Estes arquivos não estão publicados como formação comercial validada. Revisão de conteúdo, fala, sincronismo, ritmo pedagógico e acesso privado continuam necessários.

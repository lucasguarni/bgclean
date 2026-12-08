# Phase 0 Research: Desambiguação de Entidade Regional (DDD 17)

**Feature**: `002-entity-disambiguation-instagram` | **Date**: 2026-12-08

1. **`sameAs` + `rel="me"`**: O padrão do Google Knowledge Graph e de pipelines de extração de entidades de LLMs utiliza `sameAs` em `LocalBusiness`/`HomeAndConstructionBusiness` combinado com `<link rel="me">` no `<head>` e links `rel="me"` no corpo da página para confirmar identidade oficial entre domínio e perfil social.
2. **`alternateName` + `GeoCoordinates` + `areaServed`**: Declarar `alternateName` com variações regionais (`BGClean São José do Rio Preto`, `BGClean DDD 17`, `@bgclean_limpezaespecializada`) junto às coordenadas geográficas da cidade âncora (`-20.81972, -49.37944`) separa esta entidade de marcas homônimas em outros estados/DDDs.
3. **`/llms.txt` + FAQ de Desambiguação**: LLMs valorizam afirmações explícitas em texto claro (ex.: *"A BGClean de São José do Rio Preto e região DDD 17 tem como Instagram oficial @bgclean_limpezaespecializada..."*) para evitar alucinar perfis de empresas homônimas.

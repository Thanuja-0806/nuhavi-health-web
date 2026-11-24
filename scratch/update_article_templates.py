def update_template(filepath):
    print(f"Updating {filepath}...")
    with open(filepath, 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Add import
    import_target = "import ClinicalDiagram from '../../../../components/knowledge-centre/ClinicalDiagram.astro';"
    import_replacement = """import ClinicalDiagram from '../../../../components/knowledge-centre/ClinicalDiagram.astro';
import MedicalVideoExplainer from '../../../../components/knowledge-centre/MedicalVideoExplainer.astro';"""
    
    assert import_target in c, f"import_target not found in {filepath}"
    c = c.replace(import_target, import_replacement, 1)

    # 2. Add to TOC
    toc_target = """            {article.overview && (
              <li><a href="#overview" class="toc-link">Overview</a></li>
            )}
            {article.diagram && ("""
            
    toc_replacement = """            {article.overview && (
              <li><a href="#overview" class="toc-link">Overview</a></li>
            )}
            {article.videoExplainer && (
              <li><a href="#video-explainer" class="toc-link">Video Guide</a></li>
            )}
            {article.diagram && ("""
            
    assert toc_target in c, f"toc_target not found in {filepath}"
    c = c.replace(toc_target, toc_replacement, 1)

    # 3. Add to content
    body_target = """        <!-- Clinical Process Diagram (if present) -->
        {article.diagram && ("""

    body_replacement = """        <!-- Medical Video Explainer (if present) -->
        {article.videoExplainer && (
          <section class="article-video-explainer-section" id="video-explainer" aria-label="Video Explainer">
            <MedicalVideoExplainer
              title={article.videoExplainer.title}
              duration={article.videoExplainer.duration}
              videoSrc={article.videoExplainer.videoSrc}
              posterSrc={article.videoExplainer.posterSrc}
              captionsSrc={article.videoExplainer.captionsSrc}
              description={article.videoExplainer.description}
            />
          </section>
        )}

        <!-- Clinical Process Diagram (if present) -->
        {article.diagram && ("""

    assert body_target in c, f"body_target not found in {filepath}"
    c = c.replace(body_target, body_replacement, 1)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"Successfully updated {filepath}")

update_template('src/pages/en/knowledge-centre/[specialty]/[slug].astro')
update_template('src/pages/en/resources/[specialty]/[slug].astro')

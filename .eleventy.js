// const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const markdownIt = require("markdown-it");
const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");

module.exports = function(eleventyConfig) {

  eleventyConfig.addGlobalData("buildYear", () => new Date().getFullYear());

  // Serve every <img> as resized WebP with width and height set, so pages stay light and don't shift.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    widths: [640, 1280],
    svgShortCircuit: true,
    urlPath: "/img/opt/",
    outputDir: "public/img/opt/",
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async", sizes: "(min-width: 768px) 42rem, 100vw" } }
  });

  // details.md files are read into the project pages below; they are not pages themselves.
  eleventyConfig.ignores.add("src/projects/**/details.md");

  // Entries whose "group" is listed in src/_data/visibility.json hiddenGroups are left out of the build.
  const { hiddenGroups = [] } = require("./src/_data/visibility.json");
  const isVisible = item => !(item && item.group && hiddenGroups.includes(item.group));
  eleventyConfig.addFilter("visible", items => (items || []).filter(isVisible));

  const companiesData = require("./src/_data/companies.json").filter(isVisible);
  eleventyConfig.addCollection("companies", function () {
    return companiesData;
  });

  const allProjects = require("./src/_data/portfolio.json");
  const portfolio = allProjects.filter(isVisible);
  // Hidden projects' folders are skipped entirely, so their details.md is not rendered as a page.
  allProjects.filter(project => !isVisible(project)).forEach(project => {
    eleventyConfig.ignores.add(`src/projects/${project['project-slug']}/**`);
  });
  eleventyConfig.addCollection("projects", function(collectionApi) {
    const md = new markdownIt();

    // Extend markdown-it to rewrite paths
    md.core.ruler.push("rewrite_image_and_link_paths", function(state) {
      const projectSlug = state.env.projectSlug || ""; // Get project slug from environment

      // The page already has an h1, so a document that starts at h1 moves down one level.
      const headings = state.tokens.filter(token => /^heading_(open|close)$/.test(token.type));
      if (headings.some(token => token.tag === "h1")) {
        headings.forEach(token => { token.tag = `h${Math.min(6, Number(token.tag[1]) + 1)}`; });
      }

      state.tokens.forEach(token => {
        if (token.type === "inline" && token.children) {
          token.children.forEach(child => {
            // Rewrite image paths (![]())
            if (child.type === "image") {
              child.attrSet("src", `/projects/${projectSlug}/${child.attrGet("src")}`);
            }

            // Rewrite link paths ([]())
            if (child.type === "link_open") {
              const href = child.attrGet("href");
              if (href && !href.startsWith("http") && !href.startsWith("/")) {
                child.attrSet("href", `/projects/${projectSlug}/${href}`);
              }
            }
          });
        }
      });
    });

    // Screenshots are shown at column width, so each one links to the full-size file.
    const renderImage = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, idx, options, env, self) => {
      const image = renderImage(tokens, idx, options, env, self);
      const linked = tokens.slice(0, idx).filter(token => token.type === "link_open").length > tokens.slice(0, idx).filter(token => token.type === "link_close").length;
      return linked ? image : `<a class="zoom" href="${md.utils.escapeHtml(tokens[idx].attrGet("src"))}">${image}</a>`;
    };

    return portfolio.map(project => {
      const markdownPath = path.join(__dirname, `src/projects/${project['project-slug']}/details.md`);
      const env = { projectSlug: project['project-slug'] };
      const markdown = fs.existsSync(markdownPath) ? fs.readFileSync(markdownPath, "utf-8").trim() : "";
      // Narrative source, in order: details.md, then the JSON "details", then the JSON "description".
      // An empty details.md must not hide the JSON text.
      const narrative = markdown || (project.details || "").trim() || (project.description || "").trim();
      if (narrative) {
        // JSON text separates paragraphs with single newlines; markdown needs blank lines.
        project.details = md.render(markdown || narrative.split("\n").join("\n\n"), env);
      } else {
        project.details = "<p>Details not available.</p>";
      }
      return project;
    });
  });
  
  // Copy project images dynamically
  portfolio.forEach(project => {
    eleventyConfig.addPassthroughCopy({
      [`src/projects/${project['project-slug']}/img`]: `projects/${project['project-slug']}/img`,
      [`src/projects/${project['project-slug']}/docs`]: `projects/${project['project-slug']}/docs`
    });
  });

  eleventyConfig.addCollection("skillCounts", function (collectionApi) {
    const skillCounts = {};

    portfolio.forEach(project => {
      if (project.skills) {
        project.skills.forEach(skill => {
          skillCounts[skill] = (skillCounts[skill] || 0) + 1;
        });
      }
    });
    
    return Object.entries(skillCounts)
      .map(([skill, count]) => ({ skill, count }))
      .sort((a, b) => b.count - a.count);
  });

  eleventyConfig.addCollection("toolCounts", function (collectionApi) {
    const toolCounts = {};

    portfolio.forEach(project => {
      
      if (project.tools) {
        project.tools.forEach(tool => {
          toolCounts[tool] = (toolCounts[tool] || 0) + 1;
        });
      }
    });
    return Object.entries(toolCounts)
      .map(([tool, count]) => ({ tool, count }))
      .sort((a, b) => b.count - a.count);
  });

  eleventyConfig.addCollection("languageCounts", function (collectionApi) {
    const languageCounts = {};

    portfolio.forEach(project => {
      if (project.languages) {
        project.languages.forEach(language => {
          languageCounts[language] = (languageCounts[language] || 0) + 1;
        });
      }
    });
    
    return Object.entries(languageCounts)
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count);
  });

  eleventyConfig.addCollection("protocolCounts", function (collectionApi) {
    const protocolCounts = {};

    portfolio.forEach(project => {
      if (project.protocols) {
        project.protocols.forEach(protocol => {
          protocolCounts[protocol] = (protocolCounts[protocol] || 0) + 1;
        });
      }
    });

    return Object.entries(protocolCounts)
      .map(([protocol, count]) => ({ protocol, count }))
      .sort((a, b) => b.count - a.count);
  });

  eleventyConfig.addPassthroughCopy('./src/img');
  eleventyConfig.addPassthroughCopy('./src/js');
  eleventyConfig.addPassthroughCopy({ './src/Walter_Moore_Resume.pdf': 'Walter_Moore_Resume.pdf' });
  eleventyConfig.setServerOptions({
    watch: ['./public/css/styles.css']
  });

  eleventyConfig.addFilter("firstRows", (rows, n) => (rows || []).slice(0, n));
  eleventyConfig.addFilter("shortUrl", url => url.replace(/^https?:\/\/(web\.archive\.org\/web\/\d+\/http:\/\/)?(www\.)?/, "").replace(/\/$/, ""));
  eleventyConfig.addFilter("jsonify", obj => JSON.stringify(obj).replace(/</g, "\\u003c"));

  eleventyConfig.addFilter("filterByCompany", (projects, companySlug) => {
    return projects.filter(project => isVisible(project) && project['company-slug'] === companySlug);
  });

  eleventyConfig.addFilter("findCompany", (slug, companies) => {
    return companies.find(company => company.slug === slug);
  });

  

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
      input: 'src',
      output: 'public'
    }
  }
}
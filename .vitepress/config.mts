import { defineConfig } from 'vitepress'

const docsifyHashRedirect = `(function(){var h=window.location.hash;if(!h||h.indexOf('#/')!==0)return;var r=h.slice(1);var q=r.indexOf('?');var p=q===-1?r:r.slice(0,q);var s=q===-1?'':r.slice(q+1);var a='';var hi=p.indexOf('#');if(hi!==-1){a=p.slice(hi+1);p=p.slice(0,hi);}p='/'+p.replace(/^\\/+/, '').replace(/\\.md$/i,'').replace(/\\/+$/,'');var id=new URLSearchParams(s).get('id')||a;if(p==='/'&&id)p='/home';window.location.replace(p+(id?'#'+encodeURIComponent(id):''));})();`

export default defineConfig({
  title: 'Hive CE',
  titleTemplate: ':title | Hive CE Docs',
  description: 'Documentation for Hive CE, a lightweight and blazing fast key-value database written in pure Dart.',
  lang: 'en-US',
  cleanUrls: true,
  srcExclude: ['README.md'],

  sitemap: {
    hostname: 'https://docs.hive.isar.community',
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/assets/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#F59E0B' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Hive CE Docs' }],
    ['meta', { property: 'og:description', content: 'Documentation for Hive CE, a lightweight and blazing fast key-value database written in pure Dart.' }],
    ['meta', { property: 'og:image', content: 'https://docs.hive.isar.community/assets/og-image.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:description', content: 'Documentation for Hive CE, a lightweight and blazing fast key-value database written in pure Dart.' }],
    ['meta', { name: 'twitter:image', content: 'https://docs.hive.isar.community/assets/og-image.png' }],
    ['script', {}, docsifyHashRedirect],
  ],

  transformHead({ pageData }) {
    if (pageData.isNotFound) return []
    const canonicalPath = pageData.relativePath
      .replace(/(?:^|\/)index\.md$/, '')
      .replace(/\.md$/, '')
    const canonicalUrl = `https://docs.hive.isar.community/${canonicalPath}`
    const pageTitle =
      pageData.title && pageData.title !== 'Hive CE Docs'
        ? `${pageData.title} | Hive CE Docs`
        : 'Hive CE Docs'

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
    ]
  },

  themeConfig: {
    logo: {
      light: '/assets/logo-light.svg',
      dark: '/assets/logo-dark.svg',
      alt: 'Hive CE',
    },
    siteTitle: false,

    nav: [
      { text: 'Quick Start', link: '/home' },
      { text: 'Samples', link: 'https://github.com/IO-Design-Team/hive_ce_samples' },
      { text: 'pub.dev', link: 'https://pub.dev/packages/hive_ce' },
      {
        text: 'Ask for Help',
        link: 'https://github.com/IO-Design-Team/hive_ce/issues/new?assignees=&labels=question&template=question.md&title=',
      },
    ],

    sidebar: [
      {
        items: [{ text: 'Quick Start', link: '/home' }],
      },
      {
        text: 'Basics',
        items: [
          { text: 'What are boxes?', link: '/basics/boxes' },
          { text: 'Read & Write', link: '/basics/read_write' },
          { text: 'Hive in Flutter', link: '/basics/hive_in_flutter' },
          { text: 'Auto increment & indices', link: '/basics/auto_increment' },
        ],
      },
      {
        text: 'Migration Guides',
        items: [
          { text: 'Hive to Hive CE', link: '/migrations/hive_to_hive_ce' },
          { text: 'HiveTypes to GenerateAdapters', link: '/migrations/hive_types_to_generate_adapters' },
          { text: 'Transitive Hive dependencies', link: '/migrations/transitive_hive_dependencies' },
        ],
      },
      {
        text: 'Custom Objects',
        items: [
          { text: 'TypeAdapters', link: '/custom-objects/type_adapters' },
          { text: 'Generate adapters', link: '/custom-objects/generate_adapters' },
          { text: 'Field converters', link: '/custom-objects/field_converters' },
          { text: 'Create adapter manually', link: '/custom-objects/create_adapter_manually' },
        ],
      },
      {
        text: 'Flutter Tutorials',
        items: [
          { text: 'Dark Mode Switch', link: '/tutorials/dark_mode_switch' },
          { text: 'Favorite Books', link: '/tutorials/favorite_books' },
          { text: 'Sketchpad', link: '/tutorials/sketchpad' },
          { text: 'Contacts', link: '/tutorials/contacts' },
        ],
      },
      {
        text: 'Advanced',
        items: [
          { text: 'Isolates', link: '/advanced/isolates' },
          { text: 'Lazy box', link: '/advanced/lazy_box' },
          { text: 'Encrypted box', link: '/advanced/encrypted_box' },
          { text: 'Compaction', link: '/advanced/compaction' },
          { text: 'Watch changes', link: '/advanced/watch_changes' },
          { text: 'BoxCollection', link: '/advanced/box_collection' },
        ],
      },
      {
        text: 'Best Practices',
        items: [
          { text: 'Modelling data', link: '/best-practices/modelling_data' },
          { text: 'When to use Hive', link: '/best-practices/when_to_use_hive' },
        ],
      },
      {
        text: 'More',
        items: [
          { text: 'DevTools extension', link: '/more/devtools_extension' },
          { text: 'Browser support', link: '/more/browser' },
          { text: 'Logging', link: '/more/logging' },
          { text: 'Frequently Asked Questions', link: '/more/faq' },
          { text: 'Limitations', link: '/more/limitations' },
          { text: 'Community Tools', link: '/more/community_tools' },
        ],
      },
      {
        text: 'Deprecated',
        collapsed: true,
        items: [
          { text: 'Deprecation Policy', link: '/deprecated/deprecation_policy' },
          { text: 'ValueListenable', link: '/deprecated/value_listenable' },
          { text: 'HiveType annotations', link: '/deprecated/hive_type_annotations' },
          { text: 'HiveObject', link: '/deprecated/hive_object' },
          { text: 'HiveList', link: '/deprecated/hive_list' },
          { text: 'Snippets for VSCode', link: '/deprecated/vscode-snippets' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/IO-Design-Team/hive_ce' },
    ],

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/IO-Design-Team/hive_ce_docs/edit/master/:path',
      text: 'Edit this page on GitHub',
    },

    notFound: {
      title: 'Hive ate this page...',
      quote: "We couldn't find the page you were looking for.",
      linkText: 'Take me home',
    },
  },
})

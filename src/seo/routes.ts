// Single source of truth for the indexable pages. Read by the browser (to
// keep the head in sync while navigating) and by the build (to write one
// static HTML file per page, with its own title, description and readable
// content, plus the sitemap). Keep it free of imports so both can use it.

export const SITE_URL = 'https://bernardo-kra.github.io'
export const PERSON_NAME = 'Bernardo Kraczkowski'

export interface SeoRoute {
  path: string
  title: string
  description: string
  heading: string
  intro: string
  priority: string
}

export const SEO_ROUTES: SeoRoute[] = [
  {
    path: '/',
    title: `${PERSON_NAME} | Programador e Desenvolvedor Frontend React`,
    description:
      'Bernardo Kraczkowski é programador e desenvolvedor Frontend com React e TypeScript. Veja experiência profissional, estudos interativos, currículo e contato.',
    heading: PERSON_NAME,
    intro:
      'Programador e desenvolvedor Frontend com React e TypeScript, com experiência em e-commerce e qualidade de software (QA). Aqui estão meus estudos interativos, meu currículo e formas de contato.',
    priority: '1.0',
  },
  {
    path: '/portfolio',
    title: `${PERSON_NAME} | Portfólio e currículo de programador Frontend`,
    description:
      'Portfólio e currículo de Bernardo Kraczkowski, programador Frontend: experiência com React, TypeScript, e-commerce e QA, projetos e contato profissional.',
    heading: `${PERSON_NAME}: portfólio e currículo`,
    intro:
      'Desenvolvedor Frontend com experiência em React, TypeScript, e-commerce e qualidade de software. Conheça minha trajetória profissional, as tecnologias que uso e baixe meu currículo.',
    priority: '0.9',
  },
  {
    path: '/learning',
    title: `Bastidores de uma interface | ${PERSON_NAME}`,
    description:
      'Bastidores de uma interface: crie ícones em pixel art, teste animações, resolva desafios visuais e experimente as decisões por trás de uma tela.',
    heading: 'Bastidores de uma interface',
    intro:
      'Um laboratório interativo de Bernardo Kraczkowski sobre as decisões por trás de uma tela: pixel art, animações e desafios visuais.',
    priority: '0.7',
  },
  {
    path: '/pomodoro',
    title: `Pomodoro Timer em React | ${PERSON_NAME}`,
    description:
      'Timer Pomodoro feito em React por Bernardo Kraczkowski: ciclos de foco, pausas, tarefas e histórico em uma aplicação web.',
    heading: 'Pomodoro Timer',
    intro:
      'Estudo de estado, ciclos de foco e organização de tarefas em uma aplicação React.',
    priority: '0.6',
  },
  {
    path: '/generative',
    title: `Arte generativa com Canvas | ${PERSON_NAME}`,
    description:
      'Arte generativa em Canvas criada por Bernardo Kraczkowski: algoritmos, padrões visuais e interação para transformar código em imagem.',
    heading: 'Arte generativa',
    intro:
      'Algoritmos, padrões visuais e interação com Canvas para transformar código em imagem.',
    priority: '0.6',
  },
  {
    path: '/experimental3d',
    title: `Neon Bay, terminal interativo | ${PERSON_NAME}`,
    description:
      'Neon Bay: um terminal de espionagem steampunk com mapa vetorial, sintonia de sinais e uma missão interativa, criado por Bernardo Kraczkowski.',
    heading: 'Neon Bay',
    intro:
      'Um terminal de espionagem steampunk com mapa vetorial, sintonia de sinais e uma missão interativa.',
    priority: '0.6',
  },
  {
    path: '/agency',
    title: `Forma, estúdio criativo conceitual | ${PERSON_NAME}`,
    description:
      'Forma: estúdio criativo conceitual. Um estudo de design editorial, interfaces responsivas e desenvolvimento com React e TypeScript.',
    heading: 'Forma, estúdio criativo',
    intro:
      'Um estudo de design editorial, interfaces responsivas e desenvolvimento com React e TypeScript.',
    priority: '0.6',
  },
  {
    path: '/landing',
    title: `Landing page editorial | ${PERSON_NAME}`,
    description:
      'Estudo de landing page editorial escura com movimento coreografado, feito em React e TypeScript por Bernardo Kraczkowski.',
    heading: 'Landing page editorial',
    intro:
      'Estudo de landing page com layout editorial, tipografia e movimento coreografado.',
    priority: '0.5',
  },
  {
    path: '/privacy',
    title: `Privacidade | ${PERSON_NAME}`,
    description:
      'Como o site de Bernardo Kraczkowski trata dados, cookies e preferências de privacidade.',
    heading: 'Privacidade',
    intro: 'Como este site trata dados, cookies e preferências de privacidade.',
    priority: '0.2',
  },
]

// GitHub Pages serves a page folder at "/route/" (it redirects "/route"
// there), so that is the address search engines should index.
export function canonicalUrl(path: string) {
  return `${SITE_URL}${path === '/' ? '/' : `${path}/`}`
}

export function findSeoRoute(path: string) {
  return SEO_ROUTES.find((route) => route.path === path)
}

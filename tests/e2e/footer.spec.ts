import { test, expect, type Page, type Route } from '@playwright/test'

/**
 * e2e del pie de página (REQ-5, capacidad pie-de-pagina).
 * Cada test lleva el prefijo PF<n> y cubre el criterio de aceptación n del análisis.
 */

const DESTINOS = {
  facebook: 'https://www.facebook.com/cetpinamar/',
  instagram: 'https://www.instagram.com/cetpinamar/#',
  whatsapp:
    'https://api.whatsapp.com/send/?phone=542254625253&text=Hola+CET%21&type=phone_number&app_absent=0',
  mail: 'mailto:info@cetpinamar.com.ar',
  tienda: 'https://mercadolibre.com.ar/pagina/cetclubempleadostelpin',
  mapas: 'https://www.google.com/search?rlz=1C1CHBD_esAR860AR862',
}

const NAVEGACION = ['Inicio', 'Socio', 'Institucional', 'Tienda', 'Agente IA', 'App CET']
const DEPORTES = ['Hockey', 'Patin', 'Arquería3D', 'Ciclismo']
const COLONIA = 'Colonia / Campus Deportivo'

/** Registra las llamadas a window.open en lugar de abrir pestañas reales. */
const interceptarAperturas = async (page: Page) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __aperturas: Array<[string, string | undefined]> }
    w.__aperturas = []
    window.open = ((url?: string | URL, target?: string) => {
      w.__aperturas.push([String(url), target])
      return null
    }) as typeof window.open
  })
}

const aperturas = (page: Page) =>
  page.evaluate(
    () => (window as unknown as { __aperturas: Array<[string, string | undefined]> }).__aperturas,
  )

/** Red externa simulada: todo host que no sea el servidor local se aborta (tiles del mapa, redes, chat). */
const simularRed = async (page: Page) => {
  await page.route(
    (url) => url.hostname !== 'localhost' && url.hostname !== '127.0.0.1',
    async (route: Route) => {
      await route.abort()
    },
  )
}

const abrir = async (page: Page, ruta: string, width = 1280, height = 800) => {
  await page.setViewportSize({ width, height })
  await interceptarAperturas(page)
  await simularRed(page)
  await page.goto(ruta)
  const pie = page.locator('footer#footer')
  await expect(pie).toBeVisible()
  return pie
}

/** Parsea 'rgb(...)' / 'rgba(...)' a [r, g, b, a]. */
const parsearColor = (color: string): [number, number, number, number] => {
  const m = color.match(/rgba?\(([^)]+)\)/)
  if (!m?.[1]) throw new Error(`Color no reconocido: ${color}`)
  const [r = '0', g = '0', b = '0', a = '1'] = m[1].split(',').map((p) => p.trim())
  return [Number(r), Number(g), Number(b), Number(a)]
}

const luminancia = ([r, g, b]: [number, number, number]) => {
  const canal = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)
}

/** Contraste de un color de texto (posiblemente translúcido) sobre un fondo opaco. */
const contraste = (texto: string, fondo: string) => {
  const [r, g, b, a] = parsearColor(texto)
  const [fr, fg, fb] = parsearColor(fondo)
  const mezcla: [number, number, number] = [
    r * a + fr * (1 - a),
    g * a + fg * (1 - a),
    b * a + fb * (1 - a),
  ]
  const l1 = luminancia(mezcla)
  const l2 = luminancia([fr, fg, fb])
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'ignoreErrors' })
})

test('PF1 footer con fondo slate, tipografía Inter y sin tarjeta de Quasar', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional')

  const estilo = await pie.evaluate((el) => {
    const css = getComputedStyle(el)
    return {
      tag: el.tagName,
      fondo: css.backgroundColor,
      fuente: css.fontFamily,
      sombra: css.boxShadow,
      radio: css.borderTopLeftRadius,
      ancho: (el as HTMLElement).offsetWidth,
      anchoVentana: document.documentElement.clientWidth,
    }
  })
  expect(estilo.tag).toBe('FOOTER')
  expect(estilo.fondo).toBe('rgb(15, 23, 42)')
  expect(estilo.fuente).toContain('Inter')
  expect(estilo.sombra).toBe('none')
  expect(estilo.radio).toBe('0px')
  expect(estilo.ancho).toBe(estilo.anchoVentana)

  // Sin q-card, bg-dark ni las clases tipográficas por defecto del framework
  await expect(page.locator('.q-card#footer')).toHaveCount(0)
  await expect(pie.locator('.bg-dark, .text-h6, .text-subtitle2')).toHaveCount(0)
  expect(await pie.getAttribute('class')).not.toMatch(/q-card|bg-dark/)

  // Radios del sistema de diseño en el mapa
  const radioMapa = await pie
    .locator('.app-footer__map')
    .evaluate((el) => getComputedStyle(el).borderTopLeftRadius)
  expect(radioMapa).toBe('14px')

  // El hover usa el color de acento sin desplazar el texto
  const enlace = pie.locator('.app-footer__link').first()
  await enlace.scrollIntoViewIfNeeded()
  const posicion = () =>
    enlace.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height }
    })
  const antes = await posicion()
  await enlace.hover()
  await expect(enlace).toHaveCSS('color', 'rgb(249, 115, 22)')
  expect(await posicion()).toEqual(antes)
})

test('PF2 bloques del footer y barra inferior con el año en curso', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional', 1280)

  const bloques = [
    pie.getByRole('heading', { name: 'CET - Club Empleados Telpin' }),
    pie.getByRole('navigation', { name: 'Navegación' }),
    pie.getByRole('region', { name: 'Deportes y Actividades' }),
    pie.getByRole('region', { name: 'Contacto' }),
    pie.getByRole('region', { name: 'Ubicación' }),
  ]
  for (const bloque of bloques) {
    await expect(bloque).toBeVisible()
  }

  // En 1280 px los cinco bloques comparten la misma fila
  const tops = await pie
    .locator('.app-footer__block')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)))
  expect(tops).toHaveLength(5)
  expect(new Set(tops).size).toBe(1)

  const anio = String(new Date().getFullYear())
  const barra = pie.locator('.app-footer__bottom')
  await expect(barra).toContainText(`© ${anio}`)
  await expect(barra).toContainText('Todos los derechos reservados.')
  await expect(pie.getByText(/derechos reservados/i)).toHaveCount(1)
  await expect(pie.locator('.app-footer__grid').getByText(/derechos reservados/i)).toHaveCount(0)
})

test('PF3 navegación del footer igual a la del encabezado', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional', 1280)
  const nav = pie.getByRole('navigation', { name: 'Navegación' })

  const enlacesPie = (await nav.getByRole('link').allInnerTexts()).map((t) => t.trim())
  expect(enlacesPie).toEqual(NAVEGACION)

  // Mismas etiquetas que los botones del encabezado (sin el desplegable de deportes)
  const botonesEncabezado = (
    await page.locator('.app-nav-desktop > .app-nav-btn:not(.q-btn-dropdown)').allInnerTexts()
  ).map((t) => t.replace(/^\S+\s*\n?/, '').trim())
  for (const etiqueta of NAVEGACION) {
    expect(botonesEncabezado.some((b) => b.endsWith(etiqueta))).toBe(true)
  }

  // Enlace interno: navega sin recargar y queda al inicio del contenido
  await page.evaluate(() => {
    ;(window as unknown as { __sinRecarga: boolean }).__sinRecarga = true
  })
  await nav.getByRole('link', { name: 'Socio' }).click()
  await expect(page).toHaveURL(/#\/socio$/)
  expect(await page.evaluate(() => (window as unknown as { __sinRecarga?: boolean }).__sinRecarga)).toBe(
    true,
  )
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)

  // La tienda abre en una pestaña nueva
  await page.getByRole('navigation', { name: 'Navegación' }).getByRole('link', { name: 'Tienda' }).click()
  expect(await aperturas(page)).toContainEqual([DESTINOS.tienda, '_blank'])
  await expect(page).toHaveURL(/#\/socio$/)
})

test('PF4 deportes del footer y colonia', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional', 1280)
  const bloque = pie.getByRole('region', { name: 'Deportes y Actividades' })

  const entradas = (await bloque.getByRole('link').allInnerTexts()).map((t) => t.trim())
  expect(entradas).toEqual([...DEPORTES, COLONIA])
  expect(entradas).not.toContain('Running')

  await bloque.getByRole('link', { name: 'Hockey' }).click()
  await expect(page).toHaveURL(/#\/deporte\/Hockey$/)

  await page
    .getByRole('region', { name: 'Deportes y Actividades' })
    .getByRole('link', { name: COLONIA })
    .click()
  await expect(page).toHaveURL(/#\/colonia$/)
})

test('PF5 accesos de contacto con sus destinos y nombre accesible', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional', 1280)
  const contacto = pie.getByRole('region', { name: 'Contacto' })

  const accesos: Array<[string, string]> = [
    ['Facebook', DESTINOS.facebook],
    ['Instagram', DESTINOS.instagram],
    ['WhatsApp', DESTINOS.whatsapp],
    ['Enviar Mail', DESTINOS.mail],
  ]
  for (const [nombre, destino] of accesos) {
    await contacto.getByRole('button', { name: nombre, exact: true }).click()
    expect(await aperturas(page)).toContainEqual([destino, '_blank'])
  }

  // El chat del agente carga el widget de atención
  await contacto.getByRole('button', { name: 'Abrir chat de ayuda' }).click()
  await expect(page.locator('script[src*="go.botmaker.com"]')).toHaveCount(1)

  // Ningún control por icono sin nombre accesible
  const sinNombre = await contacto.locator('button').evaluateAll(
    (els) => els.filter((el) => !el.getAttribute('aria-label') && !el.textContent?.trim()).length,
  )
  expect(sinNombre).toBe(0)
})

test('PF6 correo y teléfono como texto seleccionable', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional', 1280)
  const contacto = pie.getByRole('region', { name: 'Contacto' })

  const correo = contacto.getByRole('link', { name: 'info@cetpinamar.com.ar' })
  await expect(correo).toHaveAttribute('href', DESTINOS.mail)

  const telefono = contacto.getByRole('link', { name: '+54 2254 62-5253' })
  await expect(telefono).toHaveAttribute('href', DESTINOS.whatsapp)
  await expect(telefono).toHaveAttribute('target', '_blank')

  for (const texto of [correo, telefono]) {
    const seleccion = await texto.locator('span').evaluate((el) => {
      const rango = document.createRange()
      rango.selectNodeContents(el)
      const sel = window.getSelection()
      sel?.removeAllRanges()
      sel?.addRange(rango)
      return { seleccionado: sel?.toString(), userSelect: getComputedStyle(el).userSelect }
    })
    expect(seleccion.userSelect).not.toBe('none')
    expect(['info@cetpinamar.com.ar', '+54 2254 62-5253']).toContain(seleccion.seleccionado)
  }
})

test('PF7 mapa montado en #map, sin borde blanco, y acceso a cómo llegar', async ({ page }) => {
  for (const [ancho, alto] of [
    [1280, 800],
    [390, 844],
  ]) {
    const pie = await abrir(page, '/#/institucional', ancho, alto)
    const mapa = pie.locator('.app-footer__map #map')
    await expect(mapa).toHaveCount(1)
    // OpenLayers montó su viewport en la carga inicial, sin redimensionar
    await expect(mapa.locator('.ol-viewport')).toHaveCount(1)
    const caja = await mapa.boundingBox()
    expect(caja?.height ?? 0).toBeGreaterThanOrEqual(180)

    const borde = await pie
      .locator('.app-footer__map')
      .evaluate((el) => getComputedStyle(el).borderTopWidth)
    expect(borde).toBe('0px')
  }

  await page.getByRole('button', { name: 'Cómo llegar' }).click()
  const abiertas = await aperturas(page)
  expect(abiertas.some(([url, target]) => url.startsWith(DESTINOS.mapas) && target === '_blank')).toBe(
    true,
  )
})

test('PF8 responsive sin desborde y bloques apilados en pantallas angostas', async ({ page }) => {
  for (const ancho of [1280, 980, 620, 390]) {
    const pie = await abrir(page, '/#/institucional', ancho, 900)
    await pie.scrollIntoViewIfNeeded()

    const desborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(desborde, `desborde horizontal en ${ancho}px`).toBeLessThanOrEqual(0)

    const cajas = await pie.locator('.app-footer__block').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect()
        return { left: Math.round(r.left), top: Math.round(r.top), right: Math.round(r.right) }
      }),
    )
    for (const caja of cajas) {
      expect(caja.right, `bloque recortado en ${ancho}px`).toBeLessThanOrEqual(ancho)
    }

    if (ancho <= 620) {
      // Una sola columna, en orden de lectura
      expect(new Set(cajas.map((c) => c.left)).size).toBe(1)
      cajas.slice(1).forEach((caja, i) => {
        expect(caja.top).toBeGreaterThan(cajas[i]?.top ?? Infinity)
      })
    }

    const mapa = await pie.locator('#map').boundingBox()
    expect(mapa?.height ?? 0, `mapa sin altura legible en ${ancho}px`).toBeGreaterThanOrEqual(180)
    await page.unrouteAll({ behavior: 'ignoreErrors' })
  }
})

test('PF9 contraste mínimo 4.5:1 y foco visible con el teclado', async ({ page }) => {
  const pie = await abrir(page, '/#/institucional', 1280)
  const fondo = await pie.evaluate((el) => getComputedStyle(el).backgroundColor)

  const textos = [
    '.app-footer__brand-name',
    '.app-footer__heading',
    '.app-footer__link',
    '.app-footer__copyright',
  ]
  for (const selector of textos) {
    const color = await pie.locator(selector).first().evaluate((el) => getComputedStyle(el).color)
    expect(contraste(color, fondo), `contraste de ${selector}`).toBeGreaterThanOrEqual(4.5)
  }

  // Recorrido con Tab desde el primer enlace: orden de lectura y foco visible
  const primero = pie.locator('.app-footer__link').first()
  await primero.focus()
  const esperados = await pie
    .locator('.app-footer__link, .app-footer__social-btn, .app-footer__directions')
    .count()

  const recorrido: Array<{ dentro: boolean; outline: string; orden: number; clase: string }> = []
  for (let i = 1; i < esperados; i++) {
    await page.keyboard.press('Tab')
    recorrido.push(
      await page.evaluate(() => {
        const el = document.activeElement as HTMLElement
        const footer = document.getElementById('footer')
        const todos = Array.from(
          footer?.querySelectorAll('.app-footer__link, .app-footer__social-btn, .app-footer__directions') ?? [],
        )
        return {
          dentro: !!footer?.contains(el),
          // Indicador visible: contorno o anillo (los q-btn usan box-shadow por su outline: 0 !important)
          outline:
            getComputedStyle(el).outlineStyle !== 'none'
              ? getComputedStyle(el).outlineStyle
              : getComputedStyle(el).boxShadow,
          orden: todos.indexOf(el),
          clase: el.className,
        }
      }),
    )
  }
  recorrido.forEach((paso, i) => {
    expect(paso.dentro).toBe(true)
    expect(paso.orden).toBe(i + 1)
    expect(paso.outline, `foco sin indicador en ${paso.clase}`).not.toBe('none')
  })
})

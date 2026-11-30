import { test, expect, type Page, type Route } from '@playwright/test'

const CORS = { 'Access-Control-Allow-Origin': '*' }

const sembrarSesion = async (page: Page) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'authStore',
      JSON.stringify({
        user: null,
        loading: false,
        token: 'e2e-token',
        tokenExpiration: Date.now() + 3600e3,
        isAuthenticated: true,
      }),
    )
    localStorage.setItem(
      'perfil',
      JSON.stringify({
        perfiles: [
          {
            id: '1',
            numeroCliente: '1',
            persona: 'Prueba, Socio (DNI 12345678)',
            apellido: 'Prueba',
            nombre: 'Socio',
            dni: '12345678',
            mail: 'e2e@example.com',
            name: 'Socio',
            datafirebase: [],
            url: '',
          },
        ],
        perfilIndex: 0,
        cuentasCobros: [],
        movimientosCuentasCobro: [],
        socio: null,
        cuentaSeleccionada: null,
        admin: false,
        loading: false,
        isAuthenticated: true,
        user: null,
      }),
    )
  })
}

/** Red externa simulada: miclub responde vacío y cualquier otro host se aborta. */
const simularRed = async (page: Page) => {
  await page.route(
    (url) => url.hostname !== 'localhost' && url.hostname !== '127.0.0.1',
    async (route: Route) => {
      const url = new URL(route.request().url())
      if (url.hostname === 'miclub.cetpinamar.com.ar') {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          headers: CORS,
          body: JSON.stringify({ status: 'OK', result: [] }),
        })
        return
      }
      await route.abort()
    },
  )
}

const abrir = async (page: Page, ruta: string, viewport: { width: number; height: number }) => {
  await page.setViewportSize(viewport)
  await sembrarSesion(page)
  await simularRed(page)
  await page.goto(ruta)
}

/** Resuelve un token CSS del tema (p. ej. '--color-primary') a su color calculado en el navegador. */
const resolverToken = (page: Page, token: string) =>
  page.evaluate((nombre) => {
    const el = document.createElement('div')
    el.style.color = `var(${nombre})`
    document.body.appendChild(el)
    const color = getComputedStyle(el).color
    el.remove()
    return color
  }, token)

/** Componentes 'r, g, b' de un color 'rgb(r, g, b)' o 'rgba(r, g, b, a)'. */
const componentesRgb = (color: string) => {
  const m = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/)
  if (!m) throw new Error(`Color no resuelto a rgb: ${color}`)
  return `${m[1]}, ${m[2]}, ${m[3]}`
}

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'ignoreErrors' })
})

test('PS1 credencial con colores de marca y mismo tamaño', async ({ page }) => {
  await abrir(page, '/#/homePerfil', { width: 1280, height: 800 })
  await page.getByRole('button', { name: /Credencial/ }).first().click()

  const credencial = page.locator('.contenedor-credencial')
  await expect(credencial).toBeVisible()

  const estilo = await credencial.evaluate((el) => {
    const css = getComputedStyle(el)
    const caja = el as HTMLElement
    // offsetWidth/offsetHeight miden el layout sin las transformaciones de la animación del diálogo
    return {
      fondo: css.backgroundImage,
      sombra: css.boxShadow,
      ancho: caja.offsetWidth,
      alto: caja.offsetHeight,
    }
  })

  // Ya no usa los azules fijos anteriores (#1976d2 / #0d47a1)
  expect(estilo.fondo).not.toContain('rgb(25, 118, 210)')
  expect(estilo.fondo).not.toContain('rgb(13, 71, 161)')
  expect(estilo.sombra).not.toContain('rgba(25, 118, 210')
  // Usa el token --color-primary del tema (resuelto en el navegador, no fijado a un valor)
  const primario = await resolverToken(page, '--color-primary')
  const rgbPrimario = componentesRgb(primario)
  expect(estilo.fondo).toContain(`rgb(${rgbPrimario})`)
  expect(estilo.sombra).toContain(`rgba(${rgbPrimario}`)
  // Mismo tamaño y mismo contenido
  expect(estilo.ancho).toBe(400)
  expect(estilo.alto).toBe(250)
  await expect(credencial.locator('.texto-apellido')).toHaveText('Prueba')
  await expect(credencial.locator('.texto-dni')).toContainText('12345678')
})

test('PS2 estado vacio de movimientos con estilo del tema', async ({ page }) => {
  await abrir(page, '/#/movimientos', { width: 1280, height: 800 })

  const vacio = page.locator('.movements-empty')
  await expect(vacio).toBeVisible()
  await expect(vacio).toHaveText('No hay movimientos registrados')

  // Sin el icono de advertencia por defecto de Quasar
  await expect(page.locator('.movements-table .q-table__bottom--nodata .q-icon')).toHaveCount(0)

  // Color de texto del tema: el token --color-text-soft resuelto en el navegador
  const color = await vacio.evaluate((el) => getComputedStyle(el).color)
  expect(color).toBe(await resolverToken(page, '--color-text-soft'))

  // Cabecera de la tabla con los tokens del tema, no con el gris fijo anterior (#f0f0f0)
  const fondoCabecera = await page
    .locator('.movements-table thead th')
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(fondoCabecera).not.toBe('rgb(240, 240, 240)')

  // Sin el borde por defecto de Quasar (rgba(0, 0, 0, 0.12)): la tarjeta contenedora ya aporta el borde del tema
  const bordeTabla = await page
    .locator('.movements-table')
    .first()
    .evaluate((el) => {
      const css = getComputedStyle(el)
      return { ancho: css.borderTopWidth, color: css.borderTopColor }
    })
  const colorBorde = await resolverToken(page, '--color-border')
  expect(bordeTabla.ancho === '0px' || bordeTabla.color === colorBorde).toBe(true)
  expect(bordeTabla.color).not.toBe('rgba(0, 0, 0, 0.12)')
})

test('PS3 mobile sin recorte blanco detras del panel de pestañas', async ({ page }) => {
  await abrir(page, '/#/homePerfil', { width: 390, height: 844 })

  const contenedor = page.locator('.q-tab-panels')
  await expect(contenedor).toBeVisible()

  const fondo = await contenedor.evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(fondo).toBe('rgba(0, 0, 0, 0)')

  // El panel sigue con su borde redondeado sobre ese fondo
  const radio = await page
    .locator('.tab-panel-animated')
    .first()
    .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius))
  expect(radio).toBeGreaterThan(0)
})

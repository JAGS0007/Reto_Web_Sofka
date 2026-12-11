import { BUYER, MESSAGES, PRODUCTS, STANDARD_USER, type Product } from '../src/data/compra.data';
import { test } from '../src/fixtures/pages.fixture';

test.describe('Flujo de compra en Sauce Demo', () => {
  let purchased: Product[];

  test.beforeEach(
    async ({ loginPage, inventoryPage, cartPage, checkoutInformationPage, evidencia }) => {
      purchased = [];

      await test.step('DADO que me autentico con standard_user', async () => {
        await loginPage.open();
        await evidencia('pagina-de-login');
        await loginPage.login(STANDARD_USER);
        await inventoryPage.waitUntilLoaded();
        await evidencia('catalogo');
      });

      await test.step('Y agrego dos productos al carrito', async () => {
        for (const name of PRODUCTS) purchased.push(await inventoryPage.addToCart(name));
        await inventoryPage.header.expectCartCount(PRODUCTS.length);
        await evidencia('productos-agregados');
      });

      await test.step('Y visualizo el carrito', async () => {
        await inventoryPage.header.goToCart();
        await cartPage.waitUntilLoaded();
        await cartPage.expectProducts(purchased);
        await evidencia('carrito');
        await cartPage.checkout();
        await checkoutInformationPage.waitUntilLoaded();
      });
    },
  );

  test('Escenario exitoso | Compra de dos productos hasta la confirmacion', async ({
    checkoutInformationPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    evidencia,
  }) => {
    await test.step('CUANDO completo el formulario de compra', async () => {
      await checkoutInformationPage.fillForm(BUYER);
      await evidencia('formulario-diligenciado');
      await checkoutInformationPage.submit();
      await checkoutOverviewPage.waitUntilLoaded();
      await checkoutOverviewPage.expectSubtotalOf(purchased);
      await evidencia('resumen-de-compra');
    });

    await test.step('Y finalizo la compra', async () => {
      await checkoutOverviewPage.finish();
    });

    await test.step(`ENTONCES veo la confirmacion "${MESSAGES.orderConfirmed}"`, async () => {
      await checkoutCompletePage.expectConfirmation(MESSAGES.orderConfirmed);
      await evidencia('compra-confirmada');
    });
  });

  test('Escenario fallido | La compra se rechaza sin codigo postal', async ({
    checkoutInformationPage,
    evidencia,
  }) => {
    await test.step('CUANDO envio el formulario sin codigo postal', async () => {
      await checkoutInformationPage.fillForm({ ...BUYER, postalCode: '' });
      await evidencia('formulario-sin-codigo-postal');
      await checkoutInformationPage.submit();
    });

    await test.step('ENTONCES veo el error y la compra no avanza', async () => {
      await checkoutInformationPage.expectRejected(MESSAGES.postalCodeRequired);
      await evidencia('mensaje-de-error');
    });
  });
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../siteConfig';
import {
  buildFormWhatsAppMessage,
  buildPackageWhatsAppMessage,
  buildWhatsAppUrl,
  getPackagesForTransmission,
  isValidDutchPhone,
  normalizeWhatsAppNumber,
  validateProeflesForm,
} from './booking';

test('normalizeWhatsAppNumber converts Rijschool Ribbaz 06 number to 31645757566', () => {
  assert.equal(normalizeWhatsAppNumber('06 45757566'), '31645757566');
  assert.equal(normalizeWhatsAppNumber('+31 6 45757566'), '31645757566');
  assert.equal(normalizeWhatsAppNumber('0031645757566'), '31645757566');
  assert.equal(normalizeWhatsAppNumber(siteConfig.phoneDisplay), siteConfig.whatsappNumber);
});

test('buildWhatsAppUrl builds properly encoded wa.me/31645757566 URL', () => {
  const url = buildWhatsAppUrl('06 45757566', 'Hoi, proefles aanvragen!');
  assert.equal(
    url,
    'https://wa.me/31645757566?text=Hoi%2C%20proefles%20aanvragen!'
  );
});

test('getPackagesForTransmission switches pricing cleanly between schakel and automaat', () => {
  const schakel = getPackagesForTransmission('schakel');
  const automaat = getPackagesForTransmission('automaat');

  assert.equal(schakel.length, 4);
  assert.equal(automaat.length, 4);

  const schakelCompleet = schakel.find((p) => p.id === 'compleet');
  const automaatCompleet = automaat.find((p) => p.id === 'compleet');
  assert.ok(schakelCompleet && automaatCompleet);
  assert.equal(schakelCompleet.price, 2295);
  assert.equal(automaatCompleet.price, 2395);
  assert.equal(schakelCompleet.priceFormatted, '€ 2.295');
  assert.equal(automaatCompleet.priceFormatted, '€ 2.395');

  const proefles = schakel.find((p) => p.id === 'proefles');
  assert.equal(proefles?.priceFormatted, '€ 45');
});

test('isValidDutchPhone validates real Dutch numbers and rejects malformed values', () => {
  assert.equal(isValidDutchPhone('06 45757566'), true);
  assert.equal(isValidDutchPhone('0645757566'), true);
  assert.equal(isValidDutchPhone('+31645757566'), true);
  assert.equal(isValidDutchPhone('020-6123456'), true);
  assert.equal(isValidDutchPhone('12345'), false);
  assert.equal(isValidDutchPhone(''), false);
  assert.equal(isValidDutchPhone('geen nummer'), false);
});

test('validateProeflesForm catches missing name and invalid phone', () => {
  const invalidResult = validateProeflesForm({
    name: ' ',
    phone: '06123',
    transmission: 'schakel',
    packageId: 'compleet',
    preferredTime: 'avond',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.phone);

  const validResult = validateProeflesForm({
    name: 'Sanne Vermeer',
    phone: '06 45757566',
    transmission: 'automaat',
    packageId: 'compleet',
    preferredTime: 'middag',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('WhatsApp message builders use neutral proefles aanvragen wording without unconfirmed claims', () => {
  const proeflesMsg = buildPackageWhatsAppMessage(
    siteConfig.businessName,
    siteConfig.region,
    'proefles',
    'Kennismaking & Proefles',
    'schakel',
    '€ 45'
  );
  assert.match(proeflesMsg, /Rijschool Ribbaz/);
  assert.match(proeflesMsg, /proefles/);
  assert.doesNotMatch(proeflesMsg, /gratis/i);

  const pkgMsg = buildPackageWhatsAppMessage(
    siteConfig.businessName,
    siteConfig.region,
    'compleet',
    'Compleet Pakket',
    'automaat',
    '€ 2.395'
  );
  assert.match(pkgMsg, /Compleet Pakket/);
  assert.match(pkgMsg, /automaat/);
  assert.match(pkgMsg, /€ 2\.395/);
  assert.doesNotMatch(pkgMsg, /gratis/i);

  const formMsg = buildFormWhatsAppMessage(
    siteConfig.businessName,
    {
      name: 'Bram de Vries',
      phone: '06 45757566',
      transmission: 'schakel',
      packageId: 'basis',
      preferredTime: 'avond',
    },
    'Basis Pakket'
  );
  assert.match(formMsg, /Bram de Vries/);
  assert.match(formMsg, /Basis Pakket/);
  assert.match(formMsg, /in de avond/);
  assert.doesNotMatch(formMsg, /gratis/i);
});

# Blumen Fee Website: SEO, Analytics, QA und Integration

## SEO-Metadaten

| Seite | Title | Meta Description |
| --- | --- | --- |
| Home | Blumen Fee Zürich-Albisrieden \| Blumen liefern lassen in Zürich | Blumen online bestellen bei Blumen Fee in Zürich-Albisrieden. Lokale Lieferung, Schweiz-/Europa-/Weltweit-Service über Partner, 24/7 Hüsli, Abos und Eventfloristik. |
| Kategorie | Blumen senden Zürich \| Blumen Fee Kategorie-Hub | Blumen in Zürich senden: Sträusse nach Anlass, Trauerfloristik, Pflanzen, Geschenke, Extras und Blumen-Abos bei Blumen Fee Zürich-Albisrieden. |
| Produkt | Fee Favorit Blumenstrauss \| Blumen Fee Zürich | Saisonalen Blumenstrauss Fee Favorit online bestellen. Mit Grössenwahl, Lieferdatum, Lieferung oder Abholung, Grusskarte und persönlicher Nachricht. |
| Blumen-Abo | Blumen-Abo Zürich \| Privat und Business \| Blumen Fee | Blumen-Abo in Zürich für Zuhause, Geschenk oder Büro. Frequenz, Grösse, Laufzeit und Business-Offerte direkt anfragen. |
| Event | Hochzeits- und Eventfloristik Zürich \| Blumen Fee | Floristik für Hochzeit, Firmenanlass und Event in Zürich. Leistungen, Budget-Hinweise, Galerie und kompaktes Anfrageformular für Besprechungstermine. |
| Kontakt | Kontakt Blumen Fee Zürich-Albisrieden \| Sabina Strebel | Kontakt zu Blumen Fee in Zürich-Albisrieden: Sabina Strebel, Adresse, Telefon, Öffnungszeiten sowie Formulare für Shop-Fragen, Events und Business-Abos. |

## JSON-LD

Bereits eingebaut:
- `Florist`/`LocalBusiness` auf der Startseite
- `BreadcrumbList` auf Kategorie
- `Product` auf Produktdetailseite

Noch mit echten CMS-Daten ergänzen:
- Geo-Koordinaten, Social-Profile und ggf. Google-Business-Profil-Link
- echte Produktbilder, SKU, Liefer-/Verfügbarkeitslogik
- echte Review-Daten nur verwenden, wenn sie nachweisbar vorhanden sind

## Inhaltliche Basis aus der Live-Seite

Die überarbeitete Version nutzt echte Angaben der Live-Seite: Sabina Strebel, Team, Adresse, Öffnungszeiten, lokaler Hauslieferdienst, weltweiter Partnerfloristen-Service, Blumenlieferung-Produkte, Blumen-Abo-Pakete L/XL/XXL, Hochzeitsleistungen, Trauerfloristik, Pflanzen, Geschenkartikel, Vermietung und Kurse. Details sind in `docs/live-site-audit.md` gesammelt.

## GA4-Eventplan

Zentrale Funktion: `window.trackBlumenFeeEvent(eventName, payload)` in `assets/js/analytics.js`.

| Event | Auslöser | Payload-Kern |
| --- | --- | --- |
| `view_item_list` | Kategorie-/Produktlisten sichtbar | `ecommerce.item_list_id`, `item_list_name`, `items[]` |
| `select_item` | Produktkarte geklickt | `ecommerce.items[]`, `item_list_name` |
| `view_item` | PDP geladen | `ecommerce.currency`, `value`, `items[]` |
| `add_to_cart` | PDP CTA | `ecommerce.currency`, `value`, `items[]` |
| `begin_checkout` | Warenkorb zu Checkout | `ecommerce.currency`, `value`, `items[]` |
| `add_shipping_info` | Lieferart/Lieferadresse bestätigt | `ecommerce.shipping_tier`, `items[]` |
| `add_payment_info` | Zahlungsmethode gewählt | `ecommerce.payment_type`, `items[]` |
| `purchase` | Danke-/Bestellbestätigung | `ecommerce.transaction_id`, `value`, `tax`, `shipping`, `items[]` |
| `generate_lead` | Event-/Business-/Kontaktformular valid gesendet | `form_id`, `lead_type` |
| `select_promotion` | Saisonbanner oder CTA | `promotion_id`, `promotion_name` |

## Microcopy

- Heute bestellt, zum Wunschtermin geliefert.
- Mit persönlicher Grusskarte.
- Lieferung in Zürich und Umgebung.
- Abholung im Laden möglich.
- Brauchen Sie Blumen für einen besonderen Anlass? Wir beraten Sie persönlich.
- Farb- und Blumenwünsche berücksichtigen wir nach Möglichkeit.
- Wunschzeiten können angegeben werden; verbindliche Zeitfenster hängen von Tour und Adresse ab.

## QA-/Accessibility-Checkliste

- H1 pro Seite genau einmal vorhanden.
- Fokuszustand per Tastatur sichtbar.
- Alle Formulare haben `label`, `fieldset`, `legend` und `required` nur bei echten Pflichtfeldern.
- Touch Targets sind mindestens 48 px hoch.
- Keine kritische Bestellinformation nur im Freitextfeld.
- Kontraste auf Ivory, Deep Green, Rose und Charcoal gegen WCAG AA prüfen.
- Alle Bilder haben konkrete Alt-Texte oder werden bei reiner Dekoration leer ausgezeichnet.
- Galeriebilder unterhalb der Falz nutzen `loading="lazy"`.
- Hero-Bild nutzt `fetchpriority="high"` auf PDP; für produktive Home-Integration ebenfalls echtes priorisiertes Bild setzen.
- JSON-LD mit Rich Results Test validieren.
- GA4 Events in DebugView prüfen.

## Offene CMS-/Shop-Integrationsfragen

- Welches Shopsystem verarbeitet Warenkorb, Varianten, Lieferdatum und Zahlung?
- Können Produktfelder für Lieferart, Grusskarte, Nachricht und Blumenwunsch separat gespeichert werden?
- Gibt es ein Liefergebiet-Modul mit PLZ-/Adressprüfung?
- Kann Jimdo oder das aktuelle CMS eigene JSON-LD-Blöcke pro Seite ausgeben?
- Können Formulare serverseitig validiert und an unterschiedliche E-Mail-Adressen oder CRM-Listen geroutet werden?
- Welche Zahlungsmethoden sind tatsächlich aktiv?
- Gibt es echte Öffnungszeiten, Telefonnummer, Koordinaten und Google-Business-Profil-Link?
- Welche bestehenden Bilder dürfen für Hero, Produktkarten und Event-Referenzen genutzt werden?
- Ist Consent Mode v2 bereits eingerichtet?
- Wo werden Newsletter-Anmeldungen rechtskonform gespeichert?

## Kommentierte Layout-Vorschau

- Home: erster Viewport = statischer Bild-Hero, klare lokale Lieferung, drei Primärpfade.
- Kategorie: Breadcrumb, H1, Subcategory-Tiles, lokaler Promo-Banner, produktnahe Filter.
- PDP: Bild links, sticky Kaufbox rechts, strukturierte Pflichtfelder vor Freitext.
- Abo: vier Paketkarten, Privat/Geschenk/Business getrennt, Business-Formular statt PDF-only.
- Event: Hero mit CTA, Leistungen, Galerie, Budget-Hinweise, Anfrageformular innerhalb von zwei Scrolls.

# Muster: Executive Summary in einfacher Sprache

> **Dies ist ein erfundenes Beispiel.** Das Produkt „Nordlicht" existiert nicht. Die Zahlen und
> Quellpfade sind Beispiele. Das Muster zeigt Form, Reihenfolge und Sprachlevel.

# Executive Summary: Produktbeispiel Nordlicht

## In einem Absatz

Nordlicht ist ein Schutzprogramm für den Computer. Wer einen Text in einen KI-Chat einfügt,
bekommt vorher eine Prüfung: Stehen darin echte Namen, Adressen, Telefonnummern oder
Firmengeheimnisse? Wenn ja, ersetzt Nordlicht diese Stellen durch harmlose Platzhalter. Die KI
sieht dann nur den Platzhalter, nicht den echten Namen. Alles passiert auf dem eigenen
Rechner — nichts wird an einen Server geschickt.

## Was es tut

Du schreibst in den KI-Chat: „Bitte ruf Frau Alvarez wegen Auftrag 2024-1138 an."

Bevor der Text rausgeht, schaut Nordlicht in deinem Browser nach Personendaten und
Firmemustern. Du siehst eine kurze Liste: Frau Alvarez, Auftrag 2024-1138. Du entscheidest:
ersetzen oder behalten. Nach deinem Klick steht im Chat nur noch:

> „Bitte ruf `[PERSON_1]` wegen Auftrag `[ORDER_1]` an."

Die KI antwortet wie gewöhnlich. Wenn du den echten Namen zurückhaben willst, setzt
Nordlicht ihn dir wieder auf den Bildschirm.

**Der Vorteil:** Die KI bekommt nie den echten Namen und nie die echte Auftragsnummer zu
sehen. Du kannst trotzdem normal mit der KI arbeiten.

## Das Herzstück: die Geheimnisse der eigenen Firma

Das Wichtigste an Nordlicht ist nicht der Personenschutz. Es ist der Schutz des geistigen
Eigentums der Firma — also alles, was die Firma selbst entwickelt hat und nicht weitergeben
darf.

Dazu gehören Dinge wie:

- der Code für ein neues Produkt,
- ein Rezept, ein Bauplan, ein Formular,
- interne Projektnamen, Ticketnummern, Kundennummern.

Die Firma schreibt dafür eigene Regeln: „Alles, was wie eine Auftragsnummer aussieht, wird
ersetzt." Diese Regeln werden geprüft und unterschrieben, bevor sie auf die Rechner kommen.
Danach versteckt Nordlicht nicht nur Namen und Adressen, sondern auch das, was nur die
Firma wissen darf.

**Der Vorteil:** Eine Idee, ein Rezept oder ein Stück Code bleibt bei der Firma — auch wenn
Mitarbeitende dafür eine KI benutzen.

## Die Varianten

### 1. Browser-Erweiterung

Die Erweiterung sitzt im Browser und prüft Texte, die in KI-Chats eingefügt werden. Sie ist
die Grundform von Nordlicht.

**Der Vorteil:** Der Schutz greift dort, wo die meisten Menschen KI benutzen — ohne dass sie
umgewöhnen müssen.

### 2. Werkzeug-Server für Terminal-Agenten

Ein kleiner Dienst, den Entwickler an ihr Terminal-Werkzeug hängen. Er kann Texte prüfen,
Dateien prüfen und Geheimnisse unkenntlich machen, bevor sie an ein KI-Werkzeug gehen.

**Der Vorteil:** Auch beim Programmieren mit KI bleiben Kundennamen und geheimer Code lokal.

### 3. Editor-Erweiterung

Die Erweiterung für den Code-Editor prüft Dateien beim Öffnen und beim Speichern, markiert
gefundene Geheimnisse direkt an der Stelle und bietet eine Korrektur mit einem Klick an.

**Der Vorteil:** Der Schutz sitzt dort, wo der Code entsteht — nicht erst hinterher.

### 4. Gateway-Plugin

Viele Firmen lassen alle KI-Anfragen durch eine einzige Stelle laufen. Das Plugin prüft dort
jeden Text, unabhängig davon, welches KI-Programm ihn schickt.

**Der Vorteil:** Eine Schutzstelle für viele KI-Werkzeuge, statt jedes einzeln abzusichern.

### 5. Sperrliste für KI-Seiten

Die Sperrliste blockiert oder warnt bei KI-Verzeichnissen und KI-Wrappern. Sie arbeitet mit
einer gepflegten Liste, die die Firma selbst ergänzen kann.

**Der Vorteil:** Geheime Texte landen gar nicht erst auf einer fremden KI-Seite.

## Wer das nutzen kann — und warum

- **Firmen mit geschützten Daten** — Behörden, Banken, Versicherungen, Krankenhäuser:
  Personendaten dürfen nicht in fremde KI-Dienste wandern.
- **Beratungen, Kanzleien, Agenturen**: Mandanten- und Kundendaten dürfen kein Risiko sein.
- **Forschung und Entwicklung**: Baupläne, Rezepte, Versuchsdaten und neuer Code sind das
  Eigentum der Firma.
- **Firmen ab etwa 200 Mitarbeitenden**, in denen KI im Alltag dazugehört.

**Der gemeinsame Vorteil:** Mitarbeitende dürfen KI benutzen — schneller und ohne Angst vor
einem versehentlichen Datenabfluss. Die Firma behält ihre Daten und ihr Wissen.

## Warum die Daten auf dem Rechner bleiben

Nordlicht prüft auf dem Gerät, auf dem gearbeitet wird. Texte, erkannte Stellen und Berichte
verlassen den Rechner nicht. Es gibt keinen Firmenserver, der mitliest. Der Bericht sagt nur,
*dass* geprüft wurde — nie, *was* im Text stand.

Das ist der Unterschied zu vielen anderen Programmen: Die Daten wandern nicht von A nach B,
wo jemand sie sammeln könnte.

Deshalb gibt es auch keine Datenschutz-Fragen mit Betriebsrat oder Gewerkschaft: Es fließt
kein Mitarbeitertext zu einem Dritten, den man erst genehmigen müsste. Und bei einer
Überprüfung kann jeder den offenen Code lesen und selbst nachsehen, dass nichts heimlich
weitergegeben wird. Es gibt nichts zu verstecken — und genau das ist der Punkt.

## Stand

Die Browser-Erweiterung, der Werkzeug-Server und die Editor-Erweiterung sind fertig und im
Einsatz. Gateway-Plugin und Sperrliste werden gebaut und sind noch nicht fertig.

## Woher das kommt

- „Was es tut" und „Der Vorteil": `README.md`, Absatz „What it does"
- Beispieltext und Regeln: `docs/product/overview.md`
- Varianten und ihr Stand: `docs/strategy/product-variants.md`
- Regeln der Firma: `docs/security/company-rules.md`
- Herkunft und Lizenz: `IMPRESSUM.md`, `LICENSE`
